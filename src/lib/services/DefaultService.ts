/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { APIResponse_dict_ } from '../models/APIResponse_dict_';
import type { APIResponse_str_ } from '../models/APIResponse_str_';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DefaultService {
    /**
     * Root
     * @returns APIResponse_dict_ Successful Response
     * @throws ApiError
     */
    public static rootGet(): CancelablePromise<APIResponse_dict_> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/',
        });
    }
    /**
     * Health Check
     * @returns APIResponse_str_ Successful Response
     * @throws ApiError
     */
    public static healthCheckHealthGet(): CancelablePromise<APIResponse_str_> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health',
        });
    }
}
