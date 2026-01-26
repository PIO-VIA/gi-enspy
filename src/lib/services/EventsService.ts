/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { APIResponse_bool_ } from '../models/APIResponse_bool_';
import type { APIResponse_EventResponse_ } from '../models/APIResponse_EventResponse_';
import type { APIResponse_List_EventResponse__ } from '../models/APIResponse_List_EventResponse__';
import type { EventCreate } from '../models/EventCreate';
import type { EventUpdate } from '../models/EventUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EventsService {
    /**
     * List Events
     * List all events
     * @returns APIResponse_List_EventResponse__ Successful Response
     * @throws ApiError
     */
    public static listEventsApiEventsGet(): CancelablePromise<APIResponse_List_EventResponse__> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/events/',
        });
    }
    /**
     * Create Event
     * Create a new event (Admin only)
     * @param requestBody
     * @returns APIResponse_EventResponse_ Successful Response
     * @throws ApiError
     */
    public static createEventApiEventsPost(
        requestBody: EventCreate,
    ): CancelablePromise<APIResponse_EventResponse_> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/events/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Event
     * Get event by ID
     * @param id
     * @returns APIResponse_EventResponse_ Successful Response
     * @throws ApiError
     */
    public static getEventApiEventsIdGet(
        id: number,
    ): CancelablePromise<APIResponse_EventResponse_> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/events/{id}',
            path: {
                'id': id,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Event
     * Update an event (Admin only)
     * @param id
     * @param requestBody
     * @returns APIResponse_EventResponse_ Successful Response
     * @throws ApiError
     */
    public static updateEventApiEventsIdPatch(
        id: number,
        requestBody: EventUpdate,
    ): CancelablePromise<APIResponse_EventResponse_> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/events/{id}',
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
     * Delete Event
     * Delete an event (Admin only)
     * @param id
     * @returns APIResponse_bool_ Successful Response
     * @throws ApiError
     */
    public static deleteEventApiEventsIdDelete(
        id: number,
    ): CancelablePromise<APIResponse_bool_> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/events/{id}',
            path: {
                'id': id,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
