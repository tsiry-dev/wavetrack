import { Button } from "@/components/ui/button";
import { CalendarCheck, Download } from "lucide-react";

export default function AtendanceHead() {
    return <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                    <CalendarCheck className="size-5" />
                </div>
                <h2 className="text-lg font-semibold">
                    Gestion des présences
                </h2>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
                Suivez les présences, les absences et les retards
                de vos élèves.
            </p>
        </div>

        <Button
            variant="outline"
            className="gap-2"
        >
            <Download className="size-4" />
            Exporter CSV
        </Button>
    </div>
    
}