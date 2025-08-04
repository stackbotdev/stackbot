import type * as types from './types';
import type { ConfigOptions, FetchResponse } from 'api/dist/core'
import Oas from 'oas';
import APICore from 'api/dist/core';
import definition from './openapi.json';

class SDK {
  spec: Oas;
  core: APICore;

  constructor() {
    this.spec = Oas.init(definition);
    this.core = new APICore(this.spec, 'hetzner/1.0.0 (api/6.1.3)');
  }

  /**
   * Optionally configure various options that the SDK allows.
   *
   * @param config Object of supported SDK options and toggles.
   * @param config.timeout Override the default `fetch` request timeout of 30 seconds. This number
   * should be represented in milliseconds.
   */
  config(config: ConfigOptions) {
    this.core.setConfig(config);
  }

  /**
   * If the API you're using requires authentication you can supply the required credentials
   * through this method and the library will magically determine how they should be used
   * within your API request.
   *
   * With the exception of OpenID and MutualTLS, it supports all forms of authentication
   * supported by the OpenAPI specification.
   *
   * @example <caption>HTTP Basic auth</caption>
   * sdk.auth('username', 'password');
   *
   * @example <caption>Bearer tokens (HTTP or OAuth 2)</caption>
   * sdk.auth('myBearerToken');
   *
   * @example <caption>API Keys</caption>
   * sdk.auth('myApiKey');
   *
   * @see {@link https://spec.openapis.org/oas/v3.0.3#fixed-fields-22}
   * @see {@link https://spec.openapis.org/oas/v3.1.0#fixed-fields-22}
   * @param values Your auth credentials for the API; can specify up to two strings or numbers.
   */
  auth(...values: string[] | number[]) {
    this.core.setAuth(...values);
    return this;
  }

  /**
   * If the API you're using offers alternate server URLs, and server variables, you can tell
   * the SDK which one to use with this method. To use it you can supply either one of the
   * server URLs that are contained within the OpenAPI definition (along with any server
   * variables), or you can pass it a fully qualified URL to use (that may or may not exist
   * within the OpenAPI definition).
   *
   * @example <caption>Server URL with server variables</caption>
   * sdk.server('https://{region}.api.example.com/{basePath}', {
   *   name: 'eu',
   *   basePath: 'v14',
   * });
   *
   * @example <caption>Fully qualified server URL</caption>
   * sdk.server('https://eu.api.example.com/v14');
   *
   * @param url Server URL
   * @param variables An object of variables to replace into the server URL.
   */
  server(url: string, variables = {}) {
    this.core.setServer(url, variables);
  }

  /**
   * Returns multiple Action objects specified by the `id` parameter.
   *
   * **Note**: This endpoint previously allowed listing all actions in the project. This
   * functionality was deprecated in July 2023 and removed on 30 January 2025.
   *
   * - Announcement:
   * https://docs.hetzner.cloud/changelog#2023-07-20-actions-list-endpoint-is-deprecated
   * - Removal:
   * https://docs.hetzner.cloud/changelog#2025-01-30-listing-arbitrary-actions-in-the-actions-list-endpoint-is-removed
   *
   * @summary Get multiple Actions
   */
  get_actions(metadata: types.GetActionsMetadataParam): Promise<FetchResponse<200, types.GetActionsResponse200>> {
    return this.core.fetch('/actions', 'get', metadata);
  }

  /**
   * Returns a specific Action object.
   *
   * @summary Get an Action
   */
  get_action(metadata: types.GetActionMetadataParam): Promise<FetchResponse<200, types.GetActionResponse200>> {
    return this.core.fetch('/actions/{id}', 'get', metadata);
  }

  /**
   * Returns all Certificate objects.
   *
   * @summary List Certificates
   */
  list_certificates(metadata?: types.ListCertificatesMetadataParam): Promise<FetchResponse<200, types.ListCertificatesResponse200>> {
    return this.core.fetch('/certificates', 'get', metadata);
  }

  /**
   * Creates a new Certificate.
   *
   * The default type **uploaded** allows for uploading your existing `certificate` and
   * `private_key` in PEM format. You have to monitor its expiration date and handle renewal
   * yourself.
   *
   * In contrast, type **managed** requests a new Certificate from *Let's Encrypt* for the
   * specified `domain_names`. Only domains managed by *Hetzner DNS* are supported. We handle
   * renewal and timely alert the project owner via email if problems occur.
   *
   * For type `managed` Certificates the `action` key of the response contains the Action
   * that allows for tracking the issuance process. For type `uploaded` Certificates the
   * `action` is always null.
   *
   * @summary Create a Certificate
   */
  create_certificate(body: types.CreateCertificateBodyParam): Promise<FetchResponse<201, types.CreateCertificateResponse201>> {
    return this.core.fetch('/certificates', 'post', body);
  }

  /**
   * Returns all Action objects. You can `sort` the results by using the sort URI parameter,
   * and filter them with the `status` and `id` parameter.
   *
   * @summary List Actions
   */
  list_certificates_actions(metadata?: types.ListCertificatesActionsMetadataParam): Promise<FetchResponse<200, types.ListCertificatesActionsResponse200>> {
    return this.core.fetch('/certificates/actions', 'get', metadata);
  }

  /**
   * Returns a specific Action object.
   *
   * @summary Get an Action
   */
  get_certificates_action(metadata: types.GetCertificatesActionMetadataParam): Promise<FetchResponse<200, types.GetCertificatesActionResponse200>> {
    return this.core.fetch('/certificates/actions/{id}', 'get', metadata);
  }

  /**
   * Gets a specific Certificate object.
   *
   * @summary Get a Certificate
   */
  get_certificate(metadata: types.GetCertificateMetadataParam): Promise<FetchResponse<200, types.GetCertificateResponse200>> {
    return this.core.fetch('/certificates/{id}', 'get', metadata);
  }

  /**
   * Updates the Certificate properties.
   *
   * Note: if the Certificate object changes during the request, the response will be a
   * “conflict” error.
   *
   * @summary Update a Certificate
   */
  update_certificate(body: types.UpdateCertificateBodyParam, metadata: types.UpdateCertificateMetadataParam): Promise<FetchResponse<200, types.UpdateCertificateResponse200>>;
  update_certificate(metadata: types.UpdateCertificateMetadataParam): Promise<FetchResponse<200, types.UpdateCertificateResponse200>>;
  update_certificate(body?: types.UpdateCertificateBodyParam | types.UpdateCertificateMetadataParam, metadata?: types.UpdateCertificateMetadataParam): Promise<FetchResponse<200, types.UpdateCertificateResponse200>> {
    return this.core.fetch('/certificates/{id}', 'put', body, metadata);
  }

  /**
   * Deletes a Certificate.
   *
   * @summary Delete a Certificate
   */
  delete_certificate(metadata: types.DeleteCertificateMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/certificates/{id}', 'delete', metadata);
  }

  /**
   * Returns all Action objects for a Certificate. You can sort the results by using the
   * `sort` URI parameter, and filter them with the `status` parameter.
   *
   * Only type `managed` Certificates can have Actions. For type `uploaded` Certificates the
   * `actions` key will always contain an empty array.
   *
   * @summary List Actions for a Certificate
   */
  list_certificate_actions(metadata: types.ListCertificateActionsMetadataParam): Promise<FetchResponse<200, types.ListCertificateActionsResponse200>> {
    return this.core.fetch('/certificates/{id}/actions', 'get', metadata);
  }

  /**
   * Retry a failed Certificate issuance or renewal.
   *
   * Only applicable if the type of the Certificate is `managed` and the issuance or renewal
   * status is `failed`.
   *
   * #### Call specific error codes
   *
   * | Code                                                    | Description                 
   *                                              |
   * |---------------------------------------------------------|---------------------------------------------------------------------------|
   * | `caa_record_does_not_allow_ca`                          | CAA record does not allow
   * certificate authority                           |
   * | `ca_dns_validation_failed`                              | Certificate Authority: DNS
   * validation failed                              |
   * | `ca_too_many_authorizations_failed_recently`            | Certificate Authority: Too
   * many authorizations failed recently            |
   * | `ca_too_many_certificates_issued_for_registered_domain` | Certificate Authority: Too
   * many certificates issued for registered domain |
   * | `ca_too_many_duplicate_certificates`                    | Certificate Authority: Too
   * many duplicate certificates                    |
   * | `could_not_verify_domain_delegated_to_zone`             | Could not verify domain
   * delegated to zone                                 |
   * | `dns_zone_not_found`                                    | DNS zone not found          
   *                                              |
   * | `dns_zone_is_secondary_zone`                            | DNS zone is a secondary zone
   *                                              |
   *
   * @summary Retry Issuance or Renewal
   */
  retry_certificate(metadata: types.RetryCertificateMetadataParam): Promise<FetchResponse<201, types.RetryCertificateResponse201>> {
    return this.core.fetch('/certificates/{id}/actions/retry', 'post', metadata);
  }

  /**
   * Returns a specific Action for a Certificate. Only type `managed` Certificates have
   * Actions.
   *
   * @summary Get an Action for a Certificate
   */
  get_certificate_action(metadata: types.GetCertificateActionMetadataParam): Promise<FetchResponse<200, types.GetCertificateActionResponse200>> {
    return this.core.fetch('/certificates/{id}/actions/{action_id}', 'get', metadata);
  }

  /**
   * Returns all [Datacenters](#datacenters).
   *
   * @summary List Datacenters
   */
  list_datacenters(metadata?: types.ListDatacentersMetadataParam): Promise<FetchResponse<200, types.ListDatacentersResponse200>> {
    return this.core.fetch('/datacenters', 'get', metadata);
  }

  /**
   * Returns a single [Datacenter](#datacenters).
   *
   * @summary Get a Datacenter
   */
  get_datacenter(metadata: types.GetDatacenterMetadataParam): Promise<FetchResponse<200, types.GetDatacenterResponse200>> {
    return this.core.fetch('/datacenters/{id}', 'get', metadata);
  }

  /**
   * Returns all [Firewalls](#firewalls).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Firewalls
   */
  list_firewalls(metadata?: types.ListFirewallsMetadataParam): Promise<FetchResponse<200, types.ListFirewallsResponse200>> {
    return this.core.fetch('/firewalls', 'get', metadata);
  }

  /**
   * Create a [Firewall](#firewalls).
   *
   * #### Error Codes specific to this Call
   *
   * | Code                          | Description                                           
   *                      |
   * |------------------------------
   * |-----------------------------------------------------------------------------|
   * | `server_already_added`        | [Server](#servers) applied more than once             
   *                      |
   * | `incompatible_network_type`   | The resources network type is not supported by
   * [Firewalls](#firewalls)      |
   * | `firewall_resource_not_found` | The resource the [Firewall](#firewalls) should be
   * attached to was not found |
   *
   * @summary Create a Firewall
   */
  create_firewall(body: types.CreateFirewallBodyParam): Promise<FetchResponse<201, types.CreateFirewallResponse201>> {
    return this.core.fetch('/firewalls', 'post', body);
  }

  /**
   * Returns all [Actions](#actions) for [Firewalls](#firewalls).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Actions
   */
  list_firewalls_actions(metadata?: types.ListFirewallsActionsMetadataParam): Promise<FetchResponse<200, types.ListFirewallsActionsResponse200>> {
    return this.core.fetch('/firewalls/actions', 'get', metadata);
  }

  /**
   * Returns the specific [Action](#actions).
   *
   * @summary Get an Action
   */
  get_firewalls_action(metadata: types.GetFirewallsActionMetadataParam): Promise<FetchResponse<200, types.GetFirewallsActionResponse200>> {
    return this.core.fetch('/firewalls/actions/{id}', 'get', metadata);
  }

  /**
   * Returns a single [Firewall](#firewalls).
   *
   * @summary Get a Firewall
   */
  get_firewall(metadata: types.GetFirewallMetadataParam): Promise<FetchResponse<200, types.GetFirewallResponse200>> {
    return this.core.fetch('/firewalls/{id}', 'get', metadata);
  }

  /**
   * Update a [Firewall](#firewalls).
   *
   * In case of a parallel running change on the [Firewall](#firewalls) a `conflict` error
   * will be returned.
   *
   * @summary Update a Firewall
   */
  update_firewall(body: types.UpdateFirewallBodyParam, metadata: types.UpdateFirewallMetadataParam): Promise<FetchResponse<200, types.UpdateFirewallResponse200>>;
  update_firewall(metadata: types.UpdateFirewallMetadataParam): Promise<FetchResponse<200, types.UpdateFirewallResponse200>>;
  update_firewall(body?: types.UpdateFirewallBodyParam | types.UpdateFirewallMetadataParam, metadata?: types.UpdateFirewallMetadataParam): Promise<FetchResponse<200, types.UpdateFirewallResponse200>> {
    return this.core.fetch('/firewalls/{id}', 'put', body, metadata);
  }

  /**
   * Deletes the [Firewall](#firewalls).
   *
   * #### Error Codes specific to this Call
   *
   * | Code                 | Description                                        |
   * |--------------------- |----------------------------------------------------|
   * | `resource_in_use`    | [Firewall](#firewalls) still applied to a resource |
   *
   * @summary Delete a Firewall
   */
  delete_firewall(metadata: types.DeleteFirewallMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/firewalls/{id}', 'delete', metadata);
  }

