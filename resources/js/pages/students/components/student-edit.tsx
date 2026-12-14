
import { Dispatch, SetStateAction, useEffect, useRef, useState, type ChangeEvent } from "react";
import { Form } from "@inertiajs/react";

import {
    Mail,
    User,
    Phone,
    ImagePlus,
    X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import InputError from "@/components/input-error";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { StatusType, StudentStatus, type Student } from "../types/student";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import UpdateStudentController from "@/actions/App/Http/Controllers/Students/UpdateStudentController";


interface StudentEditProps {
    selectedEditStudent: Student | null;
    setSelectedEditStudent: Dispatch<SetStateAction<Student|null>>
}

export default function StudentEdit({
    selectedEditStudent,
    setSelectedEditStudent,
}: StudentEditProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);


    useEffect(() => {
        setPreview(
            selectedEditStudent?.image
                ? `/storage/${selectedEditStudent.image}`
                : null
        );

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }, [selectedEditStudent?.id, selectedEditStudent?.image]);

    // Libérer les URL temporaires
    useEffect(() => {
        return () => {
            if (preview?.startsWith("blob:")) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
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

        setPreview(URL.createObjectURL(file));
    };

    const handleRemoveImage = () => {
        setPreview(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    if (!selectedEditStudent) return null;

    return (
        <Dialog
            open={!!selectedEditStudent}
            onOpenChange={(open) =>
                !open && setSelectedEditStudent(null)
            }
        >
            <DialogContent size="lg">
                <DialogHeader>
                    <DialogTitle>
                        Modification du profil de l'étudiant
                    </DialogTitle>

                    <DialogDescription>
                        Modifiez les informations personnelles de cet étudiant.
                    </DialogDescription>
                </DialogHeader>

                <Form
                    {...UpdateStudentController.form(selectedEditStudent.id)}
                    key={selectedEditStudent.id}
                    method="put"
                    encType="multipart/form-data"
                    disableWhileProcessing
                    className="flex flex-col gap-6"
                    onSuccess={() => {
                        setSelectedEditStudent(null);
                    }}
                >
                    {({ processing, errors }) => (
                        <>
                            {/* Photo de profil */}
                            <div className="grid gap-3">
                                <Label htmlFor="image">
                                    Photo de profil
                                </Label>

                                <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed p-5">
                                    <div className="relative">
                                        {preview ? (
                                            <img
                                                src={preview}
                                                alt="Photo de profil"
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
                                                className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full border bg-background text-destructive shadow-sm hover:bg-destructive hover:text-white"
                                            >
                                                <X className="size-4" />
                                            </button>
                                        )}
                                    </div>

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
                                        Changer la photo
                                    </Button>

                                    <p className="text-center text-xs text-muted-foreground">
                                        JPG, PNG ou WEBP · 5 Mo maximum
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

                            {/* Prénom et nom */}
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="firstname">
                                        Prénom
                                    </Label>

                                    <Input
                                        id="firstname"
                                        name="firstname"
                                        defaultValue={selectedEditStudent.firstname ?? ""}
                                        placeholder="Ex : Jean"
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
                                        defaultValue={selectedEditStudent.lastname ?? ""}
                                        placeholder="Ex : Rakoto"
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
                                        defaultValue={selectedEditStudent.email ?? ""}
                                        placeholder="etudiant@example.com"
                                        className="pl-9"
                                        required
                                        disabled={processing}
                                    />
                                </div>

                                <InputError message={errors.email} />
                            </div>

                            {/* Téléphone */}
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
                                        defaultValue={selectedEditStudent.phone ?? ""}
                                        placeholder="+261 34 00 000 00"
                                        className="pl-9"
                                        disabled={processing}
                                    />
                                </div>

                                <InputError message={errors.phone} />
                            </div>

                              {/* Status  */}
                            <div className="grid gap-2">
                                <Label htmlFor="status">Statut de l'étudiant</Label>

                                <Select
                                    name="status"
                                    defaultValue={selectedEditStudent.status}
                                    disabled={processing}
                                >
                                    <SelectTrigger id="status" className="w-full">
                                        <SelectValue placeholder="Sélectionner un statut" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {Object.values(StatusType).map((status) => (
                                            <SelectItem key={status} value={status}>
                                                {status}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <InputError message={errors.status} />
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={processing}
                                    onClick={() =>
                                        setSelectedEditStudent(null)
                                    }
                                >
                                    Annuler
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                >
                                    {processing && <Spinner />}
                                    Enregistrer les modifications
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
