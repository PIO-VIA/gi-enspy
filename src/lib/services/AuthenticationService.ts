/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { APIResponse_Token_ } from '../models/APIResponse_Token_';
import type { APIResponse_UserResponse_ } from '../models/APIResponse_UserResponse_';
import type { UserLogin } from '../models/UserLogin';
import type { UserUpdate } from '../models/UserUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthenticationService {
    /**
     * Login
     * Authenticate user and return JWT
     * @param requestBody
     * @returns APIResponse_Token_ Successful Response
     * @throws ApiError
     */
    public static loginApiAuthLoginPost(
        requestBody: UserLogin,
    ): CancelablePromise<APIResponse_Token_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/login',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Refresh Token
     * Refresh JWT token
     * @returns APIResponse_Token_ Successful Response
     * @throws ApiError
     */
    public static refreshTokenApiAuthRefreshPost(): CancelablePromise<APIResponse_Token_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/refresh',
        });
    }
    /**
     * Get Me
     * Get current user info
     * @returns APIResponse_UserResponse_ Successful Response
     * @throws ApiError
     */
    public static getMeApiAuthMeGet(): CancelablePromise<APIResponse_UserResponse_> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/auth/me',
        });
    }
    /**
     * Update Me
     * Update own profile (name, email, password)
     * @param requestBody
     * @returns APIResponse_UserResponse_ Successful Response
     * @throws ApiError
     */
    public static updateMeApiAuthMePatch(
        requestBody: UserUpdate,
    ): CancelablePromise<APIResponse_UserResponse_> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/auth/me',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
