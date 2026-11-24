
import StoreRoleController from "@/actions/App/Http/Controllers/RolePermissions/StoreRoleController";
import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Form } from "@inertiajs/react";



export default function RoleCreate() {
    return (
        <Form
            {...StoreRoleController.form()}
            resetOnSuccess
            disableWhileProcessing
            className="flex flex-col gap-6"
        >
            {({ processing, errors }) => (
                <>
                    <div className="grid gap-2">
                        <Label htmlFor="name">Nom du rôle</Label>

                        <Input
                            id="name"
                            type="text"
                            required
                            autoFocus
                            autoComplete="off"
                            name="name"
                            placeholder="Ex : Administrateur"
                            disabled={processing}
                        />

                        <InputError message={errors.name} />
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={processing}
                    >
                        {processing && <Spinner />}
                        Créer le rôle
                    </Button>
                </>
            )}
        </Form>
    );
}
