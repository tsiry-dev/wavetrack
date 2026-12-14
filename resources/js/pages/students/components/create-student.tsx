
import { useEffect, useRef, useState, type ChangeEvent } from "react";

import InputError from "@/components/input-error";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";

import { Form } from "@inertiajs/react";
import {
    Info,
    Mail,
    User,
    Phone,
    ImagePlus,
    X,
} from "lucide-react";
import CreateStudentController from "@/actions/App/Http/Controllers/Students/CreateStudentController";
import { Wave } from "../../waves/types/wave";

type CreateStudentProps = {
    wave: Wave;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function CreateStudent({wave, onSuccess, onCancel}: CreateStudentProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const handleImageChange = (
        event: ChangeEvent<HTMLInputElement>,
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            event.target.value = "";
            return;
        }

        // if (file.size > 2 * 1024 * 1024) {
        //     event.target.value = "";
        //     return;
        // }

        setPreview(URL.createObjectURL(file));
    };

    const handleRemoveImage = () => {
        setPreview(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <Form
            {...CreateStudentController.form()}
            transform={(data) => ({
                ...data,
                waveId: wave.id
            })}
            resetOnSuccess
            disableWhileProcessing
            encType="multipart/form-data"
            onSuccess={() => {
                handleRemoveImage();
                 onSuccess?.();
            }}
            className="flex flex-col gap-6"
        >
            {({ processing, errors }) => (
                <>
                    {/* Information */}
                    <div className="flex gap-3 rounded-lg border border-blue-200 bg-blue-50 p-3 text-blue-900 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
                        <Info className="mt-0.5 size-4 shrink-0" />

                        <p className="text-md leading-relaxed">
                            <strong>Information :</strong> Un e-mail sera
                            envoyé à l'étudiant après son inscription afin
                            de lui permettre d'accéder à la plateforme
                            et de se connecter à son compte.
                        </p>
                    </div>

                    {/* Image */}
                    <div className="grid gap-3">
                        <Label htmlFor="image">
                            Photo de profil
                        </Label>

                        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed p-5">
                            <div className="relative">
                                {preview ? (
                                    <img
                                        src={preview}
                                        alt="Aperçu de la photo"
                                        className="size-24 rounded-full border object-cover shadow-sm"
                                    />
                                ) : (
                                    <div className="flex size-24 items-center justify-center rounded-full border bg-muted">
                                        <User className="size-10 text-muted-foreground" />
                                    </div>
                                )}

                                {preview && (
                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        disabled={processing}
                                        className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full border bg-background text-destructive shadow-sm transition-colors hover:bg-destructive hover:text-white"
                                        aria-label="Supprimer la photo"
                                    >
                                        <X className="size-4" />
                                    </button>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center justify-center gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={processing}
                                    onClick={() =>
                                        fileInputRef.current?.click()
                                    }
                                >
                                    <ImagePlus className="mr-2 size-4" />
                                    {preview
                                        ? "Changer la photo"
                                        : "Choisir une photo"}
                                </Button>

                                {preview && (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="text-destructive hover:text-destructive"
                                        disabled={processing}
                                        onClick={handleRemoveImage}
                                    >
                                        <X className="mr-2 size-4" />
                                        Supprimer
                                    </Button>
                                )}
                            </div>

                            <p className="text-center text-xs text-muted-foreground">
                                JPG, PNG ou WEBP · 2 Mo maximum
                            </p>

                            <Input
                                ref={fileInputRef}
                                id="image"
                                name="image"
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                className="hidden"
                                onChange={handleImageChange}
                                disabled={processing}
                            />
                        </div>

                        <InputError message={errors.image} />
                    </div>

                    {/* Firstname / Lastname */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="firstname">
                                Prénom
                            </Label>

                            <Input
                                id="firstname"
                                name="firstname"
                                placeholder="Ex : Jean"
                                autoComplete="given-name"
                                required
                                disabled={processing}
                            />

                            <InputError message={errors.firstname} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="lastname">
                                Nom
                            </Label>

                            <Input
                                id="lastname"
                                name="lastname"
                                placeholder="Ex : Rakoto"
                                autoComplete="family-name"
                                required
                                disabled={processing}
                            />

                            <InputError message={errors.lastname} />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="grid gap-2">
                        <Label htmlFor="email">
                            Adresse e-mail
                        </Label>

                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="etudiant@example.com"
                                className="pl-9"
                                autoComplete="email"
                                required
                                disabled={processing}
                            />
                        </div>

                        <InputError message={errors.email} />
                    </div>

                    {/* Phone */}
                    <div className="grid gap-2">
                        <Label htmlFor="phone">
                            Téléphone
                        </Label>

                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                            <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                placeholder="+261 34 00 000 00"
                                className="pl-9"
                                autoComplete="tel"
                                disabled={processing}
                            />
                        </div>

                        <InputError message={errors.phone} />
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={processing}
                            onClick={onCancel}
                        >
                            Annuler
                        </Button>

                        <Button
                            type="submit"
                            disabled={processing}
                        >
                            {processing && <Spinner />}
                            Ajouter l'étudiant
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
