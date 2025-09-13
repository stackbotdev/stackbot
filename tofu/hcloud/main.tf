terraform {
  required_providers {
    null = {
      source  = "hashicorp/null"
      version = "3.2.4"
    }

    talos = {
      source  = "siderolabs/talos"
      version = "0.8.1"
    }

    helm = {
      source  = "hashicorp/helm"
      version = "2.17.0"
    }

    hcloud = {
      source  = "hetznercloud/hcloud"
      version = "~> 1.45"
    }

    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "2.38.0"
    }

    local = {
      source  = "hashicorp/local"
      version = "2.5.3"
    }
  }
}

provider "helm" {
  kubernetes {
    host = local.controlplane_endpoint

    client_certificate     = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.client_certificate)
    client_key             = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.client_key)
    cluster_ca_certificate = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.ca_certificate)
  }
}

provider "kubernetes" {
  host = local.controlplane_endpoint

  client_certificate     = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.client_certificate)
  client_key             = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.client_key)
  cluster_ca_certificate = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.ca_certificate)
}

variable "config_path" {
  description = "Config path"
  type        = string
  default     = "."
}

variable "cluster_id" {
  description = "Your cluster ID"
  type        = string
}

variable "api_key" {
  description = "Your Hetzner Cloud API token"
  type        = string
  sensitive   = true
}

variable "controlplane_instances" {
  type = map(any)
  default = {
    "controlplane-1" : {
      type       = "cx22"
      datacenter = "hel1"
    }
  }
}

variable "worker_instance_groups" {
  type = map(any)
  default = {
    "worker-1" : {
      type       = "cx22"
      datacenter = "hel1"
      count      = 1
      min        = 1
      max        = 3
    }
  }
}

variable "talos_version" {
  type    = string
  default = "v1.10.6"
}

variable "enable_autoscaler" {
  type    = bool
  default = false
}

provider "hcloud" {
  token = var.api_key
}

resource "null_resource" "packer_build" {
  triggers = {
    packer_template = filemd5("${var.config_path}/hcloud.pkr.hcl")
  }

  provisioner "local-exec" {
    environment = {
      HCLOUD_TOKEN = var.api_key
    }

    command = "packer build -force ${var.config_path}/hcloud.pkr.hcl"
  }
}

resource "hcloud_network" "network" {
  name     = "${var.cluster_id}-network"
  ip_range = "10.0.0.0/24"
}

resource "hcloud_network_subnet" "subnet" {
  network_id   = hcloud_network.network.id
  type         = "cloud"
  network_zone = "eu-central"
  ip_range     = "10.0.0.0/24"
}

resource "talos_machine_secrets" "this" {
  talos_version = var.talos_version
}

data "local_file" "packer_manifest" {
  depends_on = [null_resource.packer_build]
  filename   = "${var.config_path}/packer-manifest.json"
}

locals {
  image_id              = jsondecode(data.local_file.packer_manifest.content)["builds"][0]["artifact_id"]
  controlplane_ip       = hcloud_primary_ip.controlplane[keys(var.controlplane_instances)[0]].ip_address
  controlplane_endpoint = "https://${local.controlplane_ip}:6443"
}

data "talos_machine_configuration" "controlplane" {
  cluster_name     = var.cluster_id
  cluster_endpoint = local.controlplane_endpoint
  machine_type     = "controlplane"
  machine_secrets  = talos_machine_secrets.this.machine_secrets
  talos_version    = var.talos_version

  config_patches = [
    yamlencode({
      cluster = {
        externalCloudProvider = {
          enabled = true
        }
      }
    })
  ]
}

resource "hcloud_primary_ip" "controlplane" {
  for_each      = var.controlplane_instances
  name          = "${var.cluster_id}-controlplane-${each.key}"
  datacenter    = each.value.datacenter
  type          = "ipv4"
  assignee_type = "server"
  auto_delete   = true
}

resource "hcloud_server" "controlplane_server" {
  for_each    = var.controlplane_instances
  name        = "${var.cluster_id}-controlplane-${each.key}"
  image       = local.image_id
  server_type = each.value.type
  location    = split("-", each.value.datacenter)[0]
  labels      = { type = "${var.cluster_id}-controlplane" }
  user_data   = data.talos_machine_configuration.controlplane.machine_configuration

  network {
    network_id = hcloud_network.network.id
    ip         = "10.0.0.${index(keys(var.controlplane_instances), each.key) + 5}"
  }

  public_net {
    ipv4 = hcloud_primary_ip.controlplane[each.key].id
  }

  lifecycle {
    prevent_destroy = true
    ignore_changes = [
      image
    ]
  }

  depends_on = [
    hcloud_network_subnet.subnet,
    talos_machine_secrets.this,
  ]
}

