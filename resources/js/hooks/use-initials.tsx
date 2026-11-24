
import { useCallback } from 'react';

export type GetInitialsFn = (
    firstname?: string | null,
    lastname?: string | null
) => string;

function getInitial(name: string): string {
    return Array.from(name)[0] ?? '';
}

export function useInitials(): GetInitialsFn {
    return useCallback(
        (firstname, lastname): string => {
            const first = firstname?.trim() ?? '';
            const last = lastname?.trim() ?? '';

            const firstInitial = getInitial(first);
            const lastInitial = getInitial(last);

            return `${firstInitial}${lastInitial}`.toUpperCase();
        },
        []
    );
}
