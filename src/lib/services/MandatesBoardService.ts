/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { APIResponse_dict_ } from '../models/APIResponse_dict_';
import type { APIResponse_List_MandateResponse__ } from '../models/APIResponse_List_MandateResponse__';
import type { APIResponse_MandateResponse_ } from '../models/APIResponse_MandateResponse_';
import type { APIResponse_MemberResponse_ } from '../models/APIResponse_MemberResponse_';
import type { MandateCreate } from '../models/MandateCreate';
import type { MemberCreate } from '../models/MemberCreate';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class MandatesBoardService {
    /**
     * List Mandates
     * List all mandates
     * @returns APIResponse_List_MandateResponse__ Successful Response
     * @throws ApiError
     */
    public static listMandatesApiMandatesGet(): CancelablePromise<APIResponse_List_MandateResponse__> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/mandates/',
        });
    }
    /**
     * Create Mandate
     * Create a new mandate (Admin only)
     * @param requestBody
     * @returns APIResponse_MandateResponse_ Successful Response
     * @throws ApiError
     */
    public static createMandateApiMandatesPost(
        requestBody: MandateCreate,
    ): CancelablePromise<APIResponse_MandateResponse_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/mandates/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Active Mandate
     * Get the active mandate and its members
     * @returns APIResponse_dict_ Successful Response
     * @throws ApiError
     */
    public static getActiveMandateApiMandatesActiveGet(): CancelablePromise<APIResponse_dict_> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/mandates/active',
        });
    }
    /**
     * Add Member
     * Add a member to a mandate (Admin only)
     * @param id
     * @param requestBody
     * @returns APIResponse_MemberResponse_ Successful Response
     * @throws ApiError
     */
    public static addMemberApiMandatesIdMembersPost(
        id: number,
        requestBody: MemberCreate,
    ): CancelablePromise<APIResponse_MemberResponse_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/mandates/{id}/members',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
