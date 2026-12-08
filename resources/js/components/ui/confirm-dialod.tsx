
import { ReactNode } from 'react'
import { AlertDialog } from 'radix-ui'
import { Button } from '@/components/ui/button'

type ConfirmDialogProps = {
    title: string
    description: ReactNode
    onConfirm: () => void
    trigger: ReactNode
    confirmText?: string
    cancelText?: string
    variant?: 'default' | 'destructive' | null
}

export default function ConfirmDialog({
    title,
    description,
    onConfirm,
    trigger,
    confirmText = 'Confirmer',
    cancelText = 'Annuler',
    variant = 'destructive',
}: ConfirmDialogProps) {
    return (
        <AlertDialog.AlertDialog>
            <AlertDialog.AlertDialogTrigger asChild>
                {trigger}
            </AlertDialog.AlertDialogTrigger>

            <AlertDialog.AlertDialogPortal>
                <AlertDialog.AlertDialogOverlay className="fixed inset-0 z-50 bg-black/50" />

                <AlertDialog.AlertDialogContent className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-background p-6 shadow-lg">
                    <AlertDialog.AlertDialogTitle className="text-lg font-semibold">
                        {title}
                    </AlertDialog.AlertDialogTitle>

                    <AlertDialog.AlertDialogDescription className="mt-2 text-sm text-muted-foreground">
                        {description}
                    </AlertDialog.AlertDialogDescription>

                    <div className="mt-6 flex justify-end gap-2">
                        <AlertDialog.AlertDialogCancel asChild>
                            <Button type="button" variant="outline">
                                {cancelText}
                            </Button>
                        </AlertDialog.AlertDialogCancel>

                        <AlertDialog.AlertDialogAction asChild>
                            <Button
                                type="button"
                                variant={variant}
                                onClick={onConfirm}
                            >
                                {confirmText}
                            </Button>
                        </AlertDialog.AlertDialogAction>
                    </div>
                </AlertDialog.AlertDialogContent>
            </AlertDialog.AlertDialogPortal>
        </AlertDialog.AlertDialog>
    )
}
