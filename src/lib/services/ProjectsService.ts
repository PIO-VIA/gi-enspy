/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { APIResponse_bool_ } from '../models/APIResponse_bool_';
import type { APIResponse_List_ProjectResponse__ } from '../models/APIResponse_List_ProjectResponse__';
import type { APIResponse_ProjectResponse_ } from '../models/APIResponse_ProjectResponse_';
import type { ProjectCreate } from '../models/ProjectCreate';
import type { ProjectUpdate } from '../models/ProjectUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProjectsService {
    /**
     * List Projects
     * List all projects
     * @returns APIResponse_List_ProjectResponse__ Successful Response
     * @throws ApiError
     */
    public static listProjectsApiProjectsGet(): CancelablePromise<APIResponse_List_ProjectResponse__> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/projects/',
        });
    }
    /**
     * Create Project
     * Create a new project (Admin only)
     * @param requestBody
     * @returns APIResponse_ProjectResponse_ Successful Response
     * @throws ApiError
     */
    public static createProjectApiProjectsPost(
        requestBody: ProjectCreate,
    ): CancelablePromise<APIResponse_ProjectResponse_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/projects/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Project
     * Get project by ID
     * @param id
     * @returns APIResponse_ProjectResponse_ Successful Response
     * @throws ApiError
     */
    public static getProjectApiProjectsIdGet(
        id: number,
    ): CancelablePromise<APIResponse_ProjectResponse_> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/projects/{id}',
            path: {
                'id': id,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Project
     * Update a project (Admin only)
     * @param id
     * @param requestBody
     * @returns APIResponse_ProjectResponse_ Successful Response
     * @throws ApiError
     */
    public static updateProjectApiProjectsIdPatch(
        id: number,
        requestBody: ProjectUpdate,
    ): CancelablePromise<APIResponse_ProjectResponse_> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/projects/{id}',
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
     * Delete Project
     * Delete a project (Admin only)
     * @param id
     * @returns APIResponse_bool_ Successful Response
     * @throws ApiError
     */
    public static deleteProjectApiProjectsIdDelete(
        id: number,
    ): CancelablePromise<APIResponse_bool_> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/projects/{id}',
            path: {
                'id': id,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
