
import type { ReactNode } from "react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogClose,
    type DialogSize,
    DialogTrigger,
} from "./dialog";

import { Button } from "./button";

interface ModalProps {
    triggerLabel: string;
    title: string;
    description?: string;
    size?: DialogSize;
    children: ReactNode;
    closeLabel?: string;
    icon?: ReactNode | null;
    buttonSize?: 'full' | null;
    variant?: "secondary" | "default" | "outline" | "destructive" | "ghost" | "link";
}

export default function Modal({
    triggerLabel,
    title,
    description,
    size = "md",
    children,
    closeLabel = "Annuler",
    icon = null,
    buttonSize = null,
    variant = "secondary"
}: ModalProps) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button size={"sm"} variant={variant} className={`${buttonSize && 'w-full flex justify-start'}`}>
                    {icon && (
                        <span className="size-4">
                            {icon}
                        </span>
                    )}
                    {triggerLabel}
                </Button>
            </DialogTrigger>

            <DialogContent size={size}>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>

                    {description && (
                        <DialogDescription>
                            {description}
                        </DialogDescription>
                    )}
                </DialogHeader>

                {children}

                <div className="flex justify-end">
                    <DialogClose asChild>
                        <Button variant="outline">
                            {closeLabel}
                        </Button>
                    </DialogClose>
                </div>
            </DialogContent>
        </Dialog>
    );
}
