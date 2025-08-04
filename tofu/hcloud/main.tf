terraform {
  required_providers {
    talos = {
      source = "siderolabs/talos"
      version = "0.9.0-alpha.0"
    }

    helm = {
      source = "hashicorp/helm"
      version = "2.17.0"
    }

    hcloud = {
      source  = "hetznercloud/hcloud"
      version = "~> 1.45"
    }

    kubernetes = {
      source = "hashicorp/kubernetes"
      version = "2.38.0"
    }
  }
}

provider "helm" {
  kubernetes {
    host                   = "https://${hcloud_primary_ip.controlplane.ip_address}:6443"

    client_certificate     = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.client_certificate)
    client_key             = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.client_key)
    cluster_ca_certificate = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.ca_certificate)
  }
}

provider "kubernetes" {
  host                   = "https://${hcloud_primary_ip.controlplane.ip_address}:6443"

  client_certificate     = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.client_certificate)
  client_key             = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.client_key)
  cluster_ca_certificate = base64decode(talos_cluster_kubeconfig.this.kubernetes_client_configuration.ca_certificate)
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

variable "controlplane_server_type" {
  description = "Your control plane Hetzner instance type"
  type        = string
}

provider "hcloud" {
  token = var.api_key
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
  talos_version = "v1.10.5"
}

data "talos_machine_configuration" "controlplane" {
  cluster_name       = var.cluster_id
  cluster_endpoint   = "https://${hcloud_primary_ip.controlplane.ip_address}:6443"
  machine_type       = "controlplane"
  machine_secrets    = talos_machine_secrets.this.machine_secrets
  talos_version      = "v1.10.5"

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
  name          = "${var.cluster_id}-controlplane"
  datacenter    = "hel1-dc2"
  type          = "ipv4"
  assignee_type = "server"
  auto_delete   = true
}

resource "hcloud_server" "controlplane_server" {
  name        = "${var.cluster_id}-controlplane"
  image       = "306854529"
  server_type = var.controlplane_server_type
  location    = "hel1"
  labels      = { type = "${var.cluster_id}-controlplane" }
  user_data   = data.talos_machine_configuration.controlplane.machine_configuration
  
  network {
    network_id = hcloud_network.network.id
  }

  public_net {
    ipv4 = hcloud_primary_ip.controlplane.id
  }

  depends_on = [
    hcloud_network_subnet.subnet,
    talos_machine_secrets.this,
  ]
}

data "talos_client_configuration" "this" {
  cluster_name         = var.cluster_id
  client_configuration = talos_machine_secrets.this.client_configuration
}

resource "talos_machine_bootstrap" "bootstrap" {
  client_configuration = talos_machine_secrets.this.client_configuration
  endpoint             = hcloud_server.controlplane_server.ipv4_address
  node                 = hcloud_server.controlplane_server.ipv4_address
}

data "talos_machine_configuration" "worker" {
  cluster_name       = var.cluster_id
  cluster_endpoint   = "https://${hcloud_primary_ip.controlplane.ip_address}:6443"
  machine_type       = "worker"
  machine_secrets    = talos_machine_secrets.this.machine_secrets
  talos_version      = "v1.10.5"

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

resource "talos_cluster_kubeconfig" "this" {
  depends_on = [
    talos_machine_bootstrap.bootstrap,
    hcloud_server.controlplane_server
  ]
  
  client_configuration = talos_machine_secrets.this.client_configuration
  node                 = hcloud_server.controlplane_server.ipv4_address
}

resource "kubernetes_secret" "hcloud" {
  metadata {
    name = "hcloud"
    namespace = "kube-system"
  }

  data = {
    token = var.api_key
    network = hcloud_network.network.id
  }
}

resource "helm_release" "hcloud_cloud_controller_manager" {
  name       = "hcloud-cloud-controller-manager"
  repository = "https://charts.hetzner.cloud"
  chart      = "hcloud-cloud-controller-manager"
  namespace  = "kube-system"

  depends_on = [
    kubernetes_secret.hcloud
  ]
}

resource "helm_release" "cluster_autoscaler" {
  name       = "cluster-autoscaler"
  repository = "https://kubernetes.github.io/autoscaler"
  chart      = "cluster-autoscaler"
  namespace  = "kube-system"

  values = [
    yamlencode({
      "cloudProvider": "hetzner",
      "tolerations": [{
          "key": "node-role.kubernetes.io/control-plane"
          "effect": "NoSchedule"
      }],
      "nodeSelector": {
        "node-role.kubernetes.io/control-plane": ""
      },
      "affinity": {
        "nodeAffinity": {
          "requiredDuringSchedulingIgnoredDuringExecution": {
            "nodeSelectorTerms": [{
              "matchExpressions": [{
                "key": "node-role.kubernetes.io/control-plane",
                "operator": "Exists"
              }]
            }]
          }
        }
      },
      "extraEnv": {
        "HCLOUD_TOKEN": var.api_key
        "HCLOUD_IMAGE": "306854529"
        "HCLOUD_NETWORK": hcloud_network.network.id
        "HCLOUD_CLOUD_INIT": base64encode(data.talos_machine_configuration.worker.machine_configuration)
      },
      "autoscalingGroups": [{
        "name": "default"
        "instanceType": "cx22"
        "region": "hel1"
        "minSize": 1
        "maxSize": 10
      }]
    })
  ]
}

resource "kubernetes_namespace" "ingress_nginx" {
  metadata {
    name = "ingress-nginx"

    labels = {
      "pod-security.kubernetes.io/enforce": "privileged"
    }
  }
}

resource "helm_release" "ingress_nginx" {
  name              = "ingress-nginx"
  repository        = "https://kubernetes.github.io/ingress-nginx"
  chart             = "ingress-nginx"
  namespace         = "ingress-nginx"
  create_namespace  = true
  wait              = false

  values = [
    yamlencode({
      "controller": {
        "dnsPolicy": "ClusterFirstWithHostNet",
        "hostNetwork": true,
        "kind": "DaemonSet",
        "service": {
          "enableHttp": true,
          "targetPorts": {
            "http": "http"
            "https": "http"
          },
          "annotations": {
            "load-balancer.hetzner.cloud/name": "${var.cluster_id}-ingress-nginx"
            "load-balancer.hetzner.cloud/location": "hel1"
            "load-balancer.hetzner.cloud/type": "lb11"
            "load-balancer.hetzner.cloud/ipv6-disabled": "true"
            "load-balancer.hetzner.cloud/use-private-ip": "true"
            "load-balancer.hetzner.cloud/protocol": "http"
          }
        }
      }
    })
  ]

  depends_on = [
    kubernetes_namespace.ingress_nginx
  ]
}

# resource "helm_release" "everest" {
#   name       = "everest"
#   repository = "https://percona.github.io/percona-helm-charts/"
#   chart      = "everest"
#   namespace  = "everest-system"
#   create_namespace = true
# }

resource "helm_release" "hcloud_csi" {
  name       = "hcloud-csi"
  repository = "https://charts.hetzner.cloud"
  chart      = "hcloud-csi"
  namespace  = "kube-system"

  depends_on = [
    kubernetes_secret.hcloud
  ]
}

output "controlplane_address" {
  value = hcloud_server.controlplane_server.ipv4_address
}

output "kubeconfig" {
  sensitive = true
  value     = talos_cluster_kubeconfig.this.kubeconfig_raw
}
