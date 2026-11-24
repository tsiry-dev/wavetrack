import AppContainer from "@/components/app-container";
import Modal from "@/components/ui/modal";
import { Mail, Plus } from "lucide-react";
import FormateurSendInvitation from "./components/formateur-send-invitation";

export default function FormateurList() {
  return (
    <AppContainer>
                   {/* Barre d'en-tête */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Formateurs</h1>
                    <p className="text-sm text-muted-foreground">
                        Gérez les formateurs utilisateurs.
                    </p>
                </div>

                <div className="flex gap-2">
                    <Modal
                        triggerLabel="Inviter un nouveau formateur"
                        title="Ajouter un nouveau formateur"
                        description="Créer un nouveau formateur"
                        size="lg"
                        icon={<Mail />}
                    >
                        <FormateurSendInvitation />
                    </Modal>
                </div>
            </div>
      
    </AppContainer>
  )
}


FormateurList.layout = {
    breadcrumbs: [
        {
            title: 'Formateurs',
            href: '',
        },
    ],
};
