import StoreWaveController from "@/actions/App/Http/Controllers/Waves/StoreWaveController";
import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import DatePicker from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Form } from "@inertiajs/react";


type WaveCreateProps = {
    categories: any;
}

export default function WaveCreate({ categories }: WaveCreateProps) {
    return (
        <Form
            {...StoreWaveController.form()}
            resetOnSuccess
            disableWhileProcessing
            className="flex flex-col gap-6"
        >
            {({ processing, errors }) => (
                <>
                    {/* Titre */}
                    <div className="grid gap-2">
                        <Label htmlFor="title">Titre de la vague</Label>

                        <Input
                            id="title"
                            name="title"
                            type="text"
                            required
                            autoFocus
                            autoComplete="off"
                            placeholder="Ex : Wave Laravel 2026"
                            disabled={processing}
                        />

                        <InputError message={errors.title} />
                    </div>

                    {/* Catégorie */}
                    <div className="grid gap-2">
                        <Label htmlFor="category_id">Catégorie</Label>

                        <Select
                            name="category_id"
                            disabled={processing}
                        >
                            <SelectTrigger id="category_id" className="w-full">
                                <SelectValue placeholder="Sélectionner une catégorie" />
                            </SelectTrigger>

                            <SelectContent>
                                {categories.map((category: any) => (
                                    <SelectItem
                                        key={category.id}
                                        value={String(category.id)}
                                    >
                                        {category.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <InputError message={errors.category_id} />
                    </div>

                    {/* Description */}
                    <div className="grid gap-2">
                        <Label htmlFor="description">Description</Label>

                        <Textarea
                            id="description"
                            name="description"
                            placeholder="Description de la vague..."
                            disabled={processing}
                        />

                        <InputError message={errors.description} />
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="startDate">Date de début</Label>

                            <DatePicker
                                id="startDate"
                                name="startDate"
                                placeholder="Date de début"
                                disabled={processing}
                            />

                            <InputError message={errors.startDate} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="endDate">Date de fin</Label>

                            <DatePicker
                                id="endDate"
                                name="endDate"
                                placeholder="Date de fin"
                                disabled={processing}
                            />

                            <InputError message={errors.endDate} />
                        </div>
                    </div>

                    {/* Statut */}
                    <div className="grid gap-2">
                        <Label htmlFor="status">Statut</Label>

                        <Select
                            name="status"
                            defaultValue="planifier"
                            disabled={processing}
                        >
                            <SelectTrigger id="status" className="w-full">
                                <SelectValue placeholder="Sélectionner un statut" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="planifier">Planifiée</SelectItem>
                                <SelectItem value="en_cours">En cours</SelectItem>
                                <SelectItem value="terminer">Terminée</SelectItem>
                            </SelectContent>
                        </Select>

                        <InputError message={errors.status} />
                    </div>

                    {/* Submit */}
                    <Button
                        type="submit"
                        className="w-full"
                        disabled={processing}
                    >
                        {processing && <Spinner />}
                        Créer la vague
                    </Button>
                </>
            )}
        </Form>
    );
}
