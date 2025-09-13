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
    this.core = new APICore(this.spec, 'artifacthub/1.21.0 (api/6.1.3)');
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
   * Register a new user
   *
   * @summary Register a new user
   * @throws FetchError<400, types.RegisterUserResponse400> The request sent was not valid
   * @throws FetchError<500, types.RegisterUserResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  registerUser(body: types.RegisterUserBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/users', 'post', body);
  }

  /**
   * Verify user's email address
   *
   * @summary Verify user's email address
   * @throws FetchError<400, types.VerifyEmailResponse400> The request sent was not valid
   * @throws FetchError<401, types.VerifyEmailResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.VerifyEmailResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  verifyEmail(body: types.VerifyEmailBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/users/verify-email', 'post', body);
  }

  /**
   * Get user's profile
   *
   * @summary Get user's profile
   * @throws FetchError<401, types.GetUserProfileResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.GetUserProfileResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getUserProfile(): Promise<FetchResponse<200, types.GetUserProfileResponse200>> {
    return this.core.fetch('/users/profile', 'get');
  }

  /**
   * Update user's profile
   *
   * @summary Update user's profile
   * @throws FetchError<400, types.UpdateUserProfileResponse400> The request sent was not valid
   * @throws FetchError<401, types.UpdateUserProfileResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.UpdateUserProfileResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  updateUserProfile(body: types.UpdateUserProfileBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/users/profile', 'put', body);
  }

  /**
   * Update user's password
   *
   * @summary Update user's password
   * @throws FetchError<400, types.UpdateUserPasswordResponse400> The request sent was not valid
   * @throws FetchError<401, types.UpdateUserPasswordResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.UpdateUserPasswordResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  updateUserPassword(body: types.UpdateUserPasswordBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/users/password', 'put', body);
  }

  /**
   * Register a code to reset the password
   *
   * @summary Register a code to reset the password
   * @throws FetchError<400, types.ResetPasswordCodeResponse400> The request sent was not valid
   * @throws FetchError<500, types.ResetPasswordCodeResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  resetPasswordCode(body: types.ResetPasswordCodeBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/users/password-reset-code', 'post', body);
  }

  /**
   * Verify a reset password code
   *
   * @summary Verify a reset password code
   * @throws FetchError<400, types.VerifyPasswordCodeResponse400> The request sent was not valid
   * @throws FetchError<500, types.VerifyPasswordCodeResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  verifyPasswordCode(body: types.VerifyPasswordCodeBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/users/verify-password-reset-code', 'post', body);
  }

  /**
   * Reset the user's password
   *
   * @summary Reset the user's password
   * @throws FetchError<400, types.ResetPasswordResponse400> The request sent was not valid
   * @throws FetchError<500, types.ResetPasswordResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  resetPassword(body: types.ResetPasswordBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/users/reset-password', 'put', body);
  }

  /**
   * Register new organization
   *
   * @summary Register new organization
   * @throws FetchError<400, types.AddOrganizationResponse400> The request sent was not valid
   * @throws FetchError<401, types.AddOrganizationResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.AddOrganizationResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  addOrganization(body: types.AddOrganizationBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/orgs', 'post', body);
  }

  /**
   * Get organizations the user belongs to
   *
   * @summary Get organizations the user belongs to
   * @throws FetchError<401, types.GetUserOrganizationsResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.GetUserOrganizationsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getUserOrganizations(metadata?: types.GetUserOrganizationsMetadataParam): Promise<FetchResponse<200, types.GetUserOrganizationsResponse200>> {
    return this.core.fetch('/orgs/user', 'get', metadata);
  }

  /**
   * Get organization profile
   *
   * @summary Get organization profile
   * @throws FetchError<500, types.GetOrganizationProfileResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOrganizationProfile(metadata: types.GetOrganizationProfileMetadataParam): Promise<FetchResponse<200, types.GetOrganizationProfileResponse200>> {
    return this.core.fetch('/orgs/{orgName}', 'get', metadata);
  }

  /**
   * Updates organization profile
   *
   * @summary Updates organization profile
   * @throws FetchError<400, types.UpdateOrganizationProfileResponse400> The request sent was not valid
   * @throws FetchError<401, types.UpdateOrganizationProfileResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.UpdateOrganizationProfileResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.UpdateOrganizationProfileResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  updateOrganizationProfile(body: types.UpdateOrganizationProfileBodyParam, metadata: types.UpdateOrganizationProfileMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/orgs/{orgName}', 'put', body, metadata);
  }

  /**
   * Delete organization
   *
   * @summary Delete organization
   * @throws FetchError<401, types.DeleteOrganizationResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.DeleteOrganizationResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.DeleteOrganizationResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  deleteOrganization(metadata: types.DeleteOrganizationMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/orgs/{orgName}', 'delete', metadata);
  }

  /**
   * Get organization's authorization policy
   *
   * @summary Get organization's authorization policy
   * @throws FetchError<401, types.GetOrganizationAuthPolicyResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.GetOrganizationAuthPolicyResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.GetOrganizationAuthPolicyResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOrganizationAuthPolicy(metadata: types.GetOrganizationAuthPolicyMetadataParam): Promise<FetchResponse<200, types.GetOrganizationAuthPolicyResponse200>> {
    return this.core.fetch('/orgs/{orgName}/authorization-policy', 'get', metadata);
  }

  /**
   * Update organization's authorization policy
   *
   * @summary Update organization's authorization policy
   * @throws FetchError<400, types.UpdateOrganizationAuthPolicyResponse400> The request sent was not valid
   * @throws FetchError<401, types.UpdateOrganizationAuthPolicyResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.UpdateOrganizationAuthPolicyResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.UpdateOrganizationAuthPolicyResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  updateOrganizationAuthPolicy(body: types.UpdateOrganizationAuthPolicyBodyParam, metadata: types.UpdateOrganizationAuthPolicyMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/orgs/{orgName}/authorization-policy', 'put', body, metadata);
  }

  /**
   * Get organization members
   *
   * @summary Get organization members
   * @throws FetchError<401, types.GetOrganizationMembersResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.GetOrganizationMembersResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.GetOrganizationMembersResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOrganizationMembers(metadata: types.GetOrganizationMembersMetadataParam): Promise<FetchResponse<200, types.GetOrganizationMembersResponse200>> {
    return this.core.fetch('/orgs/{orgName}/members', 'get', metadata);
  }

  /**
   * Add a new member to the organization
   *
   * @summary Add a new member to the organization
   * @throws FetchError<401, types.AddOrganizationMemberResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.AddOrganizationMemberResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.AddOrganizationMemberResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  addOrganizationMember(metadata: types.AddOrganizationMemberMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/orgs/{orgName}/member/{userAlias}', 'post', metadata);
  }

  /**
   * Delete a member from the organization
   *
   * @summary Delete a member from the organization
   * @throws FetchError<401, types.DeleteOrganizationMemberResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.DeleteOrganizationMemberResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.DeleteOrganizationMemberResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  deleteOrganizationMember(metadata: types.DeleteOrganizationMemberMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/orgs/{orgName}/member/{userAlias}', 'delete', metadata);
  }

  /**
   * Confirm user's membership to an organization
   *
   * @summary Confirm user's membership to an organization
   * @throws FetchError<401, types.AcceptOrganizationInvitationResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.AcceptOrganizationInvitationResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  acceptOrganizationInvitation(metadata: types.AcceptOrganizationInvitationMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/orgs/{orgName}/accept-invitation', 'get', metadata);
  }

  /**
   * Get actions which user is allowed to perform in the provided organization
   *
   * @summary Get actions which user is allowed to perform in the provided organization
   * @throws FetchError<401, types.GetAllowedActionsResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.GetAllowedActionsResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.GetAllowedActionsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getAllowedActions(metadata: types.GetAllowedActionsMetadataParam): Promise<FetchResponse<200, types.GetAllowedActionsResponse200>> {
    return this.core.fetch('/orgs/{orgName}/user-allowed-actions', 'get', metadata);
  }

  /**
   * Search repositories that meet the provided criteria
   *
   * @summary Search repositories that meet the provided criteria
   * @throws FetchError<401, types.SearchRepositoriesResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.SearchRepositoriesResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  searchRepositories(metadata?: types.SearchRepositoriesMetadataParam): Promise<FetchResponse<200, types.SearchRepositoriesResponse200>> {
    return this.core.fetch('/repositories/search', 'get', metadata);
  }

  /**
   * Add user's repository
   *
   * @summary Add user's repository
   * @throws FetchError<400, types.AddUserRepositoryResponse400> The request sent was not valid
   * @throws FetchError<401, types.AddUserRepositoryResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.AddUserRepositoryResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  addUserRepository(body: types.AddUserRepositoryBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/repositories/user', 'post', body);
  }

  /**
   * Update user's repository
   *
   * @summary Update user's repository
   * @throws FetchError<400, types.UpdateUserRepositoryResponse400> The request sent was not valid
   * @throws FetchError<401, types.UpdateUserRepositoryResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.UpdateUserRepositoryResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.UpdateUserRepositoryResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  updateUserRepository(body: types.UpdateUserRepositoryBodyParam, metadata: types.UpdateUserRepositoryMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/repositories/user/{repoName}', 'put', body, metadata);
  }

  /**
   * Delete user's repository
   *
   * @summary Delete user's repository
   * @throws FetchError<401, types.DeleteUserRepositoryResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.DeleteUserRepositoryResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.DeleteUserRepositoryResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  deleteUserRepository(metadata: types.DeleteUserRepositoryMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/repositories/user/{repoName}', 'delete', metadata);
  }

  /**
   * Transfer user's repository ownership to an organization
   *
   * @summary Transfer user's repository ownership to an organization
   * @throws FetchError<401, types.TransferRepositoryOwnershipToOrganizationResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.TransferRepositoryOwnershipToOrganizationResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.TransferRepositoryOwnershipToOrganizationResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  transferRepositoryOwnershipToOrganization(metadata: types.TransferRepositoryOwnershipToOrganizationMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/repositories/user/{repoName}/transfer', 'put', metadata);
  }

  /**
   * Claim the ownership of a given repository
   *
   * @summary Claim the ownership of a given repository
   * @throws FetchError<401, types.ClaimRepositoryOwnershipResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.ClaimRepositoryOwnershipResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.ClaimRepositoryOwnershipResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  claimRepositoryOwnership(metadata: types.ClaimRepositoryOwnershipMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/repositories/user/{repoName}/claim-ownership', 'put', metadata);
  }

  /**
   * Add organization's repository
   *
   * @summary Add organization's repository
   * @throws FetchError<400, types.AddOrganizationRepositoryResponse400> The request sent was not valid
   * @throws FetchError<401, types.AddOrganizationRepositoryResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.AddOrganizationRepositoryResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.AddOrganizationRepositoryResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  addOrganizationRepository(body: types.AddOrganizationRepositoryBodyParam, metadata: types.AddOrganizationRepositoryMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/repositories/org/{orgName}', 'post', body, metadata);
  }

  /**
   * Update organization's repository
   *
   * @summary Update organization's repository
   * @throws FetchError<400, types.UpdateOrganizationRepositoryResponse400> The request sent was not valid
   * @throws FetchError<401, types.UpdateOrganizationRepositoryResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.UpdateOrganizationRepositoryResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.UpdateOrganizationRepositoryResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  updateOrganizationRepository(body: types.UpdateOrganizationRepositoryBodyParam, metadata: types.UpdateOrganizationRepositoryMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/repositories/org/{orgName}/{repoName}', 'put', body, metadata);
  }

  /**
   * Delete organization's repository
   *
   * @summary Delete organization's repository
   * @throws FetchError<401, types.DeleteOrganizationRepositoryResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.DeleteOrganizationRepositoryResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.DeleteOrganizationRepositoryResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  deleteOrganizationRepository(metadata: types.DeleteOrganizationRepositoryMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/repositories/org/{orgName}/{repoName}', 'delete', metadata);
  }

  /**
   * Transfer organization's repository to a different owner
   *
   * @summary Transfer organization's repository to a different owner
   * @throws FetchError<401, types.TransferRepositoryOwnershipResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.TransferRepositoryOwnershipResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.TransferRepositoryOwnershipResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  transferRepositoryOwnership(metadata: types.TransferRepositoryOwnershipMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/repositories/org/{orgName}/{repoName}/transfer', 'put', metadata);
  }

  /**
   * Claim the ownership of a given repository
   *
   * @summary Claim the ownership of a given repository
   * @throws FetchError<401, types.ClaimRepositoryOwnershipFromOrganizationResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.ClaimRepositoryOwnershipFromOrganizationResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.ClaimRepositoryOwnershipFromOrganizationResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  claimRepositoryOwnershipFromOrganization(metadata: types.ClaimRepositoryOwnershipFromOrganizationMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/repositories/org/{orgName}/{repoName}/claim-ownership', 'put', metadata);
  }

  /**
   * Get the number of packages and releases registered
   *
   * @summary Get the number of packages and releases registered
   * @throws FetchError<500, types.GetPackageStatsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getPackageStats(): Promise<FetchResponse<200, types.GetPackageStatsResponse200>> {
    return this.core.fetch('/packages/stats', 'get');
  }

  /**
   * Get some random packages
   *
   * @summary Get some random packages
   * @throws FetchError<500, types.GetRandomPackagesResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getRandomPackages(): Promise<FetchResponse<200, types.GetRandomPackagesResponse200>> {
    return this.core.fetch('/packages/random', 'get');
  }

  /**
   * Search packages that meet the provided criteria
   *
   * @summary Search packages that meet the provided criteria
   * @throws FetchError<400, types.SearchPackagesResponse400> The request sent was not valid
   * @throws FetchError<500, types.SearchPackagesResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  searchPackages(metadata: types.SearchPackagesMetadataParam): Promise<FetchResponse<200, types.SearchPackagesResponse200>> {
    return this.core.fetch('/packages/search', 'get', metadata);
  }

  /**
   * Get packages starred by user
   *
   * @summary Get packages starred by user
   * @throws FetchError<401, types.GetStarredPackagesByUserResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.GetStarredPackagesByUserResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getStarredPackagesByUser(metadata?: types.GetStarredPackagesByUserMetadataParam): Promise<FetchResponse<200, types.GetStarredPackagesByUserResponse200>> {
    return this.core.fetch('/packages/starred', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetArgoTemplatesDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetArgoTemplatesDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getArgoTemplatesDetails(metadata: types.GetArgoTemplatesDetailsMetadataParam): Promise<FetchResponse<200, types.GetArgoTemplatesDetailsResponse200>> {
    return this.core.fetch('/packages/argo-template/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetBackstagePluginsDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetBackstagePluginsDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getBackstagePluginsDetails(metadata: types.GetBackstagePluginsDetailsMetadataParam): Promise<FetchResponse<200, types.GetBackstagePluginsDetailsResponse200>> {
    return this.core.fetch('/packages/backstage/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetBootableContainersDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetBootableContainersDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getBootableContainersDetails(metadata: types.GetBootableContainersDetailsMetadataParam): Promise<FetchResponse<200, types.GetBootableContainersDetailsResponse200>> {
    return this.core.fetch('/packages/bootc/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get container image details
   *
   * @summary Get container image details
   * @throws FetchError<404, types.GetContainerImageDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetContainerImageDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getContainerImageDetails(metadata: types.GetContainerImageDetailsMetadataParam): Promise<FetchResponse<200, types.GetContainerImageDetailsResponse200>> {
    return this.core.fetch('/packages/container/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetCoreDnsPluginDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetCoreDnsPluginDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getCoreDNSPluginDetails(metadata: types.GetCoreDnsPluginDetailsMetadataParam): Promise<FetchResponse<200, types.GetCoreDnsPluginDetailsResponse200>> {
    return this.core.fetch('/packages/coredns/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetFalcoRulesDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetFalcoRulesDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getFalcoRulesDetails(metadata: types.GetFalcoRulesDetailsMetadataParam): Promise<FetchResponse<200, types.GetFalcoRulesDetailsResponse200>> {
    return this.core.fetch('/packages/falco/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetGatekeeperPoliciesDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetGatekeeperPoliciesDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getGatekeeperPoliciesDetails(metadata: types.GetGatekeeperPoliciesDetailsMetadataParam): Promise<FetchResponse<200, types.GetGatekeeperPoliciesDetailsResponse200>> {
    return this.core.fetch('/packages/gatekeeper/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetHeadlampPluginDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetHeadlampPluginDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getHeadlampPluginDetails(metadata: types.GetHeadlampPluginDetailsMetadataParam): Promise<FetchResponse<200, types.GetHeadlampPluginDetailsResponse200>> {
    return this.core.fetch('/packages/headlamp/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetHelmPackageDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetHelmPackageDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getHelmPackageDetails(metadata: types.GetHelmPackageDetailsMetadataParam): Promise<FetchResponse<200, types.GetHelmPackageDetailsResponse200>> {
    return this.core.fetch('/packages/helm/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetHelmPluginDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetHelmPluginDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getHelmPluginDetails(metadata: types.GetHelmPluginDetailsMetadataParam): Promise<FetchResponse<200, types.GetHelmPluginDetailsResponse200>> {
    return this.core.fetch('/packages/helm-plugin/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetInspektorGadgetDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetInspektorGadgetDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getInspektorGadgetDetails(metadata: types.GetInspektorGadgetDetailsMetadataParam): Promise<FetchResponse<200, types.GetInspektorGadgetDetailsResponse200>> {
    return this.core.fetch('/packages/inspektor-gadget/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetKagentPackageDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKagentPackageDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKagentPackageDetails(metadata: types.GetKagentPackageDetailsMetadataParam): Promise<FetchResponse<200, types.GetKagentPackageDetailsResponse200>> {
    return this.core.fetch('/packages/kagent/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetKclPackageDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKclPackageDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKCLPackageDetails(metadata: types.GetKclPackageDetailsMetadataParam): Promise<FetchResponse<200, types.GetKclPackageDetailsResponse200>> {
    return this.core.fetch('/packages/kcl/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetKedaScalerDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKedaScalerDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKedaScalerDetails(metadata: types.GetKedaScalerDetailsMetadataParam): Promise<FetchResponse<200, types.GetKedaScalerDetailsResponse200>> {
    return this.core.fetch('/packages/keda-scaler/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetKeptnIntegrationsDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKeptnIntegrationsDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKeptnIntegrationsDetails(metadata: types.GetKeptnIntegrationsDetailsMetadataParam): Promise<FetchResponse<200, types.GetKeptnIntegrationsDetailsResponse200>> {
    return this.core.fetch('/packages/keptn/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetKnativeClientPluginIntegrationsDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKnativeClientPluginIntegrationsDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKnativeClientPluginIntegrationsDetails(metadata: types.GetKnativeClientPluginIntegrationsDetailsMetadataParam): Promise<FetchResponse<200, types.GetKnativeClientPluginIntegrationsDetailsResponse200>> {
    return this.core.fetch('/packages/knative-client-plugin/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetKubectlPluginDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKubectlPluginDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKubectlPluginDetails(metadata: types.GetKubectlPluginDetailsMetadataParam): Promise<FetchResponse<200, types.GetKubectlPluginDetailsResponse200>> {
    return this.core.fetch('/packages/krew/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetKubeArmorPoliciesDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKubeArmorPoliciesDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKubeArmorPoliciesDetails(metadata: types.GetKubeArmorPoliciesDetailsMetadataParam): Promise<FetchResponse<200, types.GetKubeArmorPoliciesDetailsResponse200>> {
    return this.core.fetch('/packages/kubearmor/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetKubewardenPoliciesDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKubewardenPoliciesDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKubewardenPoliciesDetails(metadata: types.GetKubewardenPoliciesDetailsMetadataParam): Promise<FetchResponse<200, types.GetKubewardenPoliciesDetailsResponse200>> {
    return this.core.fetch('/packages/kubewarden/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetKyvernoPoliciesDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKyvernoPoliciesDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKyvernoPoliciesDetails(metadata: types.GetKyvernoPoliciesDetailsMetadataParam): Promise<FetchResponse<200, types.GetKyvernoPoliciesDetailsResponse200>> {
    return this.core.fetch('/packages/kyverno/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetMesheryDesignsDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetMesheryDesignsDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getMesheryDesignsDetails(metadata: types.GetMesheryDesignsDetailsMetadataParam): Promise<FetchResponse<200, types.GetMesheryDesignsDetailsResponse200>> {
    return this.core.fetch('/packages/meshery/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetOpaPoliciesDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetOpaPoliciesDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOPAPoliciesDetails(metadata: types.GetOpaPoliciesDetailsMetadataParam): Promise<FetchResponse<200, types.GetOpaPoliciesDetailsResponse200>> {
    return this.core.fetch('/packages/opa/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetOlmOperatorDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetOlmOperatorDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOLMOperatorDetails(metadata: types.GetOlmOperatorDetailsMetadataParam): Promise<FetchResponse<200, types.GetOlmOperatorDetailsResponse200>> {
    return this.core.fetch('/packages/olm/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetOpencostPluginDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetOpencostPluginDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOpencostPluginDetails(metadata: types.GetOpencostPluginDetailsMetadataParam): Promise<FetchResponse<200, types.GetOpencostPluginDetailsResponse200>> {
    return this.core.fetch('/packages/opencost/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetRadiusRecipeDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetRadiusRecipeDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getRadiusRecipeDetails(metadata: types.GetRadiusRecipeDetailsMetadataParam): Promise<FetchResponse<200, types.GetRadiusRecipeDetailsResponse200>> {
    return this.core.fetch('/packages/radius/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetTinkerbellActionsDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetTinkerbellActionsDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getTinkerbellActionsDetails(metadata: types.GetTinkerbellActionsDetailsMetadataParam): Promise<FetchResponse<200, types.GetTinkerbellActionsDetailsResponse200>> {
    return this.core.fetch('/packages/tbaction/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetTektonPipelineDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetTektonPipelineDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getTektonPipelineDetails(metadata: types.GetTektonPipelineDetailsMetadataParam): Promise<FetchResponse<200, types.GetTektonPipelineDetailsResponse200>> {
    return this.core.fetch('/packages/tekton-pipeline/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetTektonStepActionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetTektonStepActionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getTektonStepActionDetails(metadata: types.GetTektonStepActionDetailsMetadataParam): Promise<FetchResponse<200, types.GetTektonStepActionDetailsResponse200>> {
    return this.core.fetch('/packages/tekton-stepaction/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetTektonTaskDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetTektonTaskDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getTektonTaskDetails(metadata: types.GetTektonTaskDetailsMetadataParam): Promise<FetchResponse<200, types.GetTektonTaskDetailsResponse200>> {
    return this.core.fetch('/packages/tekton-task/{repoName}/{packageName}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetArgoTemplatesVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetArgoTemplatesVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getArgoTemplatesVersionDetails(metadata: types.GetArgoTemplatesVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetArgoTemplatesVersionDetailsResponse200>> {
    return this.core.fetch('/packages/argo-template/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetBackstagePluginsVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetBackstagePluginsVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getBackstagePluginsVersionDetails(metadata: types.GetBackstagePluginsVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetBackstagePluginsVersionDetailsResponse200>> {
    return this.core.fetch('/packages/backstage/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetBootableContainersVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetBootableContainersVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getBootableContainersVersionDetails(metadata: types.GetBootableContainersVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetBootableContainersVersionDetailsResponse200>> {
    return this.core.fetch('/packages/bootc/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get container image details
   *
   * @summary Get container image details
   * @throws FetchError<404, types.GetContainerImageVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetContainerImageVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getContainerImageVersionDetails(metadata: types.GetContainerImageVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetContainerImageVersionDetailsResponse200>> {
    return this.core.fetch('/packages/container/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package details
   *
   * @summary Get package details
   * @throws FetchError<404, types.GetCoreDnsPluginVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetCoreDnsPluginVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getCoreDNSPluginVersionDetails(metadata: types.GetCoreDnsPluginVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetCoreDnsPluginVersionDetailsResponse200>> {
    return this.core.fetch('/packages/coredns/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetFalcoRulesVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetFalcoRulesVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getFalcoRulesVersionDetails(metadata: types.GetFalcoRulesVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetFalcoRulesVersionDetailsResponse200>> {
    return this.core.fetch('/packages/falco/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetGatekeeperPoliciesVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetGatekeeperPoliciesVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getGatekeeperPoliciesVersionDetails(metadata: types.GetGatekeeperPoliciesVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetGatekeeperPoliciesVersionDetailsResponse200>> {
    return this.core.fetch('/packages/gatekeeper/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetHelmPackageVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetHelmPackageVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getHelmPackageVersionDetails(metadata: types.GetHelmPackageVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetHelmPackageVersionDetailsResponse200>> {
    return this.core.fetch('/packages/helm/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetHelmPluginVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetHelmPluginVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getHelmPluginVersionDetails(metadata: types.GetHelmPluginVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetHelmPluginVersionDetailsResponse200>> {
    return this.core.fetch('/packages/helm-plugin/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetHeadlampVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetHeadlampVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getHeadlampVersionDetails(metadata: types.GetHeadlampVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetHeadlampVersionDetailsResponse200>> {
    return this.core.fetch('/packages/headlamp/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetInspektorGadgetVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetInspektorGadgetVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getInspektorGadgetVersionDetails(metadata: types.GetInspektorGadgetVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetInspektorGadgetVersionDetailsResponse200>> {
    return this.core.fetch('/packages/inspektor-gadget/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetKagentVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKagentVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKagentVersionDetails(metadata: types.GetKagentVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetKagentVersionDetailsResponse200>> {
    return this.core.fetch('/packages/kagent/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetKclVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKclVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKCLVersionDetails(metadata: types.GetKclVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetKclVersionDetailsResponse200>> {
    return this.core.fetch('/packages/kcl/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetKedaScalerVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKedaScalerVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKedaScalerVersionDetails(metadata: types.GetKedaScalerVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetKedaScalerVersionDetailsResponse200>> {
    return this.core.fetch('/packages/keda-scaler/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetKeptnIntegrationsVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKeptnIntegrationsVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKeptnIntegrationsVersionDetails(metadata: types.GetKeptnIntegrationsVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetKeptnIntegrationsVersionDetailsResponse200>> {
    return this.core.fetch('/packages/keptn/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetKnativeClientPluginsVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKnativeClientPluginsVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKnativeClientPluginsVersionDetails(metadata: types.GetKnativeClientPluginsVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetKnativeClientPluginsVersionDetailsResponse200>> {
    return this.core.fetch('/packages/knative-client-plugin/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetKubectlPluginVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKubectlPluginVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKubectlPluginVersionDetails(metadata: types.GetKubectlPluginVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetKubectlPluginVersionDetailsResponse200>> {
    return this.core.fetch('/packages/krew/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetKubeArmorPoliciesVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKubeArmorPoliciesVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKubeArmorPoliciesVersionDetails(metadata: types.GetKubeArmorPoliciesVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetKubeArmorPoliciesVersionDetailsResponse200>> {
    return this.core.fetch('/packages/kubearmor/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetKubewardenPoliciesVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKubewardenPoliciesVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKubewardenPoliciesVersionDetails(metadata: types.GetKubewardenPoliciesVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetKubewardenPoliciesVersionDetailsResponse200>> {
    return this.core.fetch('/packages/kubewarden/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetKyvernoPoliciesVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetKyvernoPoliciesVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getKyvernoPoliciesVersionDetails(metadata: types.GetKyvernoPoliciesVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetKyvernoPoliciesVersionDetailsResponse200>> {
    return this.core.fetch('/packages/kyverno/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetMesheryDesignVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetMesheryDesignVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getMesheryDesignVersionDetails(metadata: types.GetMesheryDesignVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetMesheryDesignVersionDetailsResponse200>> {
    return this.core.fetch('/packages/meshery/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetOpaPoliciesVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetOpaPoliciesVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOPAPoliciesVersionDetails(metadata: types.GetOpaPoliciesVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetOpaPoliciesVersionDetailsResponse200>> {
    return this.core.fetch('/packages/opa/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetOlmOperatorVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetOlmOperatorVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOLMOperatorVersionDetails(metadata: types.GetOlmOperatorVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetOlmOperatorVersionDetailsResponse200>> {
    return this.core.fetch('/packages/olm/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetOpencostPluginVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetOpencostPluginVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOpencostPluginVersionDetails(metadata: types.GetOpencostPluginVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetOpencostPluginVersionDetailsResponse200>> {
    return this.core.fetch('/packages/opencost/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetRadiusRecipeVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetRadiusRecipeVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getRadiusRecipeVersionDetails(metadata: types.GetRadiusRecipeVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetRadiusRecipeVersionDetailsResponse200>> {
    return this.core.fetch('/packages/radius/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetTinkerbellActionsVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetTinkerbellActionsVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getTinkerbellActionsVersionDetails(metadata: types.GetTinkerbellActionsVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetTinkerbellActionsVersionDetailsResponse200>> {
    return this.core.fetch('/packages/tbaction/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetTektonPipelineVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetTektonPipelineVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getTektonPipelineVersionDetails(metadata: types.GetTektonPipelineVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetTektonPipelineVersionDetailsResponse200>> {
    return this.core.fetch('/packages/tekton-pipeline/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetTektonStepActionVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetTektonStepActionVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getTektonStepActionVersionDetails(metadata: types.GetTektonStepActionVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetTektonStepActionVersionDetailsResponse200>> {
    return this.core.fetch('/packages/tekton-stepaction/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package version details
   *
   * @summary Get package version details
   * @throws FetchError<404, types.GetTektonTaskVersionDetailsResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetTektonTaskVersionDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getTektonTaskVersionDetails(metadata: types.GetTektonTaskVersionDetailsMetadataParam): Promise<FetchResponse<200, types.GetTektonTaskVersionDetailsResponse200>> {
    return this.core.fetch('/packages/tekton-task/{repoName}/{packageName}/{version}', 'get', metadata);
  }

  /**
   * Get package's changelog in markdown format
   *
   * @summary Get package's changelog in markdown format
   * @throws FetchError<404, types.GenerateChangelogMdResponse404> The requested resource was not found
   * @throws FetchError<500, types.GenerateChangelogMdResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  generateChangelogMD(metadata: types.GenerateChangelogMdMetadataParam): Promise<FetchResponse<200, types.GenerateChangelogMdResponse200>> {
    return this.core.fetch('/packages/{repoKindParam}/{repoName}/{packageName}/changelog.md', 'get', metadata);
  }

  /**
   * Get a summary of which of the organizations the user belongs to are using the package in
   * production
   *
   * @summary Get a summary of which of the organizations the user belongs to are using the package in
   * production
   * @throws FetchError<404, types.GetProductionUsageResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetProductionUsageResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getProductionUsage(metadata: types.GetProductionUsageMetadataParam): Promise<FetchResponse<200, types.GetProductionUsageResponse200>> {
    return this.core.fetch('/packages/{repoKindParam}/{repoName}/{packageName}/production-usage', 'get', metadata);
  }

  /**
   * Add organization to package's production users list
   *
   * @summary Add organization to package's production users list
   * @throws FetchError<400, types.AddProductionUsageResponse400> The request sent was not valid
   * @throws FetchError<401, types.AddProductionUsageResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.AddProductionUsageResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.AddProductionUsageResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  addProductionUsage(metadata: types.AddProductionUsageMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/packages/{repoKindParam}/{repoName}/{packageName}/production-usage/${orgName}', 'post', metadata);
  }

  /**
   * Delete organization from package's production usage list
   *
   * @summary Delete organization from package's production usage list
   * @throws FetchError<401, types.DeleteProductionUsageResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.DeleteProductionUsageResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.DeleteProductionUsageResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  deleteProductionUsage(metadata: types.DeleteProductionUsageMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/packages/{repoKindParam}/{repoName}/{packageName}/production-usage/${orgName}', 'delete', metadata);
  }

  /**
   * Get package summary details
   *
   * @summary Get package summary details
   * @throws FetchError<404, types.GetPackageSummaryResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetPackageSummaryResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getPackageSummary(metadata: types.GetPackageSummaryMetadataParam): Promise<FetchResponse<200, types.GetPackageSummaryResponse200>> {
    return this.core.fetch('/packages/{repoKindParam}/{repoName}/{packageName}/summary', 'get', metadata);
  }

  /**
   * Get package stars
   *
   * @summary Get package stars
   * @throws FetchError<500, types.GetPackageStarsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getPackageStars(metadata: types.GetPackageStarsMetadataParam): Promise<FetchResponse<200, types.GetPackageStarsResponse200>> {
    return this.core.fetch('/packages/{packageID}/stars', 'get', metadata);
  }

  /**
   * Toggle package's star
   *
   * @summary Toggle package's star
   * @throws FetchError<401, types.TogglePackageStarResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.TogglePackageStarResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  togglePackageStar(metadata: types.TogglePackageStarMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/packages/{packageID}/stars', 'put', metadata);
  }

  /**
   * Get package security report
   *
   * @summary Get package security report
   * @throws FetchError<404, types.GetPackageSecurityReportResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetPackageSecurityReportResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getPackageSecurityReport(metadata: types.GetPackageSecurityReportMetadataParam): Promise<FetchResponse<200, types.GetPackageSecurityReportResponse200>> {
    return this.core.fetch('/packages/{packageID}/{version}/security-report', 'get', metadata);
  }

  /**
   * Get chart values
   *
   * @summary Get chart values
   * @throws FetchError<404, types.GetChartValuesResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetChartValuesResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getChartValues(metadata: types.GetChartValuesMetadataParam): Promise<FetchResponse<200, types.GetChartValuesResponse200>> {
    return this.core.fetch('/packages/{packageID}/{version}/values', 'get', metadata);
  }

  /**
   * Get package values schema
   *
   * @summary Get package values schema
   * @throws FetchError<404, types.GetPackageValuesSchemaResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetPackageValuesSchemaResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getPackageValuesSchema(metadata: types.GetPackageValuesSchemaMetadataParam): Promise<FetchResponse<200, types.GetPackageValuesSchemaResponse200>> {
    return this.core.fetch('/packages/{packageID}/{version}/values-schema', 'get', metadata);
  }

  /**
   * Get package changelogs
   *
   * @summary Get package changelogs
   * @throws FetchError<404, types.GetPackageChangelogResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetPackageChangelogResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getPackageChangelog(metadata: types.GetPackageChangelogMetadataParam): Promise<FetchResponse<200, types.GetPackageChangelogResponse200>> {
    return this.core.fetch('/packages/{packageID}/changelog', 'get', metadata);
  }

  /**
   * Get the templates for a Helm chart package
   *
   * @summary Get the templates for a Helm chart package
   * @throws FetchError<400, types.GetHelmChartTemplatesResponse400> The request sent was not valid
   * @throws FetchError<404, types.GetHelmChartTemplatesResponse404> The requested resource was not found
   * @throws FetchError<500, types.GetHelmChartTemplatesResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getHelmChartTemplates(metadata: types.GetHelmChartTemplatesMetadataParam): Promise<FetchResponse<200, types.GetHelmChartTemplatesResponse200>> {
    return this.core.fetch('/packages/{packageID}/{version}/templates', 'get', metadata);
  }

  /**
   * Get the views of the package provided
   *
   * @summary Get the views of the package provided
   * @throws FetchError<400, types.GetPackageViewsResponse400> The request sent was not valid
   * @throws FetchError<500, types.GetPackageViewsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getPackageViews(metadata: types.GetPackageViewsMetadataParam): Promise<FetchResponse<200, types.GetPackageViewsResponse200>> {
    return this.core.fetch('/packages/{packageID}/views', 'get', metadata);
  }

  /**
   * Get user's subscriptions
   *
   * @summary Get user's subscriptions
   * @throws FetchError<401, types.GetUserSubscriptionsResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.GetUserSubscriptionsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getUserSubscriptions(metadata?: types.GetUserSubscriptionsMetadataParam): Promise<FetchResponse<200, types.GetUserSubscriptionsResponse200>> {
    return this.core.fetch('/subscriptions', 'get', metadata);
  }

  /**
   * Add subscription
   *
   * @summary Add subscription
   * @throws FetchError<400, types.AddPackageSubscriptionResponse400> The request sent was not valid
   * @throws FetchError<500, types.AddPackageSubscriptionResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  addPackageSubscription(body: types.AddPackageSubscriptionBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/subscriptions', 'post', body);
  }

  /**
   * Delete subscription
   *
   * @summary Delete subscription
   * @throws FetchError<400, types.DeletePackageSubscriptionResponse400> The request sent was not valid
   * @throws FetchError<500, types.DeletePackageSubscriptionResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  deletePackageSubscription(metadata: types.DeletePackageSubscriptionMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/subscriptions', 'delete', metadata);
  }

  /**
   * Get user's subscriptions for the given package
   *
   * @summary Get user's subscriptions for the given package
   * @throws FetchError<401, types.GetPackageUserSubscriptionsResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.GetPackageUserSubscriptionsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getPackageUserSubscriptions(metadata: types.GetPackageUserSubscriptionsMetadataParam): Promise<FetchResponse<200, types.GetPackageUserSubscriptionsResponse200>> {
    return this.core.fetch('/subscriptions/{packageID}', 'get', metadata);
  }

  /**
   * Get user's opt-out entries
   *
   * @summary Get user's opt-out entries
   * @throws FetchError<401, types.GetUserOptOutEntriesResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.GetUserOptOutEntriesResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getUserOptOutEntries(metadata?: types.GetUserOptOutEntriesMetadataParam): Promise<FetchResponse<200, types.GetUserOptOutEntriesResponse200>> {
    return this.core.fetch('/subscriptions/opt-out', 'get', metadata);
  }

  /**
   * Add opt-out entry
   *
   * @summary Add opt-out entry
   * @throws FetchError<400, types.AddOptOutEntryResponse400> The request sent was not valid
   * @throws FetchError<500, types.AddOptOutEntryResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  addOptOutEntry(body: types.AddOptOutEntryBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/subscriptions/opt-out', 'post', body);
  }

  /**
   * Delete opt-out entry
   *
   * @summary Delete opt-out entry
   * @throws FetchError<400, types.DeleteOptOutEntryResponse400> The request sent was not valid
   * @throws FetchError<500, types.DeleteOptOutEntryResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  deleteOptOutEntry(metadata: types.DeleteOptOutEntryMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/subscriptions/opt-out/{optOutID}', 'delete', metadata);
  }

  /**
   * Get user's webhooks
   *
   * @summary Get user's webhooks
   * @throws FetchError<401, types.GetUserWebhooksResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.GetUserWebhooksResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getUserWebhooks(): Promise<FetchResponse<200, types.GetUserWebhooksResponse200>> {
    return this.core.fetch('/webhooks/user', 'get');
  }

  /**
   * Add user's webhook
   *
   * @summary Add user's webhook
   * @throws FetchError<400, types.AddUserWebhookResponse400> The request sent was not valid
   * @throws FetchError<401, types.AddUserWebhookResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.AddUserWebhookResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  addUserWebhook(body: types.AddUserWebhookBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/webhooks/user', 'post', body);
  }

  /**
   * Get user's webhook
   *
   * @summary Get user's webhook
   * @throws FetchError<401, types.GetUserWebhookDetailResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.GetUserWebhookDetailResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getUserWebhookDetail(metadata: types.GetUserWebhookDetailMetadataParam): Promise<FetchResponse<200, types.GetUserWebhookDetailResponse200>> {
    return this.core.fetch('/webhooks/user/{webhookID}', 'get', metadata);
  }

  /**
   * Update user's webhook
   *
   * @summary Update user's webhook
   * @throws FetchError<400, types.UpdateUserWebhookResponse400> The request sent was not valid
   * @throws FetchError<401, types.UpdateUserWebhookResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.UpdateUserWebhookResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  updateUserWebhook(body: types.UpdateUserWebhookBodyParam, metadata: types.UpdateUserWebhookMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/webhooks/user/{webhookID}', 'put', body, metadata);
  }

  /**
   * Delete user's webhook
   *
   * @summary Delete user's webhook
   * @throws FetchError<401, types.DeleteUserWebhookResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.DeleteUserWebhookResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  deleteUserWebhook(metadata: types.DeleteUserWebhookMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/webhooks/user/{webhookID}', 'delete', metadata);
  }

  /**
   * Get organization's webhooks
   *
   * @summary Get organization's webhooks
   * @throws FetchError<401, types.GetOrganizationWebhooksResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.GetOrganizationWebhooksResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOrganizationWebhooks(metadata: types.GetOrganizationWebhooksMetadataParam): Promise<FetchResponse<200, types.GetOrganizationWebhooksResponse200>> {
    return this.core.fetch('/webhooks/org/{orgName}', 'get', metadata);
  }

  /**
   * Add organization's webhook
   *
   * @summary Add organization's webhook
   * @throws FetchError<400, types.AddOrganizationWebhookResponse400> The request sent was not valid
   * @throws FetchError<401, types.AddOrganizationWebhookResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.AddOrganizationWebhookResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.AddOrganizationWebhookResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  addOrganizationWebhook(body: types.AddOrganizationWebhookBodyParam, metadata: types.AddOrganizationWebhookMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/webhooks/org/{orgName}', 'post', body, metadata);
  }

  /**
   * Get organization's webhook
   *
   * @summary Get organization's webhook
   * @throws FetchError<401, types.GetOrganizationWebhookDetailsResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.GetOrganizationWebhookDetailsResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.GetOrganizationWebhookDetailsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getOrganizationWebhookDetails(metadata: types.GetOrganizationWebhookDetailsMetadataParam): Promise<FetchResponse<200, types.GetOrganizationWebhookDetailsResponse200>> {
    return this.core.fetch('/webhooks/org/{orgName}/{webhookID}', 'get', metadata);
  }

  /**
   * Update organization's webhook
   *
   * @summary Update organization's webhook
   * @throws FetchError<400, types.UpdateOrganizationWebhookResponse400> The request sent was not valid
   * @throws FetchError<401, types.UpdateOrganizationWebhookResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.UpdateOrganizationWebhookResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.UpdateOrganizationWebhookResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  updateOrganizationWebhook(body: types.UpdateOrganizationWebhookBodyParam, metadata: types.UpdateOrganizationWebhookMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/webhooks/org/{orgName}/{webhookID}', 'put', body, metadata);
  }

  /**
   * Delete organization's webhook
   *
   * @summary Delete organization's webhook
   * @throws FetchError<401, types.DeleteOrganizationWebhookResponse401> Valid authentication credentials not provided
   * @throws FetchError<403, types.DeleteOrganizationWebhookResponse403> The user does not have permission to perform the requested operation
   * @throws FetchError<500, types.DeleteOrganizationWebhookResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  deleteOrganizationWebhook(metadata: types.DeleteOrganizationWebhookMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/webhooks/org/{orgName}/{webhookID}', 'delete', metadata);
  }

  /**
   * Trigger webhook test
   *
   * @summary Trigger webhook test
   * @throws FetchError<400, types.TriggerWebhookTestResponse400> The request sent was not valid
   * @throws FetchError<401, types.TriggerWebhookTestResponse401> Valid authentication credentials not provided
   * @throws FetchError<500, types.TriggerWebhookTestResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  triggerWebhookTest(body: types.TriggerWebhookTestBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/webhooks/test', 'post', body);
  }

  /**
   * Check the availability of a given value for the provided resource kind
   *
   * @summary Check the availability of a given value for the provided resource kind
   * @throws FetchError<500, types.CheckAvailabilityResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  checkAvailability(metadata: types.CheckAvailabilityMetadataParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/check-availability/{resourceKind}', 'head', metadata);
  }

  /**
   * Get Artifact Hub stats
   *
   * @summary Get Artifact Hub stats
   * @throws FetchError<500, types.GetArtifactHubStatsResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getArtifactHubStats(): Promise<FetchResponse<200, types.GetArtifactHubStatsResponse200>> {
    return this.core.fetch('/stats', 'get');
  }

  /**
   * Get Harbor replication dump
   *
   * @summary Get Harbor replication dump
   * @throws FetchError<500, types.GetHarborReplicationDumpResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getHarborReplicationDump(): Promise<FetchResponse<200, types.GetHarborReplicationDumpResponse200>> {
    return this.core.fetch('/harbor-replication', 'get');
  }

  /**
   * Get the latest version available of all charts listed in Artifact Hub.
   *
   * @summary Get Helm exporter dump
   * @throws FetchError<500, types.GetHelmExporterDumpResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getHelmExporterDump(): Promise<FetchResponse<200, types.GetHelmExporterDumpResponse200>> {
    return this.core.fetch('/helm-exporter', 'get');
  }

  /**
   * Get all charts listed in Artifact Hub.
   *
   * @summary Get Nova dump
   * @throws FetchError<500, types.GetNovaDumpResponse500> The server encountered an unexpected condition that prevented it from fulfilling the
   * request
   */
  getNovaDump(): Promise<FetchResponse<200, types.GetNovaDumpResponse200>> {
    return this.core.fetch('/nova', 'get');
  }
}

