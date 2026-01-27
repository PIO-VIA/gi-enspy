/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { APIResponse_dict_ } from '../models/APIResponse_dict_';
import type { APIResponse_List_MandateResponse__ } from '../models/APIResponse_List_MandateResponse__';
import type { APIResponse_List_MemberResponse__ } from '../models/APIResponse_List_MemberResponse__';
import type { APIResponse_MandateResponse_ } from '../models/APIResponse_MandateResponse_';
import type { APIResponse_MemberResponse_ } from '../models/APIResponse_MemberResponse_';
import type { APIResponse_NoneType_ } from '../models/APIResponse_NoneType_';
import type { MandateCreate } from '../models/MandateCreate';
import type { MandateUpdate } from '../models/MandateUpdate';
import type { MemberCreate } from '../models/MemberCreate';
import type { MemberUpdate } from '../models/MemberUpdate';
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
     * Get Mandate
     * Get a specific mandate by ID
     * @param id
     * @returns APIResponse_MandateResponse_ Successful Response
     * @throws ApiError
     */
    public static getMandateApiMandatesIdGet(
        id: number,
    ): CancelablePromise<APIResponse_MandateResponse_> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/mandates/{id}',
            path: {
                'id': id,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Mandate
     * Update a mandate (Admin only)
     * @param id
     * @param requestBody
     * @returns APIResponse_MandateResponse_ Successful Response
     * @throws ApiError
     */
    public static updateMandateApiMandatesIdPatch(
        id: number,
        requestBody: MandateUpdate,
    ): CancelablePromise<APIResponse_MandateResponse_> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/mandates/{id}',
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
    /**
     * List Mandate Members
     * List all members of a specific mandate
     * @param id
     * @returns APIResponse_List_MemberResponse__ Successful Response
     * @throws ApiError
     */
    public static listMandateMembersApiMandatesIdMembersGet(
        id: number,
    ): CancelablePromise<APIResponse_List_MemberResponse__> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/mandates/{id}/members',
            path: {
                'id': id,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Member
     * Update a member's information (Admin only)
     * @param memberId
     * @param requestBody
     * @returns APIResponse_MemberResponse_ Successful Response
     * @throws ApiError
     */
    public static updateMemberApiMandatesMembersMemberIdPatch(
        memberId: number,
        requestBody: MemberUpdate,
    ): CancelablePromise<APIResponse_MemberResponse_> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/mandates/members/{member_id}',
            path: {
                'member_id': memberId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Delete Member
     * Remove a member from a mandate (Admin only)
     * @param memberId
     * @returns APIResponse_NoneType_ Successful Response
     * @throws ApiError
     */
    public static deleteMemberApiMandatesMembersMemberIdDelete(
        memberId: number,
    ): CancelablePromise<APIResponse_NoneType_> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/mandates/members/{member_id}',
            path: {
                'member_id': memberId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
