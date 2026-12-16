import { AlertTriangle } from "lucide-react";

export default function AtendanceFooter() {
    return  <div className="flex items-start gap-3 rounded-xl border border-dashed p-4">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
        <div>
            <p className="text-sm font-medium">
                Informations sur les pointages
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Les modifications de cette maquette sont conservées
                uniquement dans l'état local du composant. Connecte
                les actions à ton API Laravel pour sauvegarder les
                présences durablement.
            </p>
        </div>
    </div>
}