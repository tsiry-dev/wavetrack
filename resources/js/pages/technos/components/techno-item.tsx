
import { useState } from "react";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";

import {
    Code2,
    MoreHorizontal,
    Pencil,
    Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

import { Techno } from "../types/type";

interface TechnoProps {
    techno: Techno;
    setEditingTechno: React.Dispatch<
        React.SetStateAction<Techno | null>
    >;
}

export default function TechnoItem({
    techno,
    setEditingTechno,
}: TechnoProps) {
    const [openDelete, setOpenDelete] = useState(false);
    const [processing, setProcessing] = useState(false);

    const handleDelete = () => {
        if (processing) return;

        setProcessing(true);

        router.delete(route("technos.delete", techno.id), {
            preserveScroll: true,

            onSuccess: () => {
                setOpenDelete(false);
            },

            onFinish: () => {
                setProcessing(false);
            },
        });
    };

    return (
        <>
            <div className="flex items-start gap-3 rounded-xl border bg-card p-5 transition hover:shadow-md">
                <div className="min-w-0 flex-1">
                    <div className="flex size-14 items-center justify-center rounded-xl bg-muted">
                        {techno.logo ? (
                            <img
                                src={`/storage/${techno.logo}`}
                                alt={techno.title}
                                className="size-10 object-contain"
                            />
                        ) : (
                            <Code2 className="size-7 text-muted-foreground" />
                        )}
                    </div>

                    <h3 className="mt-3 font-semibold">
                        {techno.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                        {techno.description}
                    </p>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 shrink-0"
                        >
                            <MoreHorizontal className="size-4" />
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                        <DropdownMenuItem
                            onClick={() => setEditingTechno(techno)}
                        >
                            <Pencil className="mr-2 size-4" />
                            Modifier
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            onSelect={(e) => {
                                e.preventDefault();
                                setOpenDelete(true);
                            }}
                            className="text-destructive focus:text-destructive"
                        >
                            <Trash2 className="mr-2 size-4" />
                            Supprimer
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Confirmation de suppression */}
            <AlertDialog
                open={openDelete}
                onOpenChange={setOpenDelete}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Supprimer cette technologie ?
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            Voulez-vous vraiment supprimer{" "}
                            <strong>{techno.title}</strong> ?
                            Cette action est irréversible.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={processing}>
                            Annuler
                        </AlertDialogCancel>

                        <AlertDialogAction
                            onClick={handleDelete}
                            disabled={processing}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            {processing ? "Suppression..." : "Supprimer"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
