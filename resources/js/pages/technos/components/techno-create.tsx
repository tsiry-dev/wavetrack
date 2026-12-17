
import { useState } from "react";
import { useForm } from "@inertiajs/react";
import { ImagePlus, Plus, X } from "lucide-react";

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
    DialogTrigger,
} from "@/components/ui/dialog";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { route } from "ziggy-js";
import { Student } from "../types/type";



interface Props {
    students: Student[];
    isAdmin: boolean;
}

export default function TechnoCreate({
    students,
    isAdmin,
}: Props) {
    const [open, setOpen] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        student_id: "",
        title: "",
        description: "",
        logo: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post(route("technos.create"), {
            forceFormData: true,
            preserveScroll: true,

            onSuccess: () => {
                reset();
                setPreview(null);
                setOpen(false);
            },
            onError: (errors) => {
                console.log(errors);
                
            }
        });
    };

    const handleLogoChange = (file?: File) => {
        if (!file) return;

        setData("logo", file);

        setPreview(URL.createObjectURL(file));
    };

    const removeLogo = () => {
        setData("logo", null);
        setPreview(null);
    };

    return (
        <Dialog open={open} onOpenChange={(value) => {
            setOpen(value);
            if(!value) {
                reset();
                setPreview(null);
            }
        }}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 size-4" />
                    Ajouter une technologie
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Nouvelle technologie</DialogTitle>

                    <DialogDescription>
                        Ajoutez une technologie à votre espace.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {isAdmin && (
                        <div className="space-y-2">
                            <Label>Étudiant</Label>

                            <Select
                                value={data.student_id}
                                onValueChange={(value) =>
                                    setData("student_id", value)
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionner un étudiant" />
                                </SelectTrigger>

                                <SelectContent>
                                    {students.map((student) => (
                                        <SelectItem
                                            key={student.id}
                                            value={String(student.id)}
                                        >
                                            {student.firstname} {student.lastname}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {errors.student_id && (
                                <p className="text-sm text-destructive">
                                    {errors.student_id}
                                </p>
                            )}
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label>Logo</Label>

                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed p-6 transition hover:bg-muted/50">
                            {preview ? (
                                <div className="relative">
                                    <img
                                        src={preview}
                                        alt="Aperçu du logo"
                                        className="size-20 rounded-lg object-contain"
                                    />

                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            removeLogo();
                                        }}
                                        className="absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-white"
                                    >
                                        <X className="size-3" />
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <ImagePlus className="mb-2 size-8 text-muted-foreground" />

                                    <span className="text-sm font-medium">
                                        Cliquez pour ajouter un logo
                                    </span>

                                    <span className="text-xs text-muted-foreground">
                                        PNG, JPG ou WEBP (2 Mo max)
                                    </span>
                                </>
                            )}

                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                className="hidden"
                                onChange={(e) =>
                                    handleLogoChange(e.target.files?.[0])
                                }
                            />
                        </label>

                        {errors.logo && (
                            <p className="text-sm text-destructive">
                                {errors.logo}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="title">Nom</Label>

                        <Input
                            id="title"
                            placeholder="Ex : Laravel, React, Vue.js..."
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

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>

                        <Textarea
                            id="description"
                            placeholder="Décrivez cette technologie..."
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

                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                        >
                            Annuler
                        </Button>

                        <Button type="submit" disabled={processing}>
                            {processing
                                ? "Enregistrement..."
                                : "Créer la technologie"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
