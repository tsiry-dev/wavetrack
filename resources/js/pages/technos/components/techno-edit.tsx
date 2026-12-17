
import { useEffect, useState } from "react";
import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import { ImagePlus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Techno } from "../types/type";

interface Props {
    techno: Techno | null;
    onClose: () => void;
}

export default function TechnoEdit({ techno, onClose }: Props) {
    const [preview, setPreview] = useState<string | null>(null);
    const [fileKey, setFileKey] = useState(0);

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm({
        title: "",
        description: "",
        logo: null as File | null,
        _method: "PUT",
    });

    useEffect(() => {
        if (!techno) return;

        setData({
            title: techno.title,
            description: techno.description,
            logo: null,
            _method: "PUT",
        });

        setPreview(null);
        clearErrors();
        setFileKey((prev) => prev + 1);

    }, [techno?.id]);

    // Nettoyage de l'URL de prévisualisation
    useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const closeForm = () => {
        reset();
        clearErrors();
        setPreview(null);
        setFileKey((prev) => prev + 1);
        onClose();
    };

    const handleLogoChange = (file?: File) => {
        if (!file) return;

        setData("logo", file);
        setPreview(URL.createObjectURL(file));
    };

    const removeLogo = () => {
        setData("logo", null);
        setPreview(null);
        setFileKey((prev) => prev + 1);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!techno || processing) return;

        post(route("technos.update", techno.id), {
            forceFormData: true,
            preserveScroll: true,

            onSuccess: () => {
                closeForm();
            },

            onError: (errors) => {
                console.error("Erreurs de validation :", errors);
            },
        });
    };

    return (
        <Dialog
            open={!!techno}
            onOpenChange={(open) => {
                if (!open && !processing) closeForm();
            }}
        >
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Modifier la technologie</DialogTitle>
                    <DialogDescription>
                        Modifiez les informations de cette technologie.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Logo */}
                    <div className="space-y-2">
                        <Label htmlFor="edit-logo">Logo</Label>

                        <div className="rounded-lg border border-dashed p-6">
                            <div className="flex flex-col items-center gap-3">
                                {preview ? (
                                    <div className="relative">
                                        <img
                                            src={preview}
                                            alt="Aperçu"
                                            className="size-20 rounded-lg object-contain"
                                        />

                                        <button
                                            type="button"
                                            onClick={removeLogo}
                                            className="absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-white"
                                        >
                                            <X className="size-3" />
                                        </button>
                                    </div>
                                ) : techno?.logo ? (
                                    <img
                                        src={`/storage/${techno.logo}`}
                                        alt={techno.title}
                                        className="size-20 object-contain"
                                    />
                                ) : (
                                    <ImagePlus className="size-8 text-muted-foreground" />
                                )}

                                <Label
                                    htmlFor="edit-logo"
                                    className="cursor-pointer text-sm font-medium"
                                >
                                    Cliquez pour remplacer le logo
                                </Label>

                                <input
                                    key={fileKey}
                                    id="edit-logo"
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    className="hidden"
                                    onChange={(e) =>
                                        handleLogoChange(e.target.files?.[0])
                                    }
                                />
                            </div>
                        </div>

                        {errors.logo && (
                            <p className="text-sm text-destructive">
                                {errors.logo}
                            </p>
                        )}
                    </div>

                    {/* Nom */}
                    <div className="space-y-2">
                        <Label htmlFor="edit-title">Nom</Label>

                        <Input
                            id="edit-title"
                            value={data.title}
                            onChange={(e) =>
                                setData("title", e.target.value)
                            }
                        />

                        {errors.title && (
                            <p className="text-sm text-destructive">
                                {errors.title}
                            </p>
                        )}
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <Label htmlFor="edit-description">
                            Description
                        </Label>

                        <Textarea
                            id="edit-description"
                            rows={4}
                            value={data.description}
                            onChange={(e) =>
                                setData("description", e.target.value)
                            }
                        />

                        {errors.description && (
                            <p className="text-sm text-destructive">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={closeForm}
                            disabled={processing}
                        >
                            Annuler
                        </Button>

                        <Button type="submit" disabled={processing}>
                            {processing ? "Modification..." : "Enregistrer"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