  /**
   * Returns all [Actions](#actions) for the [Firewall](#firewalls).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Actions for a Firewall
   */
  list_firewall_actions(metadata: types.ListFirewallActionsMetadataParam): Promise<FetchResponse<200, types.ListFirewallActionsResponse200>> {
    return this.core.fetch('/firewalls/{id}/actions', 'get', metadata);
  }

  /**
   * Applies a [Firewall](#firewalls) to multiple resources.
   *
   * Supported resources:
   * - [Servers](#servers) (with a public network interface)
   * - [Label Selectors](#label-selector)
   *
   * A server can be applied to [a maximum of 5
   * Firewalls](https://docs.hetzner.com/cloud/firewalls/overview#limits).
   *
   * #### Error Codes specific to this Call
   *
   * | Code                          | Description                                           
   *                                          |
   * |-------------------------------|-------------------------------------------------------------------------------------------------|
   * | `firewall_already_applied`    | [Firewall](#firewalls) is already applied to resource 
   *                                          |
   * | `incompatible_network_type`   | The network type of the resource is not supported by
   * [Firewalls](#firewalls)                    |
   * | `firewall_resource_not_found` | The resource the [Firewall](#firewalls) should be
   * applied to was not found                      |
   * | `private_net_only_server`     | The [Server](#servers) the [Firewall](#firewalls)
   * should be applied to has no public interface  |
   *
   * @summary Apply to Resources
   */
  apply_firewall_to_resources(body: types.ApplyFirewallToResourcesBodyParam, metadata: types.ApplyFirewallToResourcesMetadataParam): Promise<FetchResponse<201, types.ApplyFirewallToResourcesResponse201>> {
    return this.core.fetch('/firewalls/{id}/actions/apply_to_resources', 'post', body, metadata);
  }

  /**
   * Removes a [Firewall](#firewalls) from multiple resources.
   *
   * Supported resources:
   * - [Servers](#servers) (with a public network interface)
   *
   * #### Error Codes specific to this Call
   *
   * | Code                                  | Description                                   
   *                                                          |
   * |---------------------------------------|---------------------------------------------------------------------------------------------------------|
   * | `firewall_already_removed`            | [Firewall](#firewalls) is already removed from
   * the resource                                             |
   * | `firewall_resource_not_found`         | The resource the [Firewall](#firewalls) should
   * be removed from was not found                            |
   * | `firewall_managed_by_label_selector`  | [Firewall](#firewall) is applied via a [Label
   * Selector](#label-selector) and cannot be removed manually |
   *
   * @summary Remove from Resources
   */
  remove_firewall_from_resources(body: types.RemoveFirewallFromResourcesBodyParam, metadata: types.RemoveFirewallFromResourcesMetadataParam): Promise<FetchResponse<201, types.RemoveFirewallFromResourcesResponse201>> {
    return this.core.fetch('/firewalls/{id}/actions/remove_from_resources', 'post', body, metadata);
  }

  /**
   * Set the rules of a [Firewall](#firewalls).
   *
   * Overwrites the existing rules with the given ones. Pass an empty array to remove all
   * rules.
   *
   * Rules are limited to 50 entries per [Firewall](#firewalls) and [500 effective
   * rules](https://docs.hetzner.com/cloud/firewalls/overview#limits).
   *
   * @summary Set Rules
   */
  set_firewall_rules(body: types.SetFirewallRulesBodyParam, metadata: types.SetFirewallRulesMetadataParam): Promise<FetchResponse<201, types.SetFirewallRulesResponse201>> {
    return this.core.fetch('/firewalls/{id}/actions/set_rules', 'post', body, metadata);
  }

  /**
   * Returns a specific [Action](#actions) for a [Firewall](#firewalls).
   *
   * @summary Get an Action for a Firewall
   */
  get_firewall_action(metadata: types.GetFirewallActionMetadataParam): Promise<FetchResponse<200, types.GetFirewallActionResponse200>> {
    return this.core.fetch('/firewalls/{id}/actions/{action_id}', 'get', metadata);
  }

  /**
   * List multiple [Floating IPs](#floating-ips).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Floating IPs
   */
  list_floating_ips(metadata?: types.ListFloatingIpsMetadataParam): Promise<FetchResponse<200, types.ListFloatingIpsResponse200>> {
    return this.core.fetch('/floating_ips', 'get', metadata);
  }

  /**
   * Create a [Floating IP](#floating-ips).
   *
   * Provide the `server` attribute to assign the [Floating IP](#floating-ips) to that server
   * or provide a `home_location` to locate the [Floating IP](#floating-ips) at. Note that
   * the [Floating IP](#floating-ips) can be assigned to a [Server](#servers) in any
   * [Location](#locations) later on. For optimal routing it is advised to use the [Floating
   * IP](#floating-ips) in the same [Location](#locations) it was created in.
   *
   * @summary Create a Floating IP
   */
  create_floating_ip(body: types.CreateFloatingIpBodyParam): Promise<FetchResponse<201, types.CreateFloatingIpResponse201>> {
    return this.core.fetch('/floating_ips', 'post', body);
  }

  /**
   * Lists multiple [Actions](#actions).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Actions
   */
  list_floating_ips_actions(metadata?: types.ListFloatingIpsActionsMetadataParam): Promise<FetchResponse<200, types.ListFloatingIpsActionsResponse200>> {
    return this.core.fetch('/floating_ips/actions', 'get', metadata);
  }

  /**
   * Returns a single [Action](#actions).
   *
   * @summary Get an Action
   */
  get_floating_ips_action(metadata: types.GetFloatingIpsActionMetadataParam): Promise<FetchResponse<200, types.GetFloatingIpsActionResponse200>> {
    return this.core.fetch('/floating_ips/actions/{id}', 'get', metadata);
  }

  /**
   * Returns a single [Floating IP](#floating-ips).
   *
   * @summary Get a Floating IP
   */
  get_floating_ip(metadata: types.GetFloatingIpMetadataParam): Promise<FetchResponse<200, types.GetFloatingIpResponse200>> {
    return this.core.fetch('/floating_ips/{id}', 'get', metadata);
  }

  /**
   * Update a [Floating IP](#floating-ips).
   *
   * @summary Update a Floating IP
   */
  update_floating_ip(body: types.UpdateFloatingIpBodyParam, metadata: types.UpdateFloatingIpMetadataParam): Promise<FetchResponse<200, types.UpdateFloatingIpResponse200>>;
  update_floating_ip(metadata: types.UpdateFloatingIpMetadataParam): Promise<FetchResponse<200, types.UpdateFloatingIpResponse200>>;
  update_floating_ip(body?: types.UpdateFloatingIpBodyParam | types.UpdateFloatingIpMetadataParam, metadata?: types.UpdateFloatingIpMetadataParam): Promise<FetchResponse<200, types.UpdateFloatingIpResponse200>> {
    return this.core.fetch('/floating_ips/{id}', 'put', body, metadata);
  }

  /**
   * Deletes a [Floating IP](#floating-ips).
   *
   * If the IP is assigned to a resource it will be unassigned.
   *
   * @summary Delete a Floating IP
   */
  delete_floating_ip(metadata: types.DeleteFloatingIpMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/floating_ips/{id}', 'delete', metadata);
  }

  /**
   * Lists [Actions](#actions) for a [Floating IP](#floating-ips).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Actions for a Floating IP
   */
  list_floating_ip_actions(metadata: types.ListFloatingIpActionsMetadataParam): Promise<FetchResponse<200, types.ListFloatingIpActionsResponse200>> {
    return this.core.fetch('/floating_ips/{id}/actions', 'get', metadata);
  }

  /**
   * Assigns a [Floating IP](#floating-ips) to a [Server](#servers).
   *
   * @summary Assign a Floating IP to a Server
   */
  assign_floating_ip(body: types.AssignFloatingIpBodyParam, metadata: types.AssignFloatingIpMetadataParam): Promise<FetchResponse<201, types.AssignFloatingIpResponse201>> {
    return this.core.fetch('/floating_ips/{id}/actions/assign', 'post', body, metadata);
  }

  /**
   * Change the reverse DNS records for this [Floating IP](#floating-ips).
   *
   * Allows to modify the PTR records set for the IP address.
   *
   * @summary Change reverse DNS records for a Floating IP
   */
  change_floating_ip_dns_ptr(body: types.ChangeFloatingIpDnsPtrBodyParam, metadata: types.ChangeFloatingIpDnsPtrMetadataParam): Promise<FetchResponse<201, types.ChangeFloatingIpDnsPtrResponse201>> {
    return this.core.fetch('/floating_ips/{id}/actions/change_dns_ptr', 'post', body, metadata);
  }

