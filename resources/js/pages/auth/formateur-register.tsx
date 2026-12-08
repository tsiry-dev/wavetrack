import { Form } from "@inertiajs/react";
import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import {
    UserRound,
    Mail,
    Phone,
    LockKeyhole,
    ShieldCheck,
    GraduationCap,
} from "lucide-react";
import RegisterFormateurController from "@/actions/App/Http/Controllers/Formateurs/RegisterFormateurController";

interface Props {
    token: string;
    email: string;
}

export default function FormateurCreate({ token, email }: Props) {
    return (
        <div className="mx-auto flex min-h-[80vh] w-full flex-col justify-center space-y-8">

            {/* Header */}
            <div className="space-y-3 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <GraduationCap className="size-7" />
                </div>

                <div className="space-y-1">
                    <h1 className="text-2xl font-bold tracking-tight">
                        Créer votre compte formateur
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Bienvenue sur WaveTrack ! Complétez vos informations
                        pour rejoindre notre plateforme.
                    </p>
                </div>
            </div>

            {/* Form */}
            <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
                <Form
                    {...RegisterFormateurController.form()}
                    transform={(data) => ({
                        ...data,
                        token,
                    })}
                    resetOnSuccess
                    disableWhileProcessing
                    className="space-y-6"
                >
                    {({ processing, errors }) => (
                        <>
                            {/* Personal information */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <UserRound className="size-4 text-primary" />

                                    <h2 className="text-sm font-semibold">
                                        Informations personnelles
                                    </h2>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">

                                    {/* Firstname */}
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

                                    {/* Lastname */}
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
                                            type="email"
                                             name="email"
                                            value={email}
                                            readOnly
                                            disabled={processing}
                                            className="bg-muted pl-10"
                                        />
                                    </div>
                                        <InputError message={errors.email} />

                                    <p className="text-xs text-muted-foreground">
                                        Cette adresse est liée à votre invitation.
                                    </p>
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
                                            placeholder="Ex : +261 34 00 000 00"
                                            autoComplete="tel"
                                            className="pl-10"
                                            required
                                            disabled={processing}
                                        />
                                    </div>

                                    <InputError message={errors.phone} />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <LockKeyhole className="size-4 text-primary" />

                                    <h2 className="text-sm font-semibold">
                                        Sécurité du compte
                                    </h2>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="password">
                                        Mot de passe
                                    </Label>

                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        placeholder="Minimum 8 caractères"
                                        autoComplete="new-password"
                                        required
                                        disabled={processing}
                                    />

                                    <InputError message={errors.password} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="password_confirmation">
                                        Confirmer le mot de passe
                                    </Label>

                                    <Input
                                        id="password_confirmation"
                                        name="password_confirmation"
                                        type="password"
                                        placeholder="Confirmez votre mot de passe"
                                        autoComplete="new-password"
                                        required
                                        disabled={processing}
                                    />
                                </div>
                            </div>

                            {/* Security information */}
                            <div className="flex items-start gap-3 rounded-lg border bg-muted/40 p-4">
                                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />

                                <p className="text-xs leading-relaxed text-muted-foreground">
                                    Vos informations personnelles sont
                                    protégées. Après la création de votre
                                    compte, vous pourrez accéder à votre
                                    espace formateur WaveTrack.
                                </p>
                            </div>

                            {/* Submit */}
                            <Button
                                type="submit"
                                className="w-full"
                                disabled={processing}
                            >
                                {processing ? (
                                    <Spinner />
                                ) : (
                                    <GraduationCap className="size-4" />
                                )}

                                Créer mon compte
                            </Button>
                        </>
                    )}
                </Form>
            </div>

            <p className="text-center text-xs text-muted-foreground">
                © {new Date().getFullYear()} WaveTrack. Tous droits réservés.
            </p>
        </div>
    );
}