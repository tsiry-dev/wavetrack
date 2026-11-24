// import StoreTrainerController from "@/actions/App/Http/Controllers/Trainers/StoreTrainerController";
import SendFormateurInvitationController from "@/actions/App/Http/Controllers/Formateurs/SendFormateurInvitationController";
import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Form } from "@inertiajs/react";
import { Mail } from "lucide-react";

export default function FormateurSendInvitation() {
    return (
        <Form
            {...SendFormateurInvitationController.form()}
            resetOnSuccess
            disableWhileProcessing
            className="flex flex-col gap-6"
        >
            {({ processing, errors }) => (
                <>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Adresse e-mail</Label>

                        <Input
                            id="email"
                            type="email"
                            required
                            autoComplete="email"
                            name="email"
                            placeholder="Ex : jean@example.com"
                            disabled={processing}
                        />

                        <InputError message={errors.email} />
                    </div>

                    <div className="rounded-lg border border-amber-400 bg-[#dbcd3740] p-4">
                        <div className="flex items-start gap-3">
                            <Mail className="mt-0.5 size-5 shrink-0 text-muted-foreground" />

                            <div className="grid gap-1">
                                <p className="text-sm font-medium">
                                    Création automatique du compte
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    Un e-mail sera automatiquement envoyé au
                                    formateur après la création de son compte.
                                    Il contiendra ses informations de connexion
                                    ainsi qu'un mot de passe généré automatiquement.
                                </p>
                            </div>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={processing}
                    >
                        {processing && <Spinner />}
                        Créer le formateur
                    </Button>
                </>
            )}
        </Form>
    );
}