resource "hcloud_server" "worker_server" {
  for_each    = var.worker_instance_groups
  name        = "${var.cluster_id}-worker-${each.key}-${index(keys(var.worker_instance_groups), each.key) + 1}"
  image       = local.image_id
  server_type = each.value.type
  location    = split("-", each.value.datacenter)[0]
  labels      = { type = "${var.cluster_id}-worker" }
  user_data   = data.talos_machine_configuration.worker.machine_configuration

  network {
    network_id = hcloud_network.network.id
    ip         = "10.0.0.${index(keys(var.worker_instance_groups), each.key) + 20}"
  }

  depends_on = [
    hcloud_network_subnet.subnet,
  ]
}

data "talos_client_configuration" "this" {
  cluster_name         = var.cluster_id
  client_configuration = talos_machine_secrets.this.client_configuration
  endpoints            = [for server in hcloud_server.controlplane_server : server.ipv4_address]
  nodes                = [for server in hcloud_server.worker_server : server.ipv4_address]
}

resource "local_file" "talos_config" {
  content  = data.talos_client_configuration.this.talos_config
  filename = "${path.module}/talosconfig.yaml"
}

resource "talos_machine_bootstrap" "bootstrap" {
  for_each             = var.controlplane_instances
  client_configuration = talos_machine_secrets.this.client_configuration
  node                 = hcloud_server.controlplane_server[each.key].ipv4_address
}

data "talos_machine_configuration" "worker" {
  cluster_name     = var.cluster_id
  cluster_endpoint = local.controlplane_endpoint
  machine_type     = "worker"
  machine_secrets  = talos_machine_secrets.this.machine_secrets
  talos_version    = var.talos_version

  config_patches = [
    yamlencode({
      cluster = {
        externalCloudProvider = {
          enabled = true
        }
      }
    })
  ]
}

data "talos_cluster_health" "this" {
  client_configuration   = talos_machine_secrets.this.client_configuration
  endpoints              = [for server in hcloud_server.controlplane_server : server.ipv4_address]
  control_plane_nodes    = [for server in hcloud_server.controlplane_server : server.network.*.ip[0]]
  worker_nodes           = [for server in hcloud_server.worker_server : server.network.*.ip[0]]
  skip_kubernetes_checks = true

  timeouts = {
    read = "2m"
  }
}

resource "talos_cluster_kubeconfig" "this" {
  depends_on = [
    talos_machine_bootstrap.bootstrap,
    hcloud_server.controlplane_server
  ]

  client_configuration = talos_machine_secrets.this.client_configuration
  node                 = local.controlplane_ip
}

resource "kubernetes_secret" "hcloud" {
  metadata {
    name      = "hcloud"
    namespace = "kube-system"
  }

  data = {
    token   = var.api_key
    network = hcloud_network.network.id
  }

  depends_on = [
    data.talos_client_configuration.this
  ]
}

resource "helm_release" "hcloud_cloud_controller_manager" {
  name            = "hcloud-cloud-controller-manager"
  repository      = "https://charts.hetzner.cloud"
  chart           = "hcloud-cloud-controller-manager"
  namespace       = "kube-system"
  atomic          = true
  cleanup_on_fail = true

  values = [
    yamlencode({
      "networking" : {
        "enabled" : true
      }
    })
  ]

  depends_on = [
    data.talos_client_configuration.this
  ]
}

resource "helm_release" "hcloud_csi" {
  name            = "hcloud-csi"
  repository      = "https://charts.hetzner.cloud"
  chart           = "hcloud-csi"
  namespace       = "kube-system"
  atomic          = true
  cleanup_on_fail = true

  depends_on = [
    data.talos_client_configuration.this
  ]
}

resource "helm_release" "flux" {
  name             = "flux"
  repository       = "https://fluxcd-community.github.io/helm-charts"
  chart            = "flux2"
  namespace        = "flux-system"
  create_namespace = true
  atomic           = true
  cleanup_on_fail  = true

  values = [yamlencode({
    "imageAutomationController" : {
      "create" : false
    },
    "imageReflectionController" : {
      "create" : false
    },
    "kustomizeController" : {
      "create" : false
    },
    "notificationController" : {
      "create" : false
    },
  })]

  depends_on = [
    data.talos_client_configuration.this
  ]
}

# resource "kubernetes_manifest" "autoscaler_repository" {
#   count = var.enable_autoscaler ? 1 : 0
#   manifest = {
#     apiVersion = "source.toolkit.fluxcd.io/v1beta1"
#     kind       = "HelmRepository"
#     metadata   = { name = "autoscaler", namespace = "kube-system" }
#     spec = {
#       interval = "5m"
#       url      = "https://kubernetes.github.io/autoscaler"
#     }
#   }

#   depends_on = [
#     data.talos_client_configuration.this
#   ]
# }