  /**
   * Changes the protection settings configured for the [Floating IP](#floating-ips).
   *
   * @summary Change Floating IP Protection
   */
  change_floating_ip_protection(body: types.ChangeFloatingIpProtectionBodyParam, metadata: types.ChangeFloatingIpProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeFloatingIpProtectionResponse201>> {
    return this.core.fetch('/floating_ips/{id}/actions/change_protection', 'post', body, metadata);
  }

  /**
   * Unassigns a [Floating IP](#floating-ips).
   *
   * Results in the IP being unreachable. Can be assigned to another resource again.
   *
   * @summary Unassign a Floating IP
   */
  unassign_floating_ip(metadata: types.UnassignFloatingIpMetadataParam): Promise<FetchResponse<201, types.UnassignFloatingIpResponse201>> {
    return this.core.fetch('/floating_ips/{id}/actions/unassign', 'post', metadata);
  }

  /**
   * Returns a specific [Action](#actions) for a [Floating IP](#floating-ips).
   *
   * @summary Get an Action for a Floating IP
   */
  get_floating_ip_action(metadata: types.GetFloatingIpActionMetadataParam): Promise<FetchResponse<200, types.GetFloatingIpActionResponse200>> {
    return this.core.fetch('/floating_ips/{id}/actions/{action_id}', 'get', metadata);
  }

  /**
   * Returns all Image objects. You can select specific Image types only and sort the results
   * by using URI parameters.
   *
   * @summary List Images
   */
  list_images(metadata?: types.ListImagesMetadataParam): Promise<FetchResponse<200, types.ListImagesResponse200>> {
    return this.core.fetch('/images', 'get', metadata);
  }

  /**
   * Returns all Action objects. You can `sort` the results by using the sort URI parameter,
   * and filter them with the `status` and `id` parameter.
   *
   * @summary List Actions
   */
  list_images_actions(metadata?: types.ListImagesActionsMetadataParam): Promise<FetchResponse<200, types.ListImagesActionsResponse200>> {
    return this.core.fetch('/images/actions', 'get', metadata);
  }

  /**
   * Returns a specific Action object.
   *
   * @summary Get an Action
   */
  get_images_action(metadata: types.GetImagesActionMetadataParam): Promise<FetchResponse<200, types.GetImagesActionResponse200>> {
    return this.core.fetch('/images/actions/{id}', 'get', metadata);
  }

  /**
   * Returns a specific Image object.
   *
   * @summary Get an Image
   */
  get_image(metadata: types.GetImageMetadataParam): Promise<FetchResponse<200, types.GetImageResponse200>> {
    return this.core.fetch('/images/{id}', 'get', metadata);
  }

  /**
   * Updates the Image. You may change the description, convert a Backup Image to a Snapshot
   * Image or change the Image labels. Only Images of type `snapshot` and `backup` can be
   * updated.
   *
   * @summary Update an Image
   */
  update_image(body: types.UpdateImageBodyParam, metadata: types.UpdateImageMetadataParam): Promise<FetchResponse<200, types.UpdateImageResponse200>>;
  update_image(metadata: types.UpdateImageMetadataParam): Promise<FetchResponse<200, types.UpdateImageResponse200>>;
  update_image(body?: types.UpdateImageBodyParam | types.UpdateImageMetadataParam, metadata?: types.UpdateImageMetadataParam): Promise<FetchResponse<200, types.UpdateImageResponse200>> {
    return this.core.fetch('/images/{id}', 'put', body, metadata);
  }

  /**
   * Deletes an Image. Only Images of type `snapshot` and `backup` can be deleted.
   *
   * @summary Delete an Image
   */
  delete_image(metadata: types.DeleteImageMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/images/{id}', 'delete', metadata);
  }

  /**
   * Returns all Action objects for an Image. You can sort the results by using the `sort`
   * URI parameter, and filter them with the `status` parameter.
   *
   * @summary List Actions for an Image
   */
  list_image_actions(metadata: types.ListImageActionsMetadataParam): Promise<FetchResponse<200, types.ListImageActionsResponse200>> {
    return this.core.fetch('/images/{id}/actions', 'get', metadata);
  }

  /**
   * Changes the protection configuration of the Image. Can only be used on snapshots.
   *
   * @summary Change Image Protection
   */
  change_image_protection(body: types.ChangeImageProtectionBodyParam, metadata: types.ChangeImageProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeImageProtectionResponse201>>;
  change_image_protection(metadata: types.ChangeImageProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeImageProtectionResponse201>>;
  change_image_protection(body?: types.ChangeImageProtectionBodyParam | types.ChangeImageProtectionMetadataParam, metadata?: types.ChangeImageProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeImageProtectionResponse201>> {
    return this.core.fetch('/images/{id}/actions/change_protection', 'post', body, metadata);
  }

  /**
   * Returns a specific Action for an Image.
   *
   * @summary Get an Action for an Image
   */
  get_image_action(metadata: types.GetImageActionMetadataParam): Promise<FetchResponse<200, types.GetImageActionResponse200>> {
    return this.core.fetch('/images/{id}/actions/{action_id}', 'get', metadata);
  }

  /**
   * Returns all available ISO objects.
   *
   * @summary List ISOs
   */
  list_isos(metadata?: types.ListIsosMetadataParam): Promise<FetchResponse<200, types.ListIsosResponse200>> {
    return this.core.fetch('/isos', 'get', metadata);
  }

  /**
   * Returns a specific ISO object.
   *
   * @summary Get an ISO
   */
  get_iso(metadata: types.GetIsoMetadataParam): Promise<FetchResponse<200, types.GetIsoResponse200>> {
    return this.core.fetch('/isos/{id}', 'get', metadata);
  }

  /**
   * Gets all Load Balancer type objects.
   *
   * @summary List Load Balancer Types
   */
  list_load_balancer_types(metadata?: types.ListLoadBalancerTypesMetadataParam): Promise<FetchResponse<200, types.ListLoadBalancerTypesResponse200>> {
    return this.core.fetch('/load_balancer_types', 'get', metadata);
  }

  /**
   * Gets a specific Load Balancer type object.
   *
   * @summary Get a Load Balancer Type
   */
  get_load_balancer_type(metadata: types.GetLoadBalancerTypeMetadataParam): Promise<FetchResponse<200, types.GetLoadBalancerTypeResponse200>> {
    return this.core.fetch('/load_balancer_types/{id}', 'get', metadata);
  }

  /**
   * Gets all existing Load Balancers that you have available.
   *
   * @summary List Load Balancers
   */
  list_load_balancers(metadata?: types.ListLoadBalancersMetadataParam): Promise<FetchResponse<200, types.ListLoadBalancersResponse200>> {
    return this.core.fetch('/load_balancers', 'get', metadata);
  }

  /**
   * Creates a Load Balancer.
   *
   * #### Call specific error codes
   *
   * | Code                                    | Description                                 
   *                                                          |
   * |-----------------------------------------|-------------------------------------------------------------------------------------------------------|
   * | `cloud_resource_ip_not_allowed`         | The IP you are trying to add as a target
   * belongs to a Hetzner Cloud resource                          |
   * | `ip_not_owned`                          | The IP is not owned by the owner of the
   * project of the Load Balancer                                  |
   * | `load_balancer_not_attached_to_network` | The Load Balancer is not attached to a
   * network                                                        |
   * | `robot_unavailable`                     | Robot was not available. The caller may
   * retry the operation after a short delay.                      |
   * | `server_not_attached_to_network`        | The server you are trying to add as a target
   * is not attached to the same network as the Load Balancer |
   * | `source_port_already_used`              | The source port you are trying to add is
   * already in use                                               |
   * | `missing_ipv4`                          | The server that you are trying to add as a
   * public target does not have a public IPv4 address          |
   * | `target_already_defined`                | The Load Balancer target you are trying to
   * define is already defined                                  |
   *
   * @summary Create a Load Balancer
   */
  create_load_balancer(body: types.CreateLoadBalancerBodyParam): Promise<FetchResponse<201, types.CreateLoadBalancerResponse201>> {
    return this.core.fetch('/load_balancers', 'post', body);
  }

  /**
   * Returns all Action objects. You can `sort` the results by using the sort URI parameter,
   * and filter them with the `status` and `id` parameter.
   *
   * @summary List Actions
   */
  list_load_balancers_actions(metadata?: types.ListLoadBalancersActionsMetadataParam): Promise<FetchResponse<200, types.ListLoadBalancersActionsResponse200>> {
    return this.core.fetch('/load_balancers/actions', 'get', metadata);
  }

  /**
   * Returns a specific Action object.
   *
   * @summary Get an Action
   */
  get_load_balancers_action(metadata: types.GetLoadBalancersActionMetadataParam): Promise<FetchResponse<200, types.GetLoadBalancersActionResponse200>> {
    return this.core.fetch('/load_balancers/actions/{id}', 'get', metadata);
  }

  /**
   * Gets a specific Load Balancer object.
   *
   * @summary Get a Load Balancer
   */
  get_load_balancer(metadata: types.GetLoadBalancerMetadataParam): Promise<FetchResponse<200, types.GetLoadBalancerResponse200>> {
    return this.core.fetch('/load_balancers/{id}', 'get', metadata);
  }

  /**
   * Updates a Load Balancer. You can update a Load Balancer’s name and a Load Balancer’s
   * labels.
   *
   * Note: if the Load Balancer object changes during the request, the response will be a
   * “conflict” error.
   *
   * @summary Update a Load Balancer
   */
  update_load_balancer(body: types.UpdateLoadBalancerBodyParam, metadata: types.UpdateLoadBalancerMetadataParam): Promise<FetchResponse<200, types.UpdateLoadBalancerResponse200>>;
  update_load_balancer(metadata: types.UpdateLoadBalancerMetadataParam): Promise<FetchResponse<200, types.UpdateLoadBalancerResponse200>>;
  update_load_balancer(body?: types.UpdateLoadBalancerBodyParam | types.UpdateLoadBalancerMetadataParam, metadata?: types.UpdateLoadBalancerMetadataParam): Promise<FetchResponse<200, types.UpdateLoadBalancerResponse200>> {
    return this.core.fetch('/load_balancers/{id}', 'put', body, metadata);
  }

  /**
   * Deletes a Load Balancer.
   *
   * @summary Delete a Load Balancer
   */
  delete_load_balancer(metadata: types.DeleteLoadBalancerMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/load_balancers/{id}', 'delete', metadata);
  }

  /**
   * Returns all Action objects for a Load Balancer. You can sort the results by using the
   * `sort` URI parameter, and filter them with the `status` parameter.
   *
   * @summary List Actions for a Load Balancer
   */
  list_load_balancer_actions(metadata: types.ListLoadBalancerActionsMetadataParam): Promise<FetchResponse<200, types.ListLoadBalancerActionsResponse200>> {
    return this.core.fetch('/load_balancers/{id}/actions', 'get', metadata);
  }

  /**
   * Adds a service to a Load Balancer.
   *
   * #### Call specific error codes
   *
   * | Code                       | Description                                             |
   * |----------------------------|---------------------------------------------------------|
   * | `source_port_already_used` | The source port you are trying to add is already in use |
   *
   * @summary Add Service
   */
  add_load_balancer_service(body: types.AddLoadBalancerServiceBodyParam, metadata: types.AddLoadBalancerServiceMetadataParam): Promise<FetchResponse<201, types.AddLoadBalancerServiceResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/add_service', 'post', body, metadata);
  }

  /**
   * Adds a target to a Load Balancer.
   *
   * #### Call specific error codes
   *
   * | Code                                      | Description                               
   *                                                            |
   * |-------------------------------------------|-------------------------------------------------------------------------------------------------------|
   * | `cloud_resource_ip_not_allowed`           | The IP you are trying to add as a target
   * belongs to a Hetzner Cloud resource                          |
   * | `ip_not_owned`                            | The IP you are trying to add as a target
   * is not owned by the Project owner                            |
   * | `load_balancer_public_interface_disabled` | The Load Balancer's public network
   * interface is disabled                                              |
   * | `load_balancer_not_attached_to_network`   | The Load Balancer is not attached to a
   * network                                                        |
   * | `robot_unavailable`                       | Robot was not available. The caller may
   * retry the operation after a short delay.                      |
   * | `server_not_attached_to_network`          | The server you are trying to add as a
   * target is not attached to the same network as the Load Balancer |
   * | `missing_ipv4`                            | The server that you are trying to add as a
   * public target does not have a public IPv4 address          |
   * | `target_already_defined`                  | The Load Balancer target you are trying to
   * define is already defined                                  |
   *
   * @summary Add Target
   */
  add_load_balancer_target(body: types.AddLoadBalancerTargetBodyParam, metadata: types.AddLoadBalancerTargetMetadataParam): Promise<FetchResponse<201, types.AddLoadBalancerTargetResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/add_target', 'post', body, metadata);
  }

  /**
   * Attach a Load Balancer to a Network.
   *
   * **Call specific error codes**
   *
   * | Code                             | Description                                        
   *                   |
   * |----------------------------------|-----------------------------------------------------------------------|
   * | `load_balancer_already_attached` | The Load Balancer is already attached to a network 
   *                   |
   * | `ip_not_available`               | The provided Network IP is not available           
   *                   |
   * | `no_subnet_available`            | No Subnet or IP is available for the Load Balancer
   * within the network |
   *
   * @summary Attach a Load Balancer to a Network
   */
  attach_load_balancer_to_network(body: types.AttachLoadBalancerToNetworkBodyParam, metadata: types.AttachLoadBalancerToNetworkMetadataParam): Promise<FetchResponse<201, types.AttachLoadBalancerToNetworkResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/attach_to_network', 'post', body, metadata);
  }

  /**
   * Change the algorithm that determines to which target new requests are sent.
   *
   * @summary Change Algorithm
   */
  change_load_balancer_algorithm(body: types.ChangeLoadBalancerAlgorithmBodyParam, metadata: types.ChangeLoadBalancerAlgorithmMetadataParam): Promise<FetchResponse<201, types.ChangeLoadBalancerAlgorithmResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/change_algorithm', 'post', body, metadata);
  }

