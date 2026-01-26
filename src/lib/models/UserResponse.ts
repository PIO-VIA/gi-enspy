/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserRole } from './UserRole';
export type UserResponse = {
    full_name: string;
    email: string;
    role?: UserRole;
    id: number;
    is_active: boolean;
    last_login?: (string | null);
    created_at: string;
};

