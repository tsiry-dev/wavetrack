import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';

export function useInertiaLoading(delay = 150) {
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        let timeout: number | undefined;

        // Le délai évite un flash du skeleton quand le serveur répond vite
        const removeStart = router.on('start', () => {
            timeout = window.setTimeout(() => setIsLoading(true), delay);
        });

        const removeFinish = router.on('finish', () => {
            window.clearTimeout(timeout);
            setIsLoading(false);
        });

        return () => {
            window.clearTimeout(timeout);
            removeStart();
            removeFinish();
        };
    }, [delay]);

    return isLoading;
}