  /**
   * Changes the hostname that will appear when getting the hostname belonging to the public
   * IPs (IPv4 and IPv6) of this Load Balancer.
   *
   * Floating IPs assigned to the Server are not affected by this.
   *
   * @summary Change reverse DNS entry for this Load Balancer
   */
  change_load_balancer_dns_ptr(body: types.ChangeLoadBalancerDnsPtrBodyParam, metadata: types.ChangeLoadBalancerDnsPtrMetadataParam): Promise<FetchResponse<201, types.ChangeLoadBalancerDnsPtrResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/change_dns_ptr', 'post', body, metadata);
  }

  /**
   * Changes the protection configuration of a Load Balancer.
   *
   * @summary Change Load Balancer Protection
   */
  change_load_balancer_protection(body: types.ChangeLoadBalancerProtectionBodyParam, metadata: types.ChangeLoadBalancerProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeLoadBalancerProtectionResponse201>>;
  change_load_balancer_protection(metadata: types.ChangeLoadBalancerProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeLoadBalancerProtectionResponse201>>;
  change_load_balancer_protection(body?: types.ChangeLoadBalancerProtectionBodyParam | types.ChangeLoadBalancerProtectionMetadataParam, metadata?: types.ChangeLoadBalancerProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeLoadBalancerProtectionResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/change_protection', 'post', body, metadata);
  }

  /**
   * Changes the type (Max Services, Max Targets and Max Connections) of a Load Balancer.
   *
   * **Call specific error codes**
   *
   * | Code                         | Description                                            
   *         |
   * |------------------------------|-----------------------------------------------------------------|
   * | `invalid_load_balancer_type` | The Load Balancer type does not fit for the given Load
   * Balancer |
   *
   * @summary Change the Type of a Load Balancer
   */
  change_load_balancer_type(body: types.ChangeLoadBalancerTypeBodyParam, metadata: types.ChangeLoadBalancerTypeMetadataParam): Promise<FetchResponse<201, types.ChangeLoadBalancerTypeResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/change_type', 'post', body, metadata);
  }

  /**
   * Delete a service of a Load Balancer.
   *
   * @summary Delete Service
   */
  delete_load_balancer_service(body: types.DeleteLoadBalancerServiceBodyParam, metadata: types.DeleteLoadBalancerServiceMetadataParam): Promise<FetchResponse<201, types.DeleteLoadBalancerServiceResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/delete_service', 'post', body, metadata);
  }

  /**
   * Detaches a Load Balancer from a network.
   *
   * @summary Detach a Load Balancer from a Network
   */
  detach_load_balancer_from_network(body: types.DetachLoadBalancerFromNetworkBodyParam, metadata: types.DetachLoadBalancerFromNetworkMetadataParam): Promise<FetchResponse<201, types.DetachLoadBalancerFromNetworkResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/detach_from_network', 'post', body, metadata);
  }

  /**
   * Disable the public interface of a Load Balancer. The Load Balancer will be not
   * accessible from the internet via its public IPs.
   *
   * #### Call specific error codes
   *
   * | Code                                      | Description                               
   *                                     |
   * |-------------------------------------------|--------------------------------------------------------------------------------|
   * | `load_balancer_not_attached_to_network`   |  The Load Balancer is not attached to a
   * network                                |
   * | `targets_without_use_private_ip`          | The Load Balancer has targets that use the
   * public IP instead of the private IP |
   *
   * @summary Disable the public interface of a Load Balancer
   */
  disable_load_balancer_public_interface(metadata: types.DisableLoadBalancerPublicInterfaceMetadataParam): Promise<FetchResponse<201, types.DisableLoadBalancerPublicInterfaceResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/disable_public_interface', 'post', metadata);
  }

  /**
   * Enable the public interface of a Load Balancer. The Load Balancer will be accessible
   * from the internet via its public IPs.
   *
   * @summary Enable the public interface of a Load Balancer
   */
  enable_load_balancer_public_interface(metadata: types.EnableLoadBalancerPublicInterfaceMetadataParam): Promise<FetchResponse<201, types.EnableLoadBalancerPublicInterfaceResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/enable_public_interface', 'post', metadata);
  }

  /**
   * Removes a target from a Load Balancer.
   *
   * @summary Remove Target
   */
  remove_load_balancer_target(body: types.RemoveLoadBalancerTargetBodyParam, metadata: types.RemoveLoadBalancerTargetMetadataParam): Promise<FetchResponse<201, types.RemoveLoadBalancerTargetResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/remove_target', 'post', body, metadata);
  }

  /**
   * Updates a Load Balancer Service.
   *
   * #### Call specific error codes
   *
   * | Code                       | Description                                             |
   * |----------------------------|---------------------------------------------------------|
   * | `source_port_already_used` | The source port you are trying to add is already in use |
   *
   * @summary Update Service
   */
  update_load_balancer_service(body: types.UpdateLoadBalancerServiceBodyParam, metadata: types.UpdateLoadBalancerServiceMetadataParam): Promise<FetchResponse<201, types.UpdateLoadBalancerServiceResponse201>> {
    return this.core.fetch('/load_balancers/{id}/actions/update_service', 'post', body, metadata);
  }

  /**
   * Returns a specific Action for a Load Balancer.
   *
   * @summary Get an Action for a Load Balancer
   */
  get_load_balancer_action(metadata: types.GetLoadBalancerActionMetadataParam): Promise<FetchResponse<200, types.GetLoadBalancerActionResponse200>> {
    return this.core.fetch('/load_balancers/{id}/actions/{action_id}', 'get', metadata);
  }

  /**
   * You must specify the type of metric to get: `open_connections`,
   * `connections_per_second`, `requests_per_second` or `bandwidth`. You can also specify
   * more than one type by comma separation, e.g. `requests_per_second,bandwidth`.
   *
   * Depending on the type you will get different time series data:
   *
   * |Type | Timeseries | Unit | Description |
   * |---- |------------|------|-------------|
   * | open_connections | open_connections | number | Open connections |
   * | connections_per_second | connections_per_second | connections/s | Connections per
   * second |
   * | requests_per_second | requests_per_second | requests/s | Requests per second |
   * | bandwidth | bandwidth.in | bytes/s | Ingress bandwidth |
   * || bandwidth.out | bytes/s | Egress bandwidth |
   *
   * Metrics are available for the last 30 days only.
   *
   * If you do not provide the step argument we will automatically adjust it so that 200
   * samples are returned.
   *
   * We limit the number of samples to a maximum of 500 and will adjust the step parameter
   * accordingly.
   *
   * @summary Get Metrics for a LoadBalancer
   */
  get_load_balancer_metrics(metadata: types.GetLoadBalancerMetricsMetadataParam): Promise<FetchResponse<200, types.GetLoadBalancerMetricsResponse200>> {
    return this.core.fetch('/load_balancers/{id}/metrics', 'get', metadata);
  }

  /**
   * Returns all [Locations](#locations).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Locations
   */
  list_locations(metadata?: types.ListLocationsMetadataParam): Promise<FetchResponse<200, types.ListLocationsResponse200>> {
    return this.core.fetch('/locations', 'get', metadata);
  }

  /**
   * Returns a [Location](#locations).
   *
   * @summary Get a Location
   */
  get_location(metadata: types.GetLocationMetadataParam): Promise<FetchResponse<200, types.GetLocationResponse200>> {
    return this.core.fetch('/locations/{id}', 'get', metadata);
  }

  /**
   * List multiple [Networks](#networks).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Networks
   */
  list_networks(metadata?: types.ListNetworksMetadataParam): Promise<FetchResponse<200, types.ListNetworksResponse200>> {
    return this.core.fetch('/networks', 'get', metadata);
  }

  /**
   * Creates a [Network](#networks).
   *
   * The provided `ip_range` can only be extended later on, but not reduced.
   *
   * Subnets can be added now or later on using the [add subnet
   * action](#network-actions-add-a-subnet-to-a-network). If you do not specify an `ip_range`
   * for the subnet the first available /24 range will be used.
   *
   * Routes can be added now or later by using the [add route
   * action](#network-actions-add-a-route-to-a-network).
   *
   * @summary Create a Network
   */
  create_network(body: types.CreateNetworkBodyParam): Promise<FetchResponse<201, types.CreateNetworkResponse201>> {
    return this.core.fetch('/networks', 'post', body);
  }

  /**
   * Lists multiple [Actions](#actions).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Actions
   */
  list_networks_actions(metadata?: types.ListNetworksActionsMetadataParam): Promise<FetchResponse<200, types.ListNetworksActionsResponse200>> {
    return this.core.fetch('/networks/actions', 'get', metadata);
  }

  /**
   * Returns a single [Action](#actions).
   *
   * @summary Get an Action
   */
  get_networks_action(metadata: types.GetNetworksActionMetadataParam): Promise<FetchResponse<200, types.GetNetworksActionResponse200>> {
    return this.core.fetch('/networks/actions/{id}', 'get', metadata);
  }

  /**
   * Get a specific [Network](#networks).
   *
   * @summary Get a Network
   */
  get_network(metadata: types.GetNetworkMetadataParam): Promise<FetchResponse<200, types.GetNetworkResponse200>> {
    return this.core.fetch('/networks/{id}', 'get', metadata);
  }

  /**
   * Update a [Network](#networks).
   *
   * If a change is currently being performed on this [Network](#networks), a error response
   * with code `conflict` will be returned.
   *
   * @summary Update a Network
   */
  update_network(body: types.UpdateNetworkBodyParam, metadata: types.UpdateNetworkMetadataParam): Promise<FetchResponse<200, types.UpdateNetworkResponse200>>;
  update_network(metadata: types.UpdateNetworkMetadataParam): Promise<FetchResponse<200, types.UpdateNetworkResponse200>>;
  update_network(body?: types.UpdateNetworkBodyParam | types.UpdateNetworkMetadataParam, metadata?: types.UpdateNetworkMetadataParam): Promise<FetchResponse<200, types.UpdateNetworkResponse200>> {
    return this.core.fetch('/networks/{id}', 'put', body, metadata);
  }

  /**
   * Deletes a [Network](#networks).
   *
   * Attached resources will be detached automatically.
   *
   * @summary Delete a Network
   */
  delete_network(metadata: types.DeleteNetworkMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/networks/{id}', 'delete', metadata);
  }

  /**
   * Lists [Actions](#actions) for a [Network](#networks).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Actions for a Network
   */
  list_network_actions(metadata: types.ListNetworkActionsMetadataParam): Promise<FetchResponse<200, types.ListNetworkActionsResponse200>> {
    return this.core.fetch('/networks/{id}/actions', 'get', metadata);
  }

  /**
   * Adds a route entry to a [Network](#networks).
   *
   * If a change is currently being performed on this [Network](#networks), a error response
   * with code `conflict` will be returned.
   *
   * @summary Add a route to a Network
   */
  add_network_route(body: types.AddNetworkRouteBodyParam, metadata: types.AddNetworkRouteMetadataParam): Promise<FetchResponse<201, types.AddNetworkRouteResponse201>> {
    return this.core.fetch('/networks/{id}/actions/add_route', 'post', body, metadata);
  }

  /**
   * Adds a new subnet to the [Network](#networks).
   *
   * If the subnet `ip_range` is not provided, the first available `/24` IP range will be
   * used.
   *
   * If a change is currently being performed on this [Network](#networks), a error response
   * with code `conflict` will be returned.
   *
   * @summary Add a subnet to a Network
   */
  add_network_subnet(body: types.AddNetworkSubnetBodyParam, metadata: types.AddNetworkSubnetMetadataParam): Promise<FetchResponse<201, types.AddNetworkSubnetResponse201>> {
    return this.core.fetch('/networks/{id}/actions/add_subnet', 'post', body, metadata);
  }

  /**
   * Changes the IP range of a [Network](#networks).
   *
   * The following restrictions apply to changing the IP range:
   * - IP ranges can only be extended and never shrunk.
   * - IPs can only be added to the end of the existing range, therefore only the netmask is
   * allowed to be changed.
   *
   * To update the routes on the connected [Servers](#servers), they need to be rebooted or
   * the routes to be updated manually.
   *
   * For example if the [Network](#networks) has a range of `10.0.0.0/16` to extend it the
   * new range has to start with the IP `10.0.0.0` as well. The netmask `/16` can be changed
   * to a smaller one then `16` therefore increasing the IP range. A valid entry would be
   * `10.0.0.0/15`, `10.0.0.0/14` or `10.0.0.0/13` and so on.
   *
   * If a change is currently being performed on this [Network](#networks), a error response
   * with code `conflict` will be returned.
   *
   * @summary Change IP range of a Network
   */
  change_network_ip_range(body: types.ChangeNetworkIpRangeBodyParam, metadata: types.ChangeNetworkIpRangeMetadataParam): Promise<FetchResponse<201, types.ChangeNetworkIpRangeResponse201>> {
    return this.core.fetch('/networks/{id}/actions/change_ip_range', 'post', body, metadata);
  }

  /**
   * Changes the protection settings of a [Network](#networks).
   *
   * If a change is currently being performed on this [Network](#networks), a error response
   * with code `conflict` will be returned.
   *
   * @summary Change Network Protection
   */
  change_network_protection(body: types.ChangeNetworkProtectionBodyParam, metadata: types.ChangeNetworkProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeNetworkProtectionResponse201>>;
  change_network_protection(metadata: types.ChangeNetworkProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeNetworkProtectionResponse201>>;
  change_network_protection(body?: types.ChangeNetworkProtectionBodyParam | types.ChangeNetworkProtectionMetadataParam, metadata?: types.ChangeNetworkProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeNetworkProtectionResponse201>> {
    return this.core.fetch('/networks/{id}/actions/change_protection', 'post', body, metadata);
  }

  /**
   * Delete a route entry from a [Network](#networks).
   *
   * If a change is currently being performed on this [Network](#networks), a error response
   * with code `conflict` will be returned.
   *
   * @summary Delete a route from a Network
   */
  delete_network_route(body: types.DeleteNetworkRouteBodyParam, metadata: types.DeleteNetworkRouteMetadataParam): Promise<FetchResponse<201, types.DeleteNetworkRouteResponse201>> {
    return this.core.fetch('/networks/{id}/actions/delete_route', 'post', body, metadata);
  }

  /**
   * Deletes a single subnet entry from a [Network](#networks).
   *
   * Subnets containing attached resources can not be deleted, they must be detached
   * beforehand.
   *
   * If a change is currently being performed on this [Network](#networks), a error response
   * with code `conflict` will be returned.
   *
   * @summary Delete a subnet from a Network
   */
  delete_network_subnet(body: types.DeleteNetworkSubnetBodyParam, metadata: types.DeleteNetworkSubnetMetadataParam): Promise<FetchResponse<201, types.DeleteNetworkSubnetResponse201>> {
    return this.core.fetch('/networks/{id}/actions/delete_subnet', 'post', body, metadata);
  }

  /**
   * Returns a specific [Action](#actions) for a [Network](#networks).
   *
   * @summary Get an Action for a Network
   */
  get_network_action(metadata: types.GetNetworkActionMetadataParam): Promise<FetchResponse<200, types.GetNetworkActionResponse200>> {
    return this.core.fetch('/networks/{id}/actions/{action_id}', 'get', metadata);
  }

  /**
   * Returns all Placement Group objects.
   *
   * @summary List Placement Groups
   */
  list_placement_groups(metadata?: types.ListPlacementGroupsMetadataParam): Promise<FetchResponse<200, types.ListPlacementGroupsResponse200>> {
    return this.core.fetch('/placement_groups', 'get', metadata);
  }

  /**
   * Creates a new Placement Group.
   *
   * @summary Create a PlacementGroup
   */
  create_placement_group(body: types.CreatePlacementGroupBodyParam): Promise<FetchResponse<201, types.CreatePlacementGroupResponse201>> {
    return this.core.fetch('/placement_groups', 'post', body);
  }

  /**
   * Gets a specific Placement Group object.
   *
   * @summary Get a PlacementGroup
   */
  get_placement_group(metadata: types.GetPlacementGroupMetadataParam): Promise<FetchResponse<200, types.GetPlacementGroupResponse200>> {
    return this.core.fetch('/placement_groups/{id}', 'get', metadata);
  }

  /**
   * Updates the Placement Group properties.
   *
   * Note: if the Placement Group object changes during the request, the response will be a
   * “conflict” error.
   *
   * @summary Update a PlacementGroup
   */
  update_placement_group(body: types.UpdatePlacementGroupBodyParam, metadata: types.UpdatePlacementGroupMetadataParam): Promise<FetchResponse<200, types.UpdatePlacementGroupResponse200>>;
  update_placement_group(metadata: types.UpdatePlacementGroupMetadataParam): Promise<FetchResponse<200, types.UpdatePlacementGroupResponse200>>;
  update_placement_group(body?: types.UpdatePlacementGroupBodyParam | types.UpdatePlacementGroupMetadataParam, metadata?: types.UpdatePlacementGroupMetadataParam): Promise<FetchResponse<200, types.UpdatePlacementGroupResponse200>> {
    return this.core.fetch('/placement_groups/{id}', 'put', body, metadata);
  }

  /**
   * Deletes a Placement Group.
   *
   * @summary Delete a PlacementGroup
   */
  delete_placement_group(metadata: types.DeletePlacementGroupMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/placement_groups/{id}', 'delete', metadata);
  }

  /**
   * Returns prices for all resources available on the platform. VAT and currency of the
   * Project owner are used for calculations.
   *
   * Both net and gross prices are included in the response.
   *
   * @summary Get all prices
   */
  get_pricing(): Promise<FetchResponse<200, types.GetPricingResponse200>> {
    return this.core.fetch('/pricing', 'get');
  }

  /**
   * List multiple [Primary IPs](#primary-ips).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Primary IPs
   */
  list_primary_ips(metadata?: types.ListPrimaryIpsMetadataParam): Promise<FetchResponse<200, types.ListPrimaryIpsResponse200>> {
    return this.core.fetch('/primary_ips', 'get', metadata);
  }

  /**
   * Create a new [Primary IP](#primary-ips).
   *
   * Can optionally be assigned to a resource by providing an `assignee_id` and
   * `assignee_type`.
   *
   * If not assigned to a resource the `datacenter` key needs to be provided. This can be
   * either the ID or the name of the [Datacenter](#datacenters) this [Primary
   * IP](#primary-ips) shall be created in.
   *
   * A [Primary IP](#primary-ips) can only be assigned to resource in the same
   * [Datacenter](#datacenters) later on.
   *
   * #### Call specific error codes
   *
   * | Code                          | Description                                           
   *                   |
   * |------------------------------
   * |------------------------------------------------------------------------- |
   * | `server_not_stopped`          | The specified [Server](#servers) is running, but needs
   * to be powered off |
   * | `server_has_ipv4`             | The [Server](#servers) already has an ipv4 address    
   *                   |
   * | `server_has_ipv6`             | The [Server](#servers) already has an ipv6 address    
   *                   |
   *
   * @summary Create a Primary IP
   */
  create_primary_ip(body: types.CreatePrimaryIpBodyParam): Promise<FetchResponse<201, types.CreatePrimaryIpResponse201>> {
    return this.core.fetch('/primary_ips', 'post', body);
  }

  /**
   * Lists multiple [Actions](#actions).
   *
   * Use the provided URI parameters to modify the result.
   *
   * @summary List Actions
   */
  list_primary_ips_actions(metadata?: types.ListPrimaryIpsActionsMetadataParam): Promise<FetchResponse<200, types.ListPrimaryIpsActionsResponse200>> {
    return this.core.fetch('/primary_ips/actions', 'get', metadata);
  }

  /**
   * Returns a single [Action](#actions).
   *
   * @summary Get an Action
   */
  get_primary_ips_action(metadata: types.GetPrimaryIpsActionMetadataParam): Promise<FetchResponse<200, types.GetPrimaryIpsActionResponse200>> {
    return this.core.fetch('/primary_ips/actions/{id}', 'get', metadata);
  }

  /**
   * Returns a [Primary IP](#primary-ips).
   *
   * @summary Get a Primary IP
   */
  get_primary_ip(metadata: types.GetPrimaryIpMetadataParam): Promise<FetchResponse<200, types.GetPrimaryIpResponse200>> {
    return this.core.fetch('/primary_ips/{id}', 'get', metadata);
  }

  /**
   * Update a [Primary IP](#primary-ips).
   *
   * If another change is concurrently performed on this [Primary IP](#primary-ips), a error
   * response with code `conflict` will be returned.
   *
   * @summary Update a Primary IP
   */
  update_primary_ip(body: types.UpdatePrimaryIpBodyParam, metadata: types.UpdatePrimaryIpMetadataParam): Promise<FetchResponse<200, types.UpdatePrimaryIpResponse200>>;
  update_primary_ip(metadata: types.UpdatePrimaryIpMetadataParam): Promise<FetchResponse<200, types.UpdatePrimaryIpResponse200>>;
  update_primary_ip(body?: types.UpdatePrimaryIpBodyParam | types.UpdatePrimaryIpMetadataParam, metadata?: types.UpdatePrimaryIpMetadataParam): Promise<FetchResponse<200, types.UpdatePrimaryIpResponse200>> {
    return this.core.fetch('/primary_ips/{id}', 'put', body, metadata);
  }

  /**
   * Deletes a [Primary IP](#primary-ips).
   *
   * If assigned to a [Server](#servers) the [Primary IP](#primary-ips) will be unassigned
   * automatically. The [Server](#servers) must be powered off (status `off`) in order for
   * this operation to succeed.
   *
   * @summary Delete a Primary IP
   */
  delete_primary_ip(metadata: types.DeletePrimaryIpMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/primary_ips/{id}', 'delete', metadata);
  }

  /**
   * Assign a [Primary IP](#primary-ips) to a resource.
   *
   * A [Server](#servers) can only have one [Primary IP](#primary-ips) of type `ipv4` and one
   * of type `ipv6` assigned. If you need more IPs use [Floating IPs](#floating-ips).
   *
   * A [Server](#servers) must be powered off (status `off`) in order for this operation to
   * succeed.
   *
   * #### Error Codes specific to this Call
   *
   * | Code                          | Description                                           
   *                           |
   * |------------------------------
   * |--------------------------------------------------------------------------------- |
   * | `server_not_stopped`          | The [Server](#servers) is running, but needs to be
   * powered off                   |
   * | `primary_ip_already_assigned` | [Primary IP](#primary-ips) is already assigned to a
   * different [Server](#servers) |
   * | `server_has_ipv4`             | The [Server](#servers) already has an IPv4 address    
   *                           |
   * | `server_has_ipv6`             | The [Server](#servers) already has an IPv6 address    
   *                           |
   *
   * @summary Assign a Primary IP to a resource
   */
  assign_primary_ip(body: types.AssignPrimaryIpBodyParam, metadata: types.AssignPrimaryIpMetadataParam): Promise<FetchResponse<201, types.AssignPrimaryIpResponse201>> {
    return this.core.fetch('/primary_ips/{id}/actions/assign', 'post', body, metadata);
  }

  /**
   * Change the reverse DNS records for this [Primary IP](#primary-ips).
   *
   * Allows to modify the PTR records set for the IP address.
   *
   * @summary Change reverse DNS records for a Primary IP
   */
  change_primary_ip_dns_ptr(body: types.ChangePrimaryIpDnsPtrBodyParam, metadata: types.ChangePrimaryIpDnsPtrMetadataParam): Promise<FetchResponse<201, types.ChangePrimaryIpDnsPtrResponse201>> {
    return this.core.fetch('/primary_ips/{id}/actions/change_dns_ptr', 'post', body, metadata);
  }

  /**
   * Changes the protection configuration of a [Primary IP](#primary-ips).
   *
   * A [Primary IPs](#primary-ips) deletion protection can only be enabled if its
   * `auto_delete` property is set to `false`.
   *
   * @summary Change Primary IP Protection
   */
  change_primary_ip_protection(body: types.ChangePrimaryIpProtectionBodyParam, metadata: types.ChangePrimaryIpProtectionMetadataParam): Promise<FetchResponse<201, types.ChangePrimaryIpProtectionResponse201>> {
    return this.core.fetch('/primary_ips/{id}/actions/change_protection', 'post', body, metadata);
  }

  /**
   * Unassign a [Primary IP](#primary-ips) from a resource.
   *
   * A [Server](#servers) must be powered off (status `off`) in order for this operation to
   * succeed.
   *
   * A [Server](#server) requires at least one network interface (public or private) to be
   * powered on.
   *
   * #### Error Codes specific to this Call
   *
   * | Code                              | Description                                       
   *            |
   * |----------------------------------
   * |-------------------------------------------------------------- |
   * | `server_not_stopped`              | The [Server](#server) is running, but needs to be
   * powered off |
   * | `server_is_load_balancer_target`  | The [Server](#server) IPv4 address is a
   * loadbalancer target   |
   *
   * @summary Unassign a Primary IP from a resource
   */
  unassign_primary_ip(metadata: types.UnassignPrimaryIpMetadataParam): Promise<FetchResponse<201, types.UnassignPrimaryIpResponse201>> {
    return this.core.fetch('/primary_ips/{id}/actions/unassign', 'post', metadata);
  }

  /**
   * Gets all Server type objects.
   *
   * @summary List Server Types
   */
  list_server_types(metadata?: types.ListServerTypesMetadataParam): Promise<FetchResponse<200, types.ListServerTypesResponse200>> {
    return this.core.fetch('/server_types', 'get', metadata);
  }

  /**
   * Gets a specific Server type object.
   *
   * @summary Get a Server Type
   */
  get_server_type(metadata: types.GetServerTypeMetadataParam): Promise<FetchResponse<200, types.GetServerTypeResponse200>> {
    return this.core.fetch('/server_types/{id}', 'get', metadata);
  }

  /**
   * Returns all existing Server objects.
   *
   * @summary List Servers
   */
  list_servers(metadata?: types.ListServersMetadataParam): Promise<FetchResponse<200, types.ListServersResponse200>> {
    return this.core.fetch('/servers', 'get', metadata);
  }

  /**
   * Creates a new Server. Returns preliminary information about the Server as well as an
   * Action that covers progress of creation.
   *
   * @summary Create a Server
   */
  create_server(body: types.CreateServerBodyParam): Promise<FetchResponse<201, types.CreateServerResponse201>> {
    return this.core.fetch('/servers', 'post', body);
  }

  /**
   * Returns all Action objects. You can `sort` the results by using the sort URI parameter,
   * and filter them with the `status` and `id` parameter.
   *
   * @summary List Actions
   */
  list_servers_actions(metadata?: types.ListServersActionsMetadataParam): Promise<FetchResponse<200, types.ListServersActionsResponse200>> {
    return this.core.fetch('/servers/actions', 'get', metadata);
  }

  /**
   * Returns a specific Action object.
   *
   * @summary Get an Action
   */
  get_servers_action(metadata: types.GetServersActionMetadataParam): Promise<FetchResponse<200, types.GetServersActionResponse200>> {
    return this.core.fetch('/servers/actions/{id}', 'get', metadata);
  }

  /**
   * Returns a specific Server object. The Server must exist inside the Project.
   *
   * @summary Get a Server
   */
  get_server(metadata: types.GetServerMetadataParam): Promise<FetchResponse<200, types.GetServerResponse200>> {
    return this.core.fetch('/servers/{id}', 'get', metadata);
  }

  /**
   * Updates a Server. You can update a Server’s name and a Server’s labels.
   *
   * Please note that Server names must be unique per Project and valid hostnames as per RFC
   * 1123 (i.e. may only contain letters, digits, periods, and dashes).
   *
   * @summary Update a Server
   */
  update_server(body: types.UpdateServerBodyParam, metadata: types.UpdateServerMetadataParam): Promise<FetchResponse<200, types.UpdateServerResponse200>>;
  update_server(metadata: types.UpdateServerMetadataParam): Promise<FetchResponse<200, types.UpdateServerResponse200>>;
  update_server(body?: types.UpdateServerBodyParam | types.UpdateServerMetadataParam, metadata?: types.UpdateServerMetadataParam): Promise<FetchResponse<200, types.UpdateServerResponse200>> {
    return this.core.fetch('/servers/{id}', 'put', body, metadata);
  }

  /**
   * Deletes a Server.
   *
   * This immediately removes the Server from your account, and it is no longer
   * accessible. Any resources attached to the server (like Volumes, Primary IPs,
   * Floating IPs, Firewalls, Placement Groups) are detached while the server is deleted.
   *
   * @summary Delete a Server
   */
  delete_server(metadata: types.DeleteServerMetadataParam): Promise<FetchResponse<200, types.DeleteServerResponse200>> {
    return this.core.fetch('/servers/{id}', 'delete', metadata);
  }

  /**
   * Returns all Action objects for a Server. You can `sort` the results by using the sort
   * URI parameter, and filter them with the `status` parameter.
   *
   * @summary List Actions for a Server
   */
  list_server_actions(metadata: types.ListServerActionsMetadataParam): Promise<FetchResponse<200, types.ListServerActionsResponse200>> {
    return this.core.fetch('/servers/{id}/actions', 'get', metadata);
  }

  /**
   * Adds a Server to a Placement Group.
   *
   * Server must be powered off for this command to succeed.
   *
   * #### Call specific error codes
   *
   * | Code                          | Description                                           
   *               |
   * |-------------------------------|----------------------------------------------------------------------|
   * | `server_not_stopped`          | The action requires a stopped server                  
   *               |
   *
   * @summary Add a Server to a Placement Group
   */
  add_server_to_placement_group(body: types.AddServerToPlacementGroupBodyParam, metadata: types.AddServerToPlacementGroupMetadataParam): Promise<FetchResponse<201, types.AddServerToPlacementGroupResponse201>> {
    return this.core.fetch('/servers/{id}/actions/add_to_placement_group', 'post', body, metadata);
  }

  /**
   * Attaches an ISO to a Server. The Server will immediately see it as a new disk. An
   * already attached ISO will automatically be detached before the new ISO is attached.
   *
   * Servers with attached ISOs have a modified boot order: They will try to boot from the
   * ISO first before falling back to hard disk.
   *
   * @summary Attach an ISO to a Server
   */
  attach_server_iso(body: types.AttachServerIsoBodyParam, metadata: types.AttachServerIsoMetadataParam): Promise<FetchResponse<201, types.AttachServerIsoResponse201>> {
    return this.core.fetch('/servers/{id}/actions/attach_iso', 'post', body, metadata);
  }

  /**
   * Attaches a Server to a network. This will complement the fixed public Server interface
   * by adding an additional ethernet interface to the Server which is connected to the
   * specified network.
   *
   * The Server will get an IP auto assigned from a subnet of type `server` in the same
   * `network_zone`.
   *
   * Using the `alias_ips` attribute you can also define one or more additional IPs to the
   * Servers. Please note that you will have to configure these IPs by hand on your Server
   * since only the primary IP will be given out by DHCP.
   *
   * **Call specific error codes**
   *
   * | Code                             | Description                                        
   *                   |
   * |----------------------------------|-----------------------------------------------------------------------|
   * | `server_already_attached`        | The server is already attached to the network      
   *                   |
   * | `ip_not_available`               | The provided Network IP is not available           
   *                   |
   * | `no_subnet_available`            | No Subnet or IP is available for the Server within
   * the network        |
   * | `networks_overlap`               | The network IP range overlaps with one of the
   * server networks         |
   *
   * @summary Attach a Server to a Network
   */
  attach_server_to_network(body: types.AttachServerToNetworkBodyParam, metadata: types.AttachServerToNetworkMetadataParam): Promise<FetchResponse<201, types.AttachServerToNetworkResponse201>> {
    return this.core.fetch('/servers/{id}/actions/attach_to_network', 'post', body, metadata);
  }

  /**
   * Changes the alias IPs of an already attached Network. Note that the existing aliases for
   * the specified Network will be replaced with these provided in the request body. So if
   * you want to add an alias IP, you have to provide the existing ones from the Network plus
   * the new alias IP in the request body.
   *
   * @summary Change alias IPs of a Network
   */
  change_server_alias_ips(body: types.ChangeServerAliasIpsBodyParam, metadata: types.ChangeServerAliasIpsMetadataParam): Promise<FetchResponse<201, types.ChangeServerAliasIpsResponse201>> {
    return this.core.fetch('/servers/{id}/actions/change_alias_ips', 'post', body, metadata);
  }

  /**
   * Changes the hostname that will appear when getting the hostname belonging to the primary
   * IPs (IPv4 and IPv6) of this Server.
   *
   * Floating IPs assigned to the Server are not affected by this.
   *
   * @summary Change reverse DNS entry for this Server
   */
  change_server_dns_ptr(body: types.ChangeServerDnsPtrBodyParam, metadata: types.ChangeServerDnsPtrMetadataParam): Promise<FetchResponse<201, types.ChangeServerDnsPtrResponse201>> {
    return this.core.fetch('/servers/{id}/actions/change_dns_ptr', 'post', body, metadata);
  }

  /**
   * Changes the protection configuration of the Server.
   *
   * @summary Change Server Protection
   */
  change_server_protection(body: types.ChangeServerProtectionBodyParam, metadata: types.ChangeServerProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeServerProtectionResponse201>>;
  change_server_protection(metadata: types.ChangeServerProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeServerProtectionResponse201>>;
  change_server_protection(body?: types.ChangeServerProtectionBodyParam | types.ChangeServerProtectionMetadataParam, metadata?: types.ChangeServerProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeServerProtectionResponse201>> {
    return this.core.fetch('/servers/{id}/actions/change_protection', 'post', body, metadata);
  }

  /**
   * Changes the type (Cores, RAM and disk sizes) of a Server.
   *
   * Server must be powered off for this command to succeed.
   *
   * This copies the content of its disk, and starts it again.
   *
   * You can only migrate to Server types with the same `storage_type` and equal or bigger
   * disks. Shrinking disks is not possible as it might destroy data.
   *
   * If the disk gets upgraded, the Server type can not be downgraded any more. If you plan
   * to downgrade the Server type, set `upgrade_disk` to `false`.
   *
   * #### Call specific error codes
   *
   * | Code                          | Description                                           
   *               |
   * |-------------------------------|----------------------------------------------------------------------|
   * | `invalid_server_type`         | The server type does not fit for the given server or
   * is deprecated   |
   * | `server_not_stopped`          | The action requires a stopped server                  
   *               |
   *
   * @summary Change the Type of a Server
   */
  change_server_type(body: types.ChangeServerTypeBodyParam, metadata: types.ChangeServerTypeMetadataParam): Promise<FetchResponse<201, types.ChangeServerTypeResponse201>> {
    return this.core.fetch('/servers/{id}/actions/change_type', 'post', body, metadata);
  }

  /**
   * Creates an Image (snapshot) from a Server by copying the contents of its disks. This
   * creates a snapshot of the current state of the disk and copies it into an Image. If the
   * Server is currently running you must make sure that its disk content is consistent.
   * Otherwise, the created Image may not be readable.
   *
   * To make sure disk content is consistent, we recommend to shut down the Server prior to
   * creating an Image.
   *
   * You can either create a `backup` Image that is bound to the Server and therefore will be
   * deleted when the Server is deleted, or you can create a `snapshot` Image which is
   * completely independent of the Server it was created from and will survive Server
   * deletion. Backup Images are only available when the backup option is enabled for the
   * Server. Snapshot Images are billed on a per GB basis.
   *
   * @summary Create Image from a Server
   */
  create_server_image(body: types.CreateServerImageBodyParam, metadata: types.CreateServerImageMetadataParam): Promise<FetchResponse<201, types.CreateServerImageResponse201>>;
  create_server_image(metadata: types.CreateServerImageMetadataParam): Promise<FetchResponse<201, types.CreateServerImageResponse201>>;
  create_server_image(body?: types.CreateServerImageBodyParam | types.CreateServerImageMetadataParam, metadata?: types.CreateServerImageMetadataParam): Promise<FetchResponse<201, types.CreateServerImageResponse201>> {
    return this.core.fetch('/servers/{id}/actions/create_image', 'post', body, metadata);
  }

  /**
   * Detaches a Server from a network. The interface for this network will vanish.
   *
   * @summary Detach a Server from a Network
   */
  detach_server_from_network(body: types.DetachServerFromNetworkBodyParam, metadata: types.DetachServerFromNetworkMetadataParam): Promise<FetchResponse<201, types.DetachServerFromNetworkResponse201>> {
    return this.core.fetch('/servers/{id}/actions/detach_from_network', 'post', body, metadata);
  }

  /**
   * Detaches an ISO from a Server. In case no ISO Image is attached to the Server, the
   * status of the returned Action is immediately set to `success`.
   *
   * @summary Detach an ISO from a Server
   */
  detach_server_iso(metadata: types.DetachServerIsoMetadataParam): Promise<FetchResponse<201, types.DetachServerIsoResponse201>> {
    return this.core.fetch('/servers/{id}/actions/detach_iso', 'post', metadata);
  }

  /**
   * Disables the automatic backup option and deletes all existing Backups for a Server. No
   * more additional charges for backups will be made.
   *
   * Caution: This immediately removes all existing backups for the Server!
   *
   * @summary Disable Backups for a Server
   */
  disable_server_backup(metadata: types.DisableServerBackupMetadataParam): Promise<FetchResponse<201, types.DisableServerBackupResponse201>> {
    return this.core.fetch('/servers/{id}/actions/disable_backup', 'post', metadata);
  }

  /**
   * Disables the Hetzner Rescue System for a Server. This makes a Server start from its
   * disks on next reboot.
   *
   * Rescue Mode is automatically disabled when you first boot into it or if you do not use
   * it for 60 minutes.
   *
   * Disabling rescue mode will not reboot your Server — you will have to do this yourself.
   *
   * @summary Disable Rescue Mode for a Server
   */
  disable_server_rescue(metadata: types.DisableServerRescueMetadataParam): Promise<FetchResponse<201, types.DisableServerRescueResponse201>> {
    return this.core.fetch('/servers/{id}/actions/disable_rescue', 'post', metadata);
  }

  /**
   * Enables and configures the automatic daily backup option for the Server. Enabling
   * automatic backups will increase the price of the Server by 20%. In return, you will get
   * seven slots where Images of type backup can be stored.
   *
   * Backups are automatically created daily.
   *
   * @summary Enable and Configure Backups for a Server
   */
  enable_server_backup(metadata: types.EnableServerBackupMetadataParam): Promise<FetchResponse<201, types.EnableServerBackupResponse201>> {
    return this.core.fetch('/servers/{id}/actions/enable_backup', 'post', metadata);
  }

  /**
   * Enable the Hetzner Rescue System for this Server. The next time a Server with enabled
   * rescue mode boots it will start a special minimal Linux distribution designed for repair
   * and reinstall.
   *
   * In case a Server cannot boot on its own you can use this to access a Server’s disks.
   *
   * Rescue Mode is automatically disabled when you first boot into it or if you do not use
   * it for 60 minutes.
   *
   * Enabling rescue mode will not
   * [reboot](https://docs.hetzner.cloud/#server-actions-soft-reboot-a-server) your Server —
   * you will have to do this yourself.
   *
   * @summary Enable Rescue Mode for a Server
   */
  enable_server_rescue(body: types.EnableServerRescueBodyParam, metadata: types.EnableServerRescueMetadataParam): Promise<FetchResponse<201, types.EnableServerRescueResponse201>>;
  enable_server_rescue(metadata: types.EnableServerRescueMetadataParam): Promise<FetchResponse<201, types.EnableServerRescueResponse201>>;
  enable_server_rescue(body?: types.EnableServerRescueBodyParam | types.EnableServerRescueMetadataParam, metadata?: types.EnableServerRescueMetadataParam): Promise<FetchResponse<201, types.EnableServerRescueResponse201>> {
    return this.core.fetch('/servers/{id}/actions/enable_rescue', 'post', body, metadata);
  }

  /**
   * Cuts power to the Server. This forcefully stops it without giving the Server operating
   * system time to gracefully stop. May lead to data loss, equivalent to pulling the power
   * cord. Power off should only be used when shutdown does not work.
   *
   * @summary Power off a Server
   */
  poweroff_server(metadata: types.PoweroffServerMetadataParam): Promise<FetchResponse<201, types.PoweroffServerResponse201>> {
    return this.core.fetch('/servers/{id}/actions/poweroff', 'post', metadata);
  }

  /**
   * Starts a Server by turning its power on.
   *
   * @summary Power on a Server
   */
  poweron_server(metadata: types.PoweronServerMetadataParam): Promise<FetchResponse<201, types.PoweronServerResponse201>> {
    return this.core.fetch('/servers/{id}/actions/poweron', 'post', metadata);
  }

  /**
   * Reboots a Server gracefully by sending an ACPI request. The Server operating system must
   * support ACPI and react to the request, otherwise the Server will not reboot.
   *
   * @summary Soft-reboot a Server
   */
  reboot_server(metadata: types.RebootServerMetadataParam): Promise<FetchResponse<201, types.RebootServerResponse201>> {
    return this.core.fetch('/servers/{id}/actions/reboot', 'post', metadata);
  }

  /**
   * Rebuilds a Server overwriting its disk with the content of an Image, thereby
   * **destroying all data** on the target Server
   *
   * The Image can either be one you have created earlier (`backup` or `snapshot` Image) or
   * it can be a completely fresh `system` Image provided by us. You can get a list of all
   * available Images with `GET /images`.
   *
   * Your Server will automatically be powered off before the rebuild command executes.
   *
   * @summary Rebuild a Server from an Image
   */
  rebuild_server(body: types.RebuildServerBodyParam, metadata: types.RebuildServerMetadataParam): Promise<FetchResponse<201, types.RebuildServerResponse201>> {
    return this.core.fetch('/servers/{id}/actions/rebuild', 'post', body, metadata);
  }

  /**
   * Removes a Server from a Placement Group.
   *
   * @summary Remove from Placement Group
   */
  remove_server_from_placement_group(metadata: types.RemoveServerFromPlacementGroupMetadataParam): Promise<FetchResponse<201, types.RemoveServerFromPlacementGroupResponse201>> {
    return this.core.fetch('/servers/{id}/actions/remove_from_placement_group', 'post', metadata);
  }

  /**
   * Requests credentials for remote access via VNC over websocket to keyboard, monitor, and
   * mouse for a Server. The provided URL is valid for 1 minute, after this period a new url
   * needs to be created to connect to the Server. How long the connection is open after the
   * initial connect is not subject to this timeout.
   *
   * @summary Request Console for a Server
   */
  request_server_console(metadata: types.RequestServerConsoleMetadataParam): Promise<FetchResponse<201, types.RequestServerConsoleResponse201>> {
    return this.core.fetch('/servers/{id}/actions/request_console', 'post', metadata);
  }

  /**
   * Cuts power to a Server and starts it again. This forcefully stops it without giving the
   * Server operating system time to gracefully stop. This may lead to data loss, it’s
   * equivalent to pulling the power cord and plugging it in again. Reset should only be used
   * when reboot does not work.
   *
   * @summary Reset a Server
   */
  reset_server(metadata: types.ResetServerMetadataParam): Promise<FetchResponse<201, types.ResetServerResponse201>> {
    return this.core.fetch('/servers/{id}/actions/reset', 'post', metadata);
  }

  /**
   * Resets the root password. Only works for Linux systems that are running the qemu guest
   * agent. Server must be powered on (status `running`) in order for this operation to
   * succeed.
   *
   * This will generate a new password for this Server and return it.
   *
   * If this does not succeed you can use the rescue system to netboot the Server and
   * manually change your Server password by hand.
   *
   * @summary Reset root Password of a Server
   */
  reset_server_password(metadata: types.ResetServerPasswordMetadataParam): Promise<FetchResponse<201, types.ResetServerPasswordResponse201>> {
    return this.core.fetch('/servers/{id}/actions/reset_password', 'post', metadata);
  }

  /**
   * Shuts down a Server gracefully by sending an ACPI shutdown request. The Server operating
   * system must support ACPI
   * and react to the request, otherwise the Server will not shut down. Please note that the
   * `action` status in this case
   * only reflects whether the action was sent to the server. It does not mean that the
   * server actually shut down
   * successfully. If you need to ensure that the server is off, use the `poweroff` action.
   *
   * @summary Shutdown a Server
   */
  shutdown_server(metadata: types.ShutdownServerMetadataParam): Promise<FetchResponse<201, types.ShutdownServerResponse201>> {
    return this.core.fetch('/servers/{id}/actions/shutdown', 'post', metadata);
  }

  /**
   * Returns a specific Action object for a Server.
   *
   * @summary Get an Action for a Server
   */
  get_server_action(metadata: types.GetServerActionMetadataParam): Promise<FetchResponse<200, types.GetServerActionResponse200>> {
    return this.core.fetch('/servers/{id}/actions/{action_id}', 'get', metadata);
  }

  /**
   * Get Metrics for specified Server.
   *
   * You must specify the type of metric to get: cpu, disk or network. You can also specify
   * more than one type by comma separation, e.g. cpu,disk.
   *
   * Depending on the type you will get different time series data
   *
   * | Type    | Timeseries              | Unit      | Description                           
   *               |
   * |---------|-------------------------|-----------|------------------------------------------------------|
   * | cpu     | cpu                     | percent   | Percent CPU usage                     
   *               |
   * | disk    | disk.0.iops.read        | iop/s     | Number of read IO operations per
   * second              |
   * |         | disk.0.iops.write       | iop/s     | Number of write IO operations per
   * second             |
   * |         | disk.0.bandwidth.read   | bytes/s   | Bytes read per second                 
   *               |
   * |         | disk.0.bandwidth.write  | bytes/s   | Bytes written per second              
   *               |
   * | network | network.0.pps.in        | packets/s | Public Network interface packets per
   * second received |
   * |         | network.0.pps.out       | packets/s | Public Network interface packets per
   * second sent     |
   * |         | network.0.bandwidth.in  | bytes/s   | Public Network interface bytes/s
   * received            |
   * |         | network.0.bandwidth.out | bytes/s   | Public Network interface bytes/s sent 
   *               |
   *
   * Metrics are available for the last 30 days only.
   *
   * If you do not provide the step argument we will automatically adjust it so that a
   * maximum of 200 samples are returned.
   *
   * We limit the number of samples returned to a maximum of 500 and will adjust the step
   * parameter accordingly.
   *
   * @summary Get Metrics for a Server
   */
  get_server_metrics(metadata: types.GetServerMetricsMetadataParam): Promise<FetchResponse<200, types.GetServerMetricsResponse200>> {
    return this.core.fetch('/servers/{id}/metrics', 'get', metadata);
  }

  /**
   * Returns all SSH key objects.
   *
   * @summary List SSH keys
   */
  list_ssh_keys(metadata?: types.ListSshKeysMetadataParam): Promise<FetchResponse<200, types.ListSshKeysResponse200>> {
    return this.core.fetch('/ssh_keys', 'get', metadata);
  }

  /**
   * Creates a new SSH key with the given `name` and `public_key`. Once an SSH key is
   * created, it can be used in other calls such as creating Servers.
   *
   * @summary Create an SSH key
   */
  create_ssh_key(body: types.CreateSshKeyBodyParam): Promise<FetchResponse<201, types.CreateSshKeyResponse201>> {
    return this.core.fetch('/ssh_keys', 'post', body);
  }

  /**
   * Returns a specific SSH key object.
   *
   * @summary Get a SSH key
   */
  get_ssh_key(metadata: types.GetSshKeyMetadataParam): Promise<FetchResponse<200, types.GetSshKeyResponse200>> {
    return this.core.fetch('/ssh_keys/{id}', 'get', metadata);
  }

  /**
   * Updates an SSH key. You can update an SSH key name and an SSH key labels.
   *
   * @summary Update an SSH key
   */
  update_ssh_key(body: types.UpdateSshKeyBodyParam, metadata: types.UpdateSshKeyMetadataParam): Promise<FetchResponse<200, types.UpdateSshKeyResponse200>>;
  update_ssh_key(metadata: types.UpdateSshKeyMetadataParam): Promise<FetchResponse<200, types.UpdateSshKeyResponse200>>;
  update_ssh_key(body?: types.UpdateSshKeyBodyParam | types.UpdateSshKeyMetadataParam, metadata?: types.UpdateSshKeyMetadataParam): Promise<FetchResponse<200, types.UpdateSshKeyResponse200>> {
    return this.core.fetch('/ssh_keys/{id}', 'put', body, metadata);
  }

  /**
   * Deletes an SSH key. It cannot be used anymore.
   *
   * @summary Delete an SSH key
   */
  delete_ssh_key(metadata: types.DeleteSshKeyMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/ssh_keys/{id}', 'delete', metadata);
  }

  /**
   * Gets all existing Volumes that you have available.
   *
   * @summary List Volumes
   */
  list_volumes(metadata?: types.ListVolumesMetadataParam): Promise<FetchResponse<200, types.ListVolumesResponse200>> {
    return this.core.fetch('/volumes', 'get', metadata);
  }

  /**
   * Creates a new Volume attached to a Server. If you want to create a Volume that is not
   * attached to a Server, you need to provide the `location` key instead of `server`. This
   * can be either the ID or the name of the Location this Volume will be created in. Note
   * that a Volume can be attached to a Server only in the same Location as the Volume
   * itself.
   *
   * Specifying the Server during Volume creation will automatically attach the Volume to
   * that Server after it has been initialized. In that case, the `next_actions` key in the
   * response is an array which contains a single `attach_volume` action.
   *
   * The minimum Volume size is 10GB and the maximum size is 10TB (10240GB).
   *
   * A volume’s name can consist of alphanumeric characters, dashes, underscores, and dots,
   * but has to start and end with an alphanumeric character. The total length is limited to
   * 64 characters. Volume names must be unique per Project.
   *
   * #### Call specific error codes
   *
   * | Code                                | Description                                     
   *    |
   * |-------------------------------------|-----------------------------------------------------|
   * | `no_space_left_in_location`         | There is no volume space left in the given
   * location |
   *
   * @summary Create a Volume
   */
  create_volume(body: types.CreateVolumeBodyParam): Promise<FetchResponse<201, types.CreateVolumeResponse201>> {
    return this.core.fetch('/volumes', 'post', body);
  }

  /**
   * Returns all Action objects. You can `sort` the results by using the sort URI parameter,
   * and filter them with the `status` and `id` parameter.
   *
   * @summary List Actions
   */
  list_volumes_actions(metadata?: types.ListVolumesActionsMetadataParam): Promise<FetchResponse<200, types.ListVolumesActionsResponse200>> {
    return this.core.fetch('/volumes/actions', 'get', metadata);
  }

  /**
   * Returns a specific Action object.
   *
   * @summary Get an Action
   */
  get_volumes_action(metadata: types.GetVolumesActionMetadataParam): Promise<FetchResponse<200, types.GetVolumesActionResponse200>> {
    return this.core.fetch('/volumes/actions/{id}', 'get', metadata);
  }

  /**
   * Gets a specific Volume object.
   *
   * @summary Get a Volume
   */
  get_volume(metadata: types.GetVolumeMetadataParam): Promise<FetchResponse<200, types.GetVolumeResponse200>> {
    return this.core.fetch('/volumes/{id}', 'get', metadata);
  }

  /**
   * Updates the Volume properties.
   *
   * @summary Update a Volume
   */
  update_volume(body: types.UpdateVolumeBodyParam, metadata: types.UpdateVolumeMetadataParam): Promise<FetchResponse<200, types.UpdateVolumeResponse200>>;
  update_volume(metadata: types.UpdateVolumeMetadataParam): Promise<FetchResponse<200, types.UpdateVolumeResponse200>>;
  update_volume(body?: types.UpdateVolumeBodyParam | types.UpdateVolumeMetadataParam, metadata?: types.UpdateVolumeMetadataParam): Promise<FetchResponse<200, types.UpdateVolumeResponse200>> {
    return this.core.fetch('/volumes/{id}', 'put', body, metadata);
  }

  /**
   * Deletes a volume. All Volume data is irreversibly destroyed. The Volume must not be
   * attached to a Server and it must not have delete protection enabled.
   *
   * @summary Delete a Volume
   */
  delete_volume(metadata: types.DeleteVolumeMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/volumes/{id}', 'delete', metadata);
  }

  /**
   * Returns all Action objects for a Volume. You can `sort` the results by using the sort
   * URI parameter, and filter them with the `status` parameter.
   *
   * @summary List Actions for a Volume
   */
  list_volume_actions(metadata: types.ListVolumeActionsMetadataParam): Promise<FetchResponse<200, types.ListVolumeActionsResponse200>> {
    return this.core.fetch('/volumes/{id}/actions', 'get', metadata);
  }

  /**
   * Attaches a Volume to a Server. Works only if the Server is in the same Location as the
   * Volume.
   *
   * @summary Attach Volume to a Server
   */
  attach_volume(body: types.AttachVolumeBodyParam, metadata: types.AttachVolumeMetadataParam): Promise<FetchResponse<201, types.AttachVolumeResponse201>> {
    return this.core.fetch('/volumes/{id}/actions/attach', 'post', body, metadata);
  }

  /**
   * Changes the protection configuration of a Volume.
   *
   * @summary Change Volume Protection
   */
  change_volume_protection(body: types.ChangeVolumeProtectionBodyParam, metadata: types.ChangeVolumeProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeVolumeProtectionResponse201>>;
  change_volume_protection(metadata: types.ChangeVolumeProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeVolumeProtectionResponse201>>;
  change_volume_protection(body?: types.ChangeVolumeProtectionBodyParam | types.ChangeVolumeProtectionMetadataParam, metadata?: types.ChangeVolumeProtectionMetadataParam): Promise<FetchResponse<201, types.ChangeVolumeProtectionResponse201>> {
    return this.core.fetch('/volumes/{id}/actions/change_protection', 'post', body, metadata);
  }

  /**
   * Detaches a Volume from the Server it’s attached to. You may attach it to a Server again
   * at a later time.
   *
   * @summary Detach Volume
   */
  detach_volume(metadata: types.DetachVolumeMetadataParam): Promise<FetchResponse<201, types.DetachVolumeResponse201>> {
    return this.core.fetch('/volumes/{id}/actions/detach', 'post', metadata);
  }

  /**
   * Changes the size of a Volume. Note that downsizing a Volume is not possible.
   *
   * @summary Resize Volume
   */
  resize_volume(body: types.ResizeVolumeBodyParam, metadata: types.ResizeVolumeMetadataParam): Promise<FetchResponse<201, types.ResizeVolumeResponse201>> {
    return this.core.fetch('/volumes/{id}/actions/resize', 'post', body, metadata);
  }

  /**
   * Returns a specific Action for a Volume.
   *
   * @summary Get an Action for a Volume
   */
  get_volume_action(metadata: types.GetVolumeActionMetadataParam): Promise<FetchResponse<200, types.GetVolumeActionResponse200>> {
    return this.core.fetch('/volumes/{id}/actions/{action_id}', 'get', metadata);
  }
}

const createSDK = (() => { return new SDK(); })()
;

export default createSDK;

export type { AddLoadBalancerServiceBodyParam, AddLoadBalancerServiceMetadataParam, AddLoadBalancerServiceResponse201, AddLoadBalancerTargetBodyParam, AddLoadBalancerTargetMetadataParam, AddLoadBalancerTargetResponse201, AddNetworkRouteBodyParam, AddNetworkRouteMetadataParam, AddNetworkRouteResponse201, AddNetworkSubnetBodyParam, AddNetworkSubnetMetadataParam, AddNetworkSubnetResponse201, AddServerToPlacementGroupBodyParam, AddServerToPlacementGroupMetadataParam, AddServerToPlacementGroupResponse201, ApplyFirewallToResourcesBodyParam, ApplyFirewallToResourcesMetadataParam, ApplyFirewallToResourcesResponse201, AssignFloatingIpBodyParam, AssignFloatingIpMetadataParam, AssignFloatingIpResponse201, AssignPrimaryIpBodyParam, AssignPrimaryIpMetadataParam, AssignPrimaryIpResponse201, AttachLoadBalancerToNetworkBodyParam, AttachLoadBalancerToNetworkMetadataParam, AttachLoadBalancerToNetworkResponse201, AttachServerIsoBodyParam, AttachServerIsoMetadataParam, AttachServerIsoResponse201, AttachServerToNetworkBodyParam, AttachServerToNetworkMetadataParam, AttachServerToNetworkResponse201, AttachVolumeBodyParam, AttachVolumeMetadataParam, AttachVolumeResponse201, ChangeFloatingIpDnsPtrBodyParam, ChangeFloatingIpDnsPtrMetadataParam, ChangeFloatingIpDnsPtrResponse201, ChangeFloatingIpProtectionBodyParam, ChangeFloatingIpProtectionMetadataParam, ChangeFloatingIpProtectionResponse201, ChangeImageProtectionBodyParam, ChangeImageProtectionMetadataParam, ChangeImageProtectionResponse201, ChangeLoadBalancerAlgorithmBodyParam, ChangeLoadBalancerAlgorithmMetadataParam, ChangeLoadBalancerAlgorithmResponse201, ChangeLoadBalancerDnsPtrBodyParam, ChangeLoadBalancerDnsPtrMetadataParam, ChangeLoadBalancerDnsPtrResponse201, ChangeLoadBalancerProtectionBodyParam, ChangeLoadBalancerProtectionMetadataParam, ChangeLoadBalancerProtectionResponse201, ChangeLoadBalancerTypeBodyParam, ChangeLoadBalancerTypeMetadataParam, ChangeLoadBalancerTypeResponse201, ChangeNetworkIpRangeBodyParam, ChangeNetworkIpRangeMetadataParam, ChangeNetworkIpRangeResponse201, ChangeNetworkProtectionBodyParam, ChangeNetworkProtectionMetadataParam, ChangeNetworkProtectionResponse201, ChangePrimaryIpDnsPtrBodyParam, ChangePrimaryIpDnsPtrMetadataParam, ChangePrimaryIpDnsPtrResponse201, ChangePrimaryIpProtectionBodyParam, ChangePrimaryIpProtectionMetadataParam, ChangePrimaryIpProtectionResponse201, ChangeServerAliasIpsBodyParam, ChangeServerAliasIpsMetadataParam, ChangeServerAliasIpsResponse201, ChangeServerDnsPtrBodyParam, ChangeServerDnsPtrMetadataParam, ChangeServerDnsPtrResponse201, ChangeServerProtectionBodyParam, ChangeServerProtectionMetadataParam, ChangeServerProtectionResponse201, ChangeServerTypeBodyParam, ChangeServerTypeMetadataParam, ChangeServerTypeResponse201, ChangeVolumeProtectionBodyParam, ChangeVolumeProtectionMetadataParam, ChangeVolumeProtectionResponse201, CreateCertificateBodyParam, CreateCertificateResponse201, CreateFirewallBodyParam, CreateFirewallResponse201, CreateFloatingIpBodyParam, CreateFloatingIpResponse201, CreateLoadBalancerBodyParam, CreateLoadBalancerResponse201, CreateNetworkBodyParam, CreateNetworkResponse201, CreatePlacementGroupBodyParam, CreatePlacementGroupResponse201, CreatePrimaryIpBodyParam, CreatePrimaryIpResponse201, CreateServerBodyParam, CreateServerImageBodyParam, CreateServerImageMetadataParam, CreateServerImageResponse201, CreateServerResponse201, CreateSshKeyBodyParam, CreateSshKeyResponse201, CreateVolumeBodyParam, CreateVolumeResponse201, DeleteCertificateMetadataParam, DeleteFirewallMetadataParam, DeleteFloatingIpMetadataParam, DeleteImageMetadataParam, DeleteLoadBalancerMetadataParam, DeleteLoadBalancerServiceBodyParam, DeleteLoadBalancerServiceMetadataParam, DeleteLoadBalancerServiceResponse201, DeleteNetworkMetadataParam, DeleteNetworkRouteBodyParam, DeleteNetworkRouteMetadataParam, DeleteNetworkRouteResponse201, DeleteNetworkSubnetBodyParam, DeleteNetworkSubnetMetadataParam, DeleteNetworkSubnetResponse201, DeletePlacementGroupMetadataParam, DeletePrimaryIpMetadataParam, DeleteServerMetadataParam, DeleteServerResponse200, DeleteSshKeyMetadataParam, DeleteVolumeMetadataParam, DetachLoadBalancerFromNetworkBodyParam, DetachLoadBalancerFromNetworkMetadataParam, DetachLoadBalancerFromNetworkResponse201, DetachServerFromNetworkBodyParam, DetachServerFromNetworkMetadataParam, DetachServerFromNetworkResponse201, DetachServerIsoMetadataParam, DetachServerIsoResponse201, DetachVolumeMetadataParam, DetachVolumeResponse201, DisableLoadBalancerPublicInterfaceMetadataParam, DisableLoadBalancerPublicInterfaceResponse201, DisableServerBackupMetadataParam, DisableServerBackupResponse201, DisableServerRescueMetadataParam, DisableServerRescueResponse201, EnableLoadBalancerPublicInterfaceMetadataParam, EnableLoadBalancerPublicInterfaceResponse201, EnableServerBackupMetadataParam, EnableServerBackupResponse201, EnableServerRescueBodyParam, EnableServerRescueMetadataParam, EnableServerRescueResponse201, GetActionMetadataParam, GetActionResponse200, GetActionsMetadataParam, GetActionsResponse200, GetCertificateActionMetadataParam, GetCertificateActionResponse200, GetCertificateMetadataParam, GetCertificateResponse200, GetCertificatesActionMetadataParam, GetCertificatesActionResponse200, GetDatacenterMetadataParam, GetDatacenterResponse200, GetFirewallActionMetadataParam, GetFirewallActionResponse200, GetFirewallMetadataParam, GetFirewallResponse200, GetFirewallsActionMetadataParam, GetFirewallsActionResponse200, GetFloatingIpActionMetadataParam, GetFloatingIpActionResponse200, GetFloatingIpMetadataParam, GetFloatingIpResponse200, GetFloatingIpsActionMetadataParam, GetFloatingIpsActionResponse200, GetImageActionMetadataParam, GetImageActionResponse200, GetImageMetadataParam, GetImageResponse200, GetImagesActionMetadataParam, GetImagesActionResponse200, GetIsoMetadataParam, GetIsoResponse200, GetLoadBalancerActionMetadataParam, GetLoadBalancerActionResponse200, GetLoadBalancerMetadataParam, GetLoadBalancerMetricsMetadataParam, GetLoadBalancerMetricsResponse200, GetLoadBalancerResponse200, GetLoadBalancerTypeMetadataParam, GetLoadBalancerTypeResponse200, GetLoadBalancersActionMetadataParam, GetLoadBalancersActionResponse200, GetLocationMetadataParam, GetLocationResponse200, GetNetworkActionMetadataParam, GetNetworkActionResponse200, GetNetworkMetadataParam, GetNetworkResponse200, GetNetworksActionMetadataParam, GetNetworksActionResponse200, GetPlacementGroupMetadataParam, GetPlacementGroupResponse200, GetPricingResponse200, GetPrimaryIpMetadataParam, GetPrimaryIpResponse200, GetPrimaryIpsActionMetadataParam, GetPrimaryIpsActionResponse200, GetServerActionMetadataParam, GetServerActionResponse200, GetServerMetadataParam, GetServerMetricsMetadataParam, GetServerMetricsResponse200, GetServerResponse200, GetServerTypeMetadataParam, GetServerTypeResponse200, GetServersActionMetadataParam, GetServersActionResponse200, GetSshKeyMetadataParam, GetSshKeyResponse200, GetVolumeActionMetadataParam, GetVolumeActionResponse200, GetVolumeMetadataParam, GetVolumeResponse200, GetVolumesActionMetadataParam, GetVolumesActionResponse200, ListCertificateActionsMetadataParam, ListCertificateActionsResponse200, ListCertificatesActionsMetadataParam, ListCertificatesActionsResponse200, ListCertificatesMetadataParam, ListCertificatesResponse200, ListDatacentersMetadataParam, ListDatacentersResponse200, ListFirewallActionsMetadataParam, ListFirewallActionsResponse200, ListFirewallsActionsMetadataParam, ListFirewallsActionsResponse200, ListFirewallsMetadataParam, ListFirewallsResponse200, ListFloatingIpActionsMetadataParam, ListFloatingIpActionsResponse200, ListFloatingIpsActionsMetadataParam, ListFloatingIpsActionsResponse200, ListFloatingIpsMetadataParam, ListFloatingIpsResponse200, ListImageActionsMetadataParam, ListImageActionsResponse200, ListImagesActionsMetadataParam, ListImagesActionsResponse200, ListImagesMetadataParam, ListImagesResponse200, ListIsosMetadataParam, ListIsosResponse200, ListLoadBalancerActionsMetadataParam, ListLoadBalancerActionsResponse200, ListLoadBalancerTypesMetadataParam, ListLoadBalancerTypesResponse200, ListLoadBalancersActionsMetadataParam, ListLoadBalancersActionsResponse200, ListLoadBalancersMetadataParam, ListLoadBalancersResponse200, ListLocationsMetadataParam, ListLocationsResponse200, ListNetworkActionsMetadataParam, ListNetworkActionsResponse200, ListNetworksActionsMetadataParam, ListNetworksActionsResponse200, ListNetworksMetadataParam, ListNetworksResponse200, ListPlacementGroupsMetadataParam, ListPlacementGroupsResponse200, ListPrimaryIpsActionsMetadataParam, ListPrimaryIpsActionsResponse200, ListPrimaryIpsMetadataParam, ListPrimaryIpsResponse200, ListServerActionsMetadataParam, ListServerActionsResponse200, ListServerTypesMetadataParam, ListServerTypesResponse200, ListServersActionsMetadataParam, ListServersActionsResponse200, ListServersMetadataParam, ListServersResponse200, ListSshKeysMetadataParam, ListSshKeysResponse200, ListVolumeActionsMetadataParam, ListVolumeActionsResponse200, ListVolumesActionsMetadataParam, ListVolumesActionsResponse200, ListVolumesMetadataParam, ListVolumesResponse200, PoweroffServerMetadataParam, PoweroffServerResponse201, PoweronServerMetadataParam, PoweronServerResponse201, RebootServerMetadataParam, RebootServerResponse201, RebuildServerBodyParam, RebuildServerMetadataParam, RebuildServerResponse201, RemoveFirewallFromResourcesBodyParam, RemoveFirewallFromResourcesMetadataParam, RemoveFirewallFromResourcesResponse201, RemoveLoadBalancerTargetBodyParam, RemoveLoadBalancerTargetMetadataParam, RemoveLoadBalancerTargetResponse201, RemoveServerFromPlacementGroupMetadataParam, RemoveServerFromPlacementGroupResponse201, RequestServerConsoleMetadataParam, RequestServerConsoleResponse201, ResetServerMetadataParam, ResetServerPasswordMetadataParam, ResetServerPasswordResponse201, ResetServerResponse201, ResizeVolumeBodyParam, ResizeVolumeMetadataParam, ResizeVolumeResponse201, RetryCertificateMetadataParam, RetryCertificateResponse201, SetFirewallRulesBodyParam, SetFirewallRulesMetadataParam, SetFirewallRulesResponse201, ShutdownServerMetadataParam, ShutdownServerResponse201, UnassignFloatingIpMetadataParam, UnassignFloatingIpResponse201, UnassignPrimaryIpMetadataParam, UnassignPrimaryIpResponse201, UpdateCertificateBodyParam, UpdateCertificateMetadataParam, UpdateCertificateResponse200, UpdateFirewallBodyParam, UpdateFirewallMetadataParam, UpdateFirewallResponse200, UpdateFloatingIpBodyParam, UpdateFloatingIpMetadataParam, UpdateFloatingIpResponse200, UpdateImageBodyParam, UpdateImageMetadataParam, UpdateImageResponse200, UpdateLoadBalancerBodyParam, UpdateLoadBalancerMetadataParam, UpdateLoadBalancerResponse200, UpdateLoadBalancerServiceBodyParam, UpdateLoadBalancerServiceMetadataParam, UpdateLoadBalancerServiceResponse201, UpdateNetworkBodyParam, UpdateNetworkMetadataParam, UpdateNetworkResponse200, UpdatePlacementGroupBodyParam, UpdatePlacementGroupMetadataParam, UpdatePlacementGroupResponse200, UpdatePrimaryIpBodyParam, UpdatePrimaryIpMetadataParam, UpdatePrimaryIpResponse200, UpdateServerBodyParam, UpdateServerMetadataParam, UpdateServerResponse200, UpdateSshKeyBodyParam, UpdateSshKeyMetadataParam, UpdateSshKeyResponse200, UpdateVolumeBodyParam, UpdateVolumeMetadataParam, UpdateVolumeResponse200 } from './types';
