/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { APIResponse_FAQResponse_ } from '../models/APIResponse_FAQResponse_';
import type { APIResponse_GalleryResponse_ } from '../models/APIResponse_GalleryResponse_';
import type { APIResponse_List_FAQResponse__ } from '../models/APIResponse_List_FAQResponse__';
import type { APIResponse_List_GalleryResponse__ } from '../models/APIResponse_List_GalleryResponse__';
import type { APIResponse_List_ResourceResponse__ } from '../models/APIResponse_List_ResourceResponse__';
import type { APIResponse_ResourceResponse_ } from '../models/APIResponse_ResourceResponse_';
import type { FAQCreate } from '../models/FAQCreate';
import type { GalleryCreate } from '../models/GalleryCreate';
import type { ResourceCreate } from '../models/ResourceCreate';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ContentManagementService {
    /**
     * List Resources
     * @returns APIResponse_List_ResourceResponse__ Successful Response
     * @throws ApiError
     */
    public static listResourcesApiContentResourcesGet(): CancelablePromise<APIResponse_List_ResourceResponse__> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/content/resources',
        });
    }
    /**
     * Create Resource
     * @param requestBody
     * @returns APIResponse_ResourceResponse_ Successful Response
     * @throws ApiError
     */
    public static createResourceApiContentResourcesPost(
        requestBody: ResourceCreate,
    ): CancelablePromise<APIResponse_ResourceResponse_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/content/resources',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * List Faqs
     * @returns APIResponse_List_FAQResponse__ Successful Response
     * @throws ApiError
     */
    public static listFaqsApiContentFaqsGet(): CancelablePromise<APIResponse_List_FAQResponse__> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/content/faqs',
        });
    }
    /**
     * Create Faq
     * @param requestBody
     * @returns APIResponse_FAQResponse_ Successful Response
     * @throws ApiError
     */
    public static createFaqApiContentFaqsPost(
        requestBody: FAQCreate,
    ): CancelablePromise<APIResponse_FAQResponse_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/content/faqs',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * List Gallery
     * @returns APIResponse_List_GalleryResponse__ Successful Response
     * @throws ApiError
     */
    public static listGalleryApiContentGalleryGet(): CancelablePromise<APIResponse_List_GalleryResponse__> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/content/gallery',
        });
    }
    /**
     * Create Gallery Image
     * @param requestBody
     * @returns APIResponse_GalleryResponse_ Successful Response
     * @throws ApiError
     */
    public static createGalleryImageApiContentGalleryPost(
        requestBody: GalleryCreate,
    ): CancelablePromise<APIResponse_GalleryResponse_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/content/gallery',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
