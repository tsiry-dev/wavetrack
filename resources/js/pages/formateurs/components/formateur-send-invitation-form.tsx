// import StoreTrainerController from "@/actions/App/Http/Controllers/Trainers/StoreTrainerController";
import SendFormateurInvitationController from "@/actions/App/Http/Controllers/Formateurs/SendFormateurInvitationController";
import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Form } from "@inertiajs/react";
import { Mail } from "lucide-react";

export default function FormateurSendInvitationForm() {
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
                                    Invitation à la création du compte formateur
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    Un e-mail d'invitation sera envoyé au formateur à l'adresse e-mail renseignée. Il contiendra un lien sécurisé lui permettant de créer et d'activer son compte. Une fois le compte créé, le lien deviendra automatiquement invalide. Il expirera également après 30 minutes s'il n'est pas utilisé.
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