const createSDK = (() => { return new SDK(); })()
;

export default createSDK;

export type { AcceptOrganizationInvitationMetadataParam, AcceptOrganizationInvitationResponse401, AcceptOrganizationInvitationResponse500, AddOptOutEntryBodyParam, AddOptOutEntryResponse400, AddOptOutEntryResponse500, AddOrganizationBodyParam, AddOrganizationMemberMetadataParam, AddOrganizationMemberResponse401, AddOrganizationMemberResponse403, AddOrganizationMemberResponse500, AddOrganizationRepositoryBodyParam, AddOrganizationRepositoryMetadataParam, AddOrganizationRepositoryResponse400, AddOrganizationRepositoryResponse401, AddOrganizationRepositoryResponse403, AddOrganizationRepositoryResponse500, AddOrganizationResponse400, AddOrganizationResponse401, AddOrganizationResponse500, AddOrganizationWebhookBodyParam, AddOrganizationWebhookMetadataParam, AddOrganizationWebhookResponse400, AddOrganizationWebhookResponse401, AddOrganizationWebhookResponse403, AddOrganizationWebhookResponse500, AddPackageSubscriptionBodyParam, AddPackageSubscriptionResponse400, AddPackageSubscriptionResponse500, AddProductionUsageMetadataParam, AddProductionUsageResponse400, AddProductionUsageResponse401, AddProductionUsageResponse403, AddProductionUsageResponse500, AddUserRepositoryBodyParam, AddUserRepositoryResponse400, AddUserRepositoryResponse401, AddUserRepositoryResponse500, AddUserWebhookBodyParam, AddUserWebhookResponse400, AddUserWebhookResponse401, AddUserWebhookResponse500, CheckAvailabilityMetadataParam, CheckAvailabilityResponse500, ClaimRepositoryOwnershipFromOrganizationMetadataParam, ClaimRepositoryOwnershipFromOrganizationResponse401, ClaimRepositoryOwnershipFromOrganizationResponse403, ClaimRepositoryOwnershipFromOrganizationResponse500, ClaimRepositoryOwnershipMetadataParam, ClaimRepositoryOwnershipResponse401, ClaimRepositoryOwnershipResponse403, ClaimRepositoryOwnershipResponse500, DeleteOptOutEntryMetadataParam, DeleteOptOutEntryResponse400, DeleteOptOutEntryResponse500, DeleteOrganizationMemberMetadataParam, DeleteOrganizationMemberResponse401, DeleteOrganizationMemberResponse403, DeleteOrganizationMemberResponse500, DeleteOrganizationMetadataParam, DeleteOrganizationRepositoryMetadataParam, DeleteOrganizationRepositoryResponse401, DeleteOrganizationRepositoryResponse403, DeleteOrganizationRepositoryResponse500, DeleteOrganizationResponse401, DeleteOrganizationResponse403, DeleteOrganizationResponse500, DeleteOrganizationWebhookMetadataParam, DeleteOrganizationWebhookResponse401, DeleteOrganizationWebhookResponse403, DeleteOrganizationWebhookResponse500, DeletePackageSubscriptionMetadataParam, DeletePackageSubscriptionResponse400, DeletePackageSubscriptionResponse500, DeleteProductionUsageMetadataParam, DeleteProductionUsageResponse401, DeleteProductionUsageResponse403, DeleteProductionUsageResponse500, DeleteUserRepositoryMetadataParam, DeleteUserRepositoryResponse401, DeleteUserRepositoryResponse403, DeleteUserRepositoryResponse500, DeleteUserWebhookMetadataParam, DeleteUserWebhookResponse401, DeleteUserWebhookResponse500, GenerateChangelogMdMetadataParam, GenerateChangelogMdResponse200, GenerateChangelogMdResponse404, GenerateChangelogMdResponse500, GetAllowedActionsMetadataParam, GetAllowedActionsResponse200, GetAllowedActionsResponse401, GetAllowedActionsResponse403, GetAllowedActionsResponse500, GetArgoTemplatesDetailsMetadataParam, GetArgoTemplatesDetailsResponse200, GetArgoTemplatesDetailsResponse404, GetArgoTemplatesDetailsResponse500, GetArgoTemplatesVersionDetailsMetadataParam, GetArgoTemplatesVersionDetailsResponse200, GetArgoTemplatesVersionDetailsResponse404, GetArgoTemplatesVersionDetailsResponse500, GetArtifactHubStatsResponse200, GetArtifactHubStatsResponse500, GetBackstagePluginsDetailsMetadataParam, GetBackstagePluginsDetailsResponse200, GetBackstagePluginsDetailsResponse404, GetBackstagePluginsDetailsResponse500, GetBackstagePluginsVersionDetailsMetadataParam, GetBackstagePluginsVersionDetailsResponse200, GetBackstagePluginsVersionDetailsResponse404, GetBackstagePluginsVersionDetailsResponse500, GetBootableContainersDetailsMetadataParam, GetBootableContainersDetailsResponse200, GetBootableContainersDetailsResponse404, GetBootableContainersDetailsResponse500, GetBootableContainersVersionDetailsMetadataParam, GetBootableContainersVersionDetailsResponse200, GetBootableContainersVersionDetailsResponse404, GetBootableContainersVersionDetailsResponse500, GetChartValuesMetadataParam, GetChartValuesResponse200, GetChartValuesResponse404, GetChartValuesResponse500, GetContainerImageDetailsMetadataParam, GetContainerImageDetailsResponse200, GetContainerImageDetailsResponse404, GetContainerImageDetailsResponse500, GetContainerImageVersionDetailsMetadataParam, GetContainerImageVersionDetailsResponse200, GetContainerImageVersionDetailsResponse404, GetContainerImageVersionDetailsResponse500, GetCoreDnsPluginDetailsMetadataParam, GetCoreDnsPluginDetailsResponse200, GetCoreDnsPluginDetailsResponse404, GetCoreDnsPluginDetailsResponse500, GetCoreDnsPluginVersionDetailsMetadataParam, GetCoreDnsPluginVersionDetailsResponse200, GetCoreDnsPluginVersionDetailsResponse404, GetCoreDnsPluginVersionDetailsResponse500, GetFalcoRulesDetailsMetadataParam, GetFalcoRulesDetailsResponse200, GetFalcoRulesDetailsResponse404, GetFalcoRulesDetailsResponse500, GetFalcoRulesVersionDetailsMetadataParam, GetFalcoRulesVersionDetailsResponse200, GetFalcoRulesVersionDetailsResponse404, GetFalcoRulesVersionDetailsResponse500, GetGatekeeperPoliciesDetailsMetadataParam, GetGatekeeperPoliciesDetailsResponse200, GetGatekeeperPoliciesDetailsResponse404, GetGatekeeperPoliciesDetailsResponse500, GetGatekeeperPoliciesVersionDetailsMetadataParam, GetGatekeeperPoliciesVersionDetailsResponse200, GetGatekeeperPoliciesVersionDetailsResponse404, GetGatekeeperPoliciesVersionDetailsResponse500, GetHarborReplicationDumpResponse200, GetHarborReplicationDumpResponse500, GetHeadlampPluginDetailsMetadataParam, GetHeadlampPluginDetailsResponse200, GetHeadlampPluginDetailsResponse404, GetHeadlampPluginDetailsResponse500, GetHeadlampVersionDetailsMetadataParam, GetHeadlampVersionDetailsResponse200, GetHeadlampVersionDetailsResponse404, GetHeadlampVersionDetailsResponse500, GetHelmChartTemplatesMetadataParam, GetHelmChartTemplatesResponse200, GetHelmChartTemplatesResponse400, GetHelmChartTemplatesResponse404, GetHelmChartTemplatesResponse500, GetHelmExporterDumpResponse200, GetHelmExporterDumpResponse500, GetHelmPackageDetailsMetadataParam, GetHelmPackageDetailsResponse200, GetHelmPackageDetailsResponse404, GetHelmPackageDetailsResponse500, GetHelmPackageVersionDetailsMetadataParam, GetHelmPackageVersionDetailsResponse200, GetHelmPackageVersionDetailsResponse404, GetHelmPackageVersionDetailsResponse500, GetHelmPluginDetailsMetadataParam, GetHelmPluginDetailsResponse200, GetHelmPluginDetailsResponse404, GetHelmPluginDetailsResponse500, GetHelmPluginVersionDetailsMetadataParam, GetHelmPluginVersionDetailsResponse200, GetHelmPluginVersionDetailsResponse404, GetHelmPluginVersionDetailsResponse500, GetInspektorGadgetDetailsMetadataParam, GetInspektorGadgetDetailsResponse200, GetInspektorGadgetDetailsResponse404, GetInspektorGadgetDetailsResponse500, GetInspektorGadgetVersionDetailsMetadataParam, GetInspektorGadgetVersionDetailsResponse200, GetInspektorGadgetVersionDetailsResponse404, GetInspektorGadgetVersionDetailsResponse500, GetKagentPackageDetailsMetadataParam, GetKagentPackageDetailsResponse200, GetKagentPackageDetailsResponse404, GetKagentPackageDetailsResponse500, GetKagentVersionDetailsMetadataParam, GetKagentVersionDetailsResponse200, GetKagentVersionDetailsResponse404, GetKagentVersionDetailsResponse500, GetKclPackageDetailsMetadataParam, GetKclPackageDetailsResponse200, GetKclPackageDetailsResponse404, GetKclPackageDetailsResponse500, GetKclVersionDetailsMetadataParam, GetKclVersionDetailsResponse200, GetKclVersionDetailsResponse404, GetKclVersionDetailsResponse500, GetKedaScalerDetailsMetadataParam, GetKedaScalerDetailsResponse200, GetKedaScalerDetailsResponse404, GetKedaScalerDetailsResponse500, GetKedaScalerVersionDetailsMetadataParam, GetKedaScalerVersionDetailsResponse200, GetKedaScalerVersionDetailsResponse404, GetKedaScalerVersionDetailsResponse500, GetKeptnIntegrationsDetailsMetadataParam, GetKeptnIntegrationsDetailsResponse200, GetKeptnIntegrationsDetailsResponse404, GetKeptnIntegrationsDetailsResponse500, GetKeptnIntegrationsVersionDetailsMetadataParam, GetKeptnIntegrationsVersionDetailsResponse200, GetKeptnIntegrationsVersionDetailsResponse404, GetKeptnIntegrationsVersionDetailsResponse500, GetKnativeClientPluginIntegrationsDetailsMetadataParam, GetKnativeClientPluginIntegrationsDetailsResponse200, GetKnativeClientPluginIntegrationsDetailsResponse404, GetKnativeClientPluginIntegrationsDetailsResponse500, GetKnativeClientPluginsVersionDetailsMetadataParam, GetKnativeClientPluginsVersionDetailsResponse200, GetKnativeClientPluginsVersionDetailsResponse404, GetKnativeClientPluginsVersionDetailsResponse500, GetKubeArmorPoliciesDetailsMetadataParam, GetKubeArmorPoliciesDetailsResponse200, GetKubeArmorPoliciesDetailsResponse404, GetKubeArmorPoliciesDetailsResponse500, GetKubeArmorPoliciesVersionDetailsMetadataParam, GetKubeArmorPoliciesVersionDetailsResponse200, GetKubeArmorPoliciesVersionDetailsResponse404, GetKubeArmorPoliciesVersionDetailsResponse500, GetKubectlPluginDetailsMetadataParam, GetKubectlPluginDetailsResponse200, GetKubectlPluginDetailsResponse404, GetKubectlPluginDetailsResponse500, GetKubectlPluginVersionDetailsMetadataParam, GetKubectlPluginVersionDetailsResponse200, GetKubectlPluginVersionDetailsResponse404, GetKubectlPluginVersionDetailsResponse500, GetKubewardenPoliciesDetailsMetadataParam, GetKubewardenPoliciesDetailsResponse200, GetKubewardenPoliciesDetailsResponse404, GetKubewardenPoliciesDetailsResponse500, GetKubewardenPoliciesVersionDetailsMetadataParam, GetKubewardenPoliciesVersionDetailsResponse200, GetKubewardenPoliciesVersionDetailsResponse404, GetKubewardenPoliciesVersionDetailsResponse500, GetKyvernoPoliciesDetailsMetadataParam, GetKyvernoPoliciesDetailsResponse200, GetKyvernoPoliciesDetailsResponse404, GetKyvernoPoliciesDetailsResponse500, GetKyvernoPoliciesVersionDetailsMetadataParam, GetKyvernoPoliciesVersionDetailsResponse200, GetKyvernoPoliciesVersionDetailsResponse404, GetKyvernoPoliciesVersionDetailsResponse500, GetMesheryDesignVersionDetailsMetadataParam, GetMesheryDesignVersionDetailsResponse200, GetMesheryDesignVersionDetailsResponse404, GetMesheryDesignVersionDetailsResponse500, GetMesheryDesignsDetailsMetadataParam, GetMesheryDesignsDetailsResponse200, GetMesheryDesignsDetailsResponse404, GetMesheryDesignsDetailsResponse500, GetNovaDumpResponse200, GetNovaDumpResponse500, GetOlmOperatorDetailsMetadataParam, GetOlmOperatorDetailsResponse200, GetOlmOperatorDetailsResponse404, GetOlmOperatorDetailsResponse500, GetOlmOperatorVersionDetailsMetadataParam, GetOlmOperatorVersionDetailsResponse200, GetOlmOperatorVersionDetailsResponse404, GetOlmOperatorVersionDetailsResponse500, GetOpaPoliciesDetailsMetadataParam, GetOpaPoliciesDetailsResponse200, GetOpaPoliciesDetailsResponse404, GetOpaPoliciesDetailsResponse500, GetOpaPoliciesVersionDetailsMetadataParam, GetOpaPoliciesVersionDetailsResponse200, GetOpaPoliciesVersionDetailsResponse404, GetOpaPoliciesVersionDetailsResponse500, GetOpencostPluginDetailsMetadataParam, GetOpencostPluginDetailsResponse200, GetOpencostPluginDetailsResponse404, GetOpencostPluginDetailsResponse500, GetOpencostPluginVersionDetailsMetadataParam, GetOpencostPluginVersionDetailsResponse200, GetOpencostPluginVersionDetailsResponse404, GetOpencostPluginVersionDetailsResponse500, GetOrganizationAuthPolicyMetadataParam, GetOrganizationAuthPolicyResponse200, GetOrganizationAuthPolicyResponse401, GetOrganizationAuthPolicyResponse403, GetOrganizationAuthPolicyResponse500, GetOrganizationMembersMetadataParam, GetOrganizationMembersResponse200, GetOrganizationMembersResponse401, GetOrganizationMembersResponse403, GetOrganizationMembersResponse500, GetOrganizationProfileMetadataParam, GetOrganizationProfileResponse200, GetOrganizationProfileResponse500, GetOrganizationWebhookDetailsMetadataParam, GetOrganizationWebhookDetailsResponse200, GetOrganizationWebhookDetailsResponse401, GetOrganizationWebhookDetailsResponse403, GetOrganizationWebhookDetailsResponse500, GetOrganizationWebhooksMetadataParam, GetOrganizationWebhooksResponse200, GetOrganizationWebhooksResponse401, GetOrganizationWebhooksResponse500, GetPackageChangelogMetadataParam, GetPackageChangelogResponse200, GetPackageChangelogResponse404, GetPackageChangelogResponse500, GetPackageSecurityReportMetadataParam, GetPackageSecurityReportResponse200, GetPackageSecurityReportResponse404, GetPackageSecurityReportResponse500, GetPackageStarsMetadataParam, GetPackageStarsResponse200, GetPackageStarsResponse500, GetPackageStatsResponse200, GetPackageStatsResponse500, GetPackageSummaryMetadataParam, GetPackageSummaryResponse200, GetPackageSummaryResponse404, GetPackageSummaryResponse500, GetPackageUserSubscriptionsMetadataParam, GetPackageUserSubscriptionsResponse200, GetPackageUserSubscriptionsResponse401, GetPackageUserSubscriptionsResponse500, GetPackageValuesSchemaMetadataParam, GetPackageValuesSchemaResponse200, GetPackageValuesSchemaResponse404, GetPackageValuesSchemaResponse500, GetPackageViewsMetadataParam, GetPackageViewsResponse200, GetPackageViewsResponse400, GetPackageViewsResponse500, GetProductionUsageMetadataParam, GetProductionUsageResponse200, GetProductionUsageResponse404, GetProductionUsageResponse500, GetRadiusRecipeDetailsMetadataParam, GetRadiusRecipeDetailsResponse200, GetRadiusRecipeDetailsResponse404, GetRadiusRecipeDetailsResponse500, GetRadiusRecipeVersionDetailsMetadataParam, GetRadiusRecipeVersionDetailsResponse200, GetRadiusRecipeVersionDetailsResponse404, GetRadiusRecipeVersionDetailsResponse500, GetRandomPackagesResponse200, GetRandomPackagesResponse500, GetStarredPackagesByUserMetadataParam, GetStarredPackagesByUserResponse200, GetStarredPackagesByUserResponse401, GetStarredPackagesByUserResponse500, GetTektonPipelineDetailsMetadataParam, GetTektonPipelineDetailsResponse200, GetTektonPipelineDetailsResponse404, GetTektonPipelineDetailsResponse500, GetTektonPipelineVersionDetailsMetadataParam, GetTektonPipelineVersionDetailsResponse200, GetTektonPipelineVersionDetailsResponse404, GetTektonPipelineVersionDetailsResponse500, GetTektonStepActionDetailsMetadataParam, GetTektonStepActionDetailsResponse200, GetTektonStepActionDetailsResponse404, GetTektonStepActionDetailsResponse500, GetTektonStepActionVersionDetailsMetadataParam, GetTektonStepActionVersionDetailsResponse200, GetTektonStepActionVersionDetailsResponse404, GetTektonStepActionVersionDetailsResponse500, GetTektonTaskDetailsMetadataParam, GetTektonTaskDetailsResponse200, GetTektonTaskDetailsResponse404, GetTektonTaskDetailsResponse500, GetTektonTaskVersionDetailsMetadataParam, GetTektonTaskVersionDetailsResponse200, GetTektonTaskVersionDetailsResponse404, GetTektonTaskVersionDetailsResponse500, GetTinkerbellActionsDetailsMetadataParam, GetTinkerbellActionsDetailsResponse200, GetTinkerbellActionsDetailsResponse404, GetTinkerbellActionsDetailsResponse500, GetTinkerbellActionsVersionDetailsMetadataParam, GetTinkerbellActionsVersionDetailsResponse200, GetTinkerbellActionsVersionDetailsResponse404, GetTinkerbellActionsVersionDetailsResponse500, GetUserOptOutEntriesMetadataParam, GetUserOptOutEntriesResponse200, GetUserOptOutEntriesResponse401, GetUserOptOutEntriesResponse500, GetUserOrganizationsMetadataParam, GetUserOrganizationsResponse200, GetUserOrganizationsResponse401, GetUserOrganizationsResponse500, GetUserProfileResponse200, GetUserProfileResponse401, GetUserProfileResponse500, GetUserSubscriptionsMetadataParam, GetUserSubscriptionsResponse200, GetUserSubscriptionsResponse401, GetUserSubscriptionsResponse500, GetUserWebhookDetailMetadataParam, GetUserWebhookDetailResponse200, GetUserWebhookDetailResponse401, GetUserWebhookDetailResponse500, GetUserWebhooksResponse200, GetUserWebhooksResponse401, GetUserWebhooksResponse500, RegisterUserBodyParam, RegisterUserResponse400, RegisterUserResponse500, ResetPasswordBodyParam, ResetPasswordCodeBodyParam, ResetPasswordCodeResponse400, ResetPasswordCodeResponse500, ResetPasswordResponse400, ResetPasswordResponse500, SearchPackagesMetadataParam, SearchPackagesResponse200, SearchPackagesResponse400, SearchPackagesResponse500, SearchRepositoriesMetadataParam, SearchRepositoriesResponse200, SearchRepositoriesResponse401, SearchRepositoriesResponse500, TogglePackageStarMetadataParam, TogglePackageStarResponse401, TogglePackageStarResponse500, TransferRepositoryOwnershipMetadataParam, TransferRepositoryOwnershipResponse401, TransferRepositoryOwnershipResponse403, TransferRepositoryOwnershipResponse500, TransferRepositoryOwnershipToOrganizationMetadataParam, TransferRepositoryOwnershipToOrganizationResponse401, TransferRepositoryOwnershipToOrganizationResponse403, TransferRepositoryOwnershipToOrganizationResponse500, TriggerWebhookTestBodyParam, TriggerWebhookTestResponse400, TriggerWebhookTestResponse401, TriggerWebhookTestResponse500, UpdateOrganizationAuthPolicyBodyParam, UpdateOrganizationAuthPolicyMetadataParam, UpdateOrganizationAuthPolicyResponse400, UpdateOrganizationAuthPolicyResponse401, UpdateOrganizationAuthPolicyResponse403, UpdateOrganizationAuthPolicyResponse500, UpdateOrganizationProfileBodyParam, UpdateOrganizationProfileMetadataParam, UpdateOrganizationProfileResponse400, UpdateOrganizationProfileResponse401, UpdateOrganizationProfileResponse403, UpdateOrganizationProfileResponse500, UpdateOrganizationRepositoryBodyParam, UpdateOrganizationRepositoryMetadataParam, UpdateOrganizationRepositoryResponse400, UpdateOrganizationRepositoryResponse401, UpdateOrganizationRepositoryResponse403, UpdateOrganizationRepositoryResponse500, UpdateOrganizationWebhookBodyParam, UpdateOrganizationWebhookMetadataParam, UpdateOrganizationWebhookResponse400, UpdateOrganizationWebhookResponse401, UpdateOrganizationWebhookResponse403, UpdateOrganizationWebhookResponse500, UpdateUserPasswordBodyParam, UpdateUserPasswordResponse400, UpdateUserPasswordResponse401, UpdateUserPasswordResponse500, UpdateUserProfileBodyParam, UpdateUserProfileResponse400, UpdateUserProfileResponse401, UpdateUserProfileResponse500, UpdateUserRepositoryBodyParam, UpdateUserRepositoryMetadataParam, UpdateUserRepositoryResponse400, UpdateUserRepositoryResponse401, UpdateUserRepositoryResponse403, UpdateUserRepositoryResponse500, UpdateUserWebhookBodyParam, UpdateUserWebhookMetadataParam, UpdateUserWebhookResponse400, UpdateUserWebhookResponse401, UpdateUserWebhookResponse500, VerifyEmailBodyParam, VerifyEmailResponse400, VerifyEmailResponse401, VerifyEmailResponse500, VerifyPasswordCodeBodyParam, VerifyPasswordCodeResponse400, VerifyPasswordCodeResponse500 } from './types';