# resource "kubernetes_manifest" "autoscaler_release" {
#   count = var.enable_autoscaler ? 1 : 0
#   manifest = {
#     apiVersion = "helm.toolkit.fluxcd.io/v2beta1"
#     kind       = "HelmRelease"
#     metadata   = { name = "autoscaler", namespace = "kube-system" }
#     spec = {
#       interval    = "10m"
#       timeout     = "10m"
#       releaseName = "cluster-autoscaler"
#       chart = {
#         spec = {
#           chart    = "cluster-autoscaler"
#           version  = "9.50.*"
#           interval = "5m"
#           sourceRef = {
#             kind = "HelmRepository"
#             name = "autoscaler"
#           }
#         }
#       }
#       values = {
#         "cloudProvider" : "hetzner",
#         "tolerations" : [{
#           "key" : "node-role.kubernetes.io/control-plane"
#           "effect" : "NoSchedule"
#         }],
#         "nodeSelector" : {
#           "node-role.kubernetes.io/control-plane" : ""
#         },
#         "affinity" : {
#           "nodeAffinity" : {
#             "requiredDuringSchedulingIgnoredDuringExecution" : {
#               "nodeSelectorTerms" : [{
#                 "matchExpressions" : [{
#                   "key" : "node-role.kubernetes.io/control-plane",
#                   "operator" : "Exists"
#                 }]
#               }]
#             }
#           }
#         },
#         "extraEnv" : {
#           "HCLOUD_TOKEN" : var.api_key
#           "HCLOUD_IMAGE" : local.image_id
#           "HCLOUD_NETWORK" : hcloud_network.network.id
#           "HCLOUD_CLOUD_INIT" : base64encode(data.talos_machine_configuration.worker.machine_configuration)
#         },
#         "autoscalingGroups" : [{
#           "name" : "default"
#           "instanceType" : "cx22"
#           "region" : "hel1"
#           "minSize" : 1
#           "maxSize" : 10
#         }]
#       }
#     }
#   }

#   depends_on = [
#     data.talos_client_configuration.this
#   ]
# }

# resource "helm_release" "cluster_autoscaler" {
#   name            = "cluster-autoscaler"
#   repository      = "https://kubernetes.github.io/autoscaler"
#   chart           = "cluster-autoscaler"
#   namespace       = "kube-system"
#   upgrade_install = true

#   values = [
#     yamlencode({
#       "cloudProvider" : "hetzner",
#       "tolerations" : [{
#         "key" : "node-role.kubernetes.io/control-plane"
#         "effect" : "NoSchedule"
#       }],
#       "nodeSelector" : {
#         "node-role.kubernetes.io/control-plane" : ""
#       },
#       "affinity" : {
#         "nodeAffinity" : {
#           "requiredDuringSchedulingIgnoredDuringExecution" : {
#             "nodeSelectorTerms" : [{
#               "matchExpressions" : [{
#                 "key" : "node-role.kubernetes.io/control-plane",
#                 "operator" : "Exists"
#               }]
#             }]
#           }
#         }
#       },
#       "extraEnv" : {
#         "HCLOUD_TOKEN" : var.api_key
#         "HCLOUD_IMAGE" : "311519824"
#         "HCLOUD_NETWORK" : hcloud_network.network.id
#         "HCLOUD_CLOUD_INIT" : base64encode(data.talos_machine_configuration.worker.machine_configuration)
#       },
#       "autoscalingGroups" : [{
#         "name" : "default"
#         "instanceType" : "cx22"
#         "region" : "hel1"
#         "minSize" : 1
#         "maxSize" : 10
#       }]
#     })
#   ]
# }

# resource "kubernetes_namespace" "ingress_nginx" {
#   metadata {
#     name = "ingress-nginx"

#     labels = {
#       "pod-security.kubernetes.io/enforce" : "privileged"
#     }
#   }
# }

# resource "helm_release" "ingress_nginx" {
#   name             = "ingress-nginx"
#   repository       = "https://kubernetes.github.io/ingress-nginx"
#   chart            = "ingress-nginx"
#   namespace        = "ingress-nginx"
#   create_namespace = true
#   wait             = false
#   upgrade_install  = true

#   values = [
#     yamlencode({
#       "controller" : {
#         "dnsPolicy" : "ClusterFirstWithHostNet",
#         "hostNetwork" : true,
#         "kind" : "DaemonSet",
#         "service" : {
#           "enableHttp" : true,
#           "targetPorts" : {
#             "http" : "http"
#             "https" : "http"
#           },
#           "annotations" : {
#             "load-balancer.hetzner.cloud/name" : "${var.cluster_id}-ingress-nginx"
#             "load-balancer.hetzner.cloud/location" : "hel1"
#             "load-balancer.hetzner.cloud/type" : "lb11"
#             "load-balancer.hetzner.cloud/ipv6-disabled" : "true"
#             "load-balancer.hetzner.cloud/use-private-ip" : "true"
#             "load-balancer.hetzner.cloud/protocol" : "http"
#           }
#         }
#       }
#     })
#   ]

#   depends_on = [
#     kubernetes_namespace.ingress_nginx
#   ]
# }

output "kubeconfig" {
  sensitive = true
  value     = talos_cluster_kubeconfig.this.kubeconfig_raw
}

output "image_id" {
  description = "The ID of the custom image created by Packer"
  value       = local.image_id
}
