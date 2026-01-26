/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { APIResponse_bool_ } from '../models/APIResponse_bool_';
import type { APIResponse_FormationResponse_ } from '../models/APIResponse_FormationResponse_';
import type { APIResponse_List_FormationResponse__ } from '../models/APIResponse_List_FormationResponse__';
import type { FormationCreate } from '../models/FormationCreate';
import type { FormationUpdate } from '../models/FormationUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TrainingsService {
    /**
     * List Formations
     * List all trainings
     * @returns APIResponse_List_FormationResponse__ Successful Response
     * @throws ApiError
     */
    public static listFormationsApiFormationsGet(): CancelablePromise<APIResponse_List_FormationResponse__> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/formations/',
        });
    }
    /**
     * Create Formation
     * Create a new training (Admin only)
     * @param requestBody
     * @returns APIResponse_FormationResponse_ Successful Response
     * @throws ApiError
     */
    public static createFormationApiFormationsPost(
        requestBody: FormationCreate,
    ): CancelablePromise<APIResponse_FormationResponse_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/formations/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Formation
     * Get training by ID
     * @param id
     * @returns APIResponse_FormationResponse_ Successful Response
     * @throws ApiError
     */
    public static getFormationApiFormationsIdGet(
        id: number,
    ): CancelablePromise<APIResponse_FormationResponse_> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/formations/{id}',
            path: {
                'id': id,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Formation
     * Update a training (Admin only)
     * @param id
     * @param requestBody
     * @returns APIResponse_FormationResponse_ Successful Response
     * @throws ApiError
     */
    public static updateFormationApiFormationsIdPatch(
        id: number,
        requestBody: FormationUpdate,
    ): CancelablePromise<APIResponse_FormationResponse_> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/formations/{id}',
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
     * Delete Formation
     * Delete a training (Admin only)
     * @param id
     * @returns APIResponse_bool_ Successful Response
     * @throws ApiError
     */
    public static deleteFormationApiFormationsIdDelete(
        id: number,
    ): CancelablePromise<APIResponse_bool_> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/formations/{id}',
            path: {
                'id': id,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
