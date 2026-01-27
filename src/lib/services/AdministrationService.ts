/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { APIResponse_bool_ } from '../models/APIResponse_bool_';
import type { APIResponse_List_UserResponse__ } from '../models/APIResponse_List_UserResponse__';
import type { APIResponse_UserResponse_ } from '../models/APIResponse_UserResponse_';
import type { UserCreate } from '../models/UserCreate';
import type { UserUpdate } from '../models/UserUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AdministrationService {
    /**
     * Setup Super Admin
     * One-time setup for the Super Admin.
     * Can only be called if no Super Admin exists in the database.
     * @param requestBody
     * @returns APIResponse_UserResponse_ Successful Response
     * @throws ApiError
     */
    public static setupSuperAdminApiAdminsSetupSuperAdminPost(
        requestBody: UserCreate,
    ): CancelablePromise<APIResponse_UserResponse_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/admins/setup-super-admin',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * List Admins
     * List all admin accounts (Super Admin only)
     * @returns APIResponse_List_UserResponse__ Successful Response
     * @throws ApiError
     */
    public static listAdminsApiAdminsGet(): CancelablePromise<APIResponse_List_UserResponse__> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admins/',
        });
    }
    /**
     * Create Admin
     * Create a new admin account (Super Admin only)
     * @param requestBody
     * @returns APIResponse_UserResponse_ Successful Response
     * @throws ApiError
     */
    public static createAdminApiAdminsPost(
        requestBody: UserCreate,
    ): CancelablePromise<APIResponse_UserResponse_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/admins/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Admin
     * Update an admin account (Super Admin only)
     * @param adminId
     * @param requestBody
     * @returns APIResponse_UserResponse_ Successful Response
     * @throws ApiError
     */
    public static updateAdminApiAdminsAdminIdPatch(
        adminId: number,
        requestBody: UserUpdate,
    ): CancelablePromise<APIResponse_UserResponse_> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/admins/{admin_id}',
            path: {
                'admin_id': adminId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Delete Admin
     * Delete an admin account (Super Admin only)
     * @param adminId
     * @returns APIResponse_bool_ Successful Response
     * @throws ApiError
     */
    public static deleteAdminApiAdminsAdminIdDelete(
        adminId: number,
    ): CancelablePromise<APIResponse_bool_> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/admins/{admin_id}',
            path: {
                'admin_id': adminId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
