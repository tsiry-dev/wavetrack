
import { useCallback, useRef, useState } from "react";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ConfirmOptions {
    title?: string;
    description?: string;
    confirmText?: string;
    cancelText?: string;
}

export function useConfirm() {
    const [open, setOpen] = useState(false);
    const [options, setOptions] = useState<ConfirmOptions>({});
    

    const resolveRef = useRef<((value: boolean) => void) | null>(null);

    const confirm = useCallback((config: ConfirmOptions = {}) => {
        setOptions(config);
        setOpen(true);

        return new Promise<boolean>((resolve) => {
            resolveRef.current = resolve;
        });
    }, []);

    const handleClose = (result: boolean) => {
        setOpen(false);
        resolveRef.current?.(result);
        resolveRef.current = null;
    };

    const ConfirmDialog = (
        <AlertDialog open={open} onOpenChange={(value) => {
            if (!value && open) {
                handleClose(false);
            }
        }}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        {options.title ?? "Êtes-vous sûr ?"}
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        {options.description ??
                            "Cette action est irréversible. Voulez-vous continuer ?"}
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel
                        onClick={() => handleClose(false)}
                    >
                        {options.cancelText ?? "Annuler"}
                    </AlertDialogCancel>

                    <AlertDialogAction
                        onClick={() => handleClose(true)}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                        {options.confirmText ?? "Confirmer"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );

    return {
        confirm,
        ConfirmDialog,
    };
}
