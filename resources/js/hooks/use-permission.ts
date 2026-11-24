import { usePage } from '@inertiajs/react';
import type { Auth } from '@/types';

const SUPER_ADMIN_ROLE = 'admin'; 

export function usePermissions() {
    const { auth } = usePage<{ auth: Auth }>().props;

    const roles = auth.roles ?? [];
    const permissions = auth.permissions ?? [];
    const isSuperAdmin = roles.includes(SUPER_ADMIN_ROLE);

    return {
        isSuperAdmin,
        hasAnyRole: (...wanted: string[]) =>
            isSuperAdmin || wanted.some((role) => roles.includes(role)),
        can: (permission: string) =>
            isSuperAdmin || permissions.includes(permission),
    };
}