
import {
    BarChart3,
    Users,
    ClipboardCheck,
    CalendarDays,
    FileText,
    FolderKanban,
    MessageCircle,
    Award,
    Bell,
    Download,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import WaveActionStat from "./actions/wave-action-stat";
import WaveActionExamen from "./actions/wave-action-examen";
import WaveActionResultats from "./actions/wave-action-result";
import WaveActionProjet from "./actions/wave-action-project";
import WaveActionChat from "./actions/wave-action-chat";
import WaveActionReminder from "./actions/wave-action-reminder";
import WaveActionCertificate from "./actions/wave-action-certificate";
import StudentManage from "@/pages/students/student-manage";
import AtendanceManage from "@/pages/attendance/atendance-manage";

const students = [
    {
        id: 1,
        firstname: "Jean",
        lastname: "Rakoto",
        email: "jean@example.com",
        image: null,
    },
];

const attendanceRecords = [
    {
        student_id: 1,
        date: "2026-12-14",
        status: "late",
        justification: "Problème de transport",
    },
];


export default function WaveActions({
    students, 
    data, 
    wave,
    attendances,
    attendancePerMonth,
    attendanceStats
}: any) {
    const actions = [
        {
            label: "Statistiques",
            description: "Vue globale de la vague",
            icon: BarChart3,
            title: "Statistiques de la vague",
            content: <WaveActionStat />,
        },
        {
            label: "Élèves",
            description: "Gérer les élèves",
            icon: Users,
            title: "Gestion des élèves",
            content: <StudentManage 
                         data={data} 
                         students={students} 
                         wave={wave}
            />,
        },
        {
            label: "Présences",
            description: "Suivre les présences et absences",
            icon: ClipboardCheck,
            title: "",
            content: <AtendanceManage 
                         students={students}
                         attendances={attendances}
                         attendancePerMonth={attendancePerMonth}
                         attendanceStats={attendanceStats}
            />,
        },
        {
            label: "Examens",
            description: "Planifier les examens",
            icon: CalendarDays,
            title: "Examens",
            content: <WaveActionExamen />,
        },
        {
            label: "Résultats",
            description: "Consulter les résultats",
            icon: FileText,
            title: "Résultats",
            content: <WaveActionResultats />,
        },
        {
            label: "Projets",
            description: "Gérer les projets attribués",
            icon: FolderKanban,
            title: "Gestion des projets",
            content: <WaveActionProjet />,
        },
        {
            label: "Discussion",
            description: "Échanger avec les élèves",
            icon: MessageCircle,
            title: "Discussion",
            content: <WaveActionChat />,
        },
        {
            label: "Certifications",
            description: "Gérer les certifications",
            icon: Award,
            title: "Certifications",
            content: <WaveActionCertificate />,
        },
        {
            label: "Rappels",
            description: "Gérer les rappels",
            icon: Bell,
            title: "Rappels",
            content: <WaveActionReminder />,
        },
        {
            label: "Exporter",
            description: "Exporter les données",
            icon: Download,
            title: "Exporter les données",
            content: "Exportez les données de cette vague.",
        },
    ];
    return (
        <section className="space-y-4">
            <div>
                <h2 className="text-lg font-semibold tracking-tight">
                    Fonctionnalités de la vague
                </h2>
                <p className="text-sm text-muted-foreground">
                    Accédez rapidement aux différentes fonctionnalités.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {actions.map((action) => {
                    const Icon = action.icon;

                    return (
                        <Dialog key={action.label}>
                            <DialogTrigger asChild>
                                <button
                                    type="button"
                                    className="
                                        group flex min-h-28 flex-col items-start
                                        justify-between gap-4 rounded-xl border
                                        bg-card p-4 text-left shadow-sm
                                        transition-all duration-200
                                        hover:-translate-y-0.5
                                        hover:border-primary/40
                                        hover:bg-accent/50
                                        hover:shadow-md
                                        focus-visible:outline-none
                                        focus-visible:ring-2
                                        focus-visible:ring-primary
                                    "
                                >
                                    <div className="
                                        flex size-10 items-center justify-center
                                        rounded-lg bg-primary/10 text-primary
                                        transition-colors
                                        group-hover:bg-primary
                                        group-hover:text-primary-foreground
                                    ">
                                        <Icon className="size-5" />
                                    </div>

                                    <div className="space-y-1">
                                        <p className="text-sm font-semibold">
                                            {action.label}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {action.description}
                                        </p>
                                    </div>
                                </button>
                            </DialogTrigger>

                            <DialogContent size="4xl">
                                <DialogHeader>
                                    <DialogTitle>
                                        {action.title}
                                    </DialogTitle>
                                <div className="min-h-0">
                                    {action.content}
                                </div>
                                </DialogHeader>

                                {/* Contenu spécifique à chaque fonctionnalité */}

                                <div className="flex justify-end">
                                    <DialogClose asChild>
                                        <Button variant="outline">
                                            Fermer
                                        </Button>
                                    </DialogClose>
                                </div>
                            </DialogContent>
                        </Dialog>
                    );
                })}
            </div>
        </section>
    );
}
