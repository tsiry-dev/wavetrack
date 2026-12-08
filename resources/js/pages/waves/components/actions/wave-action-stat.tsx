
import ContainerScrollbar from "@/components/ui/container-scrollbar";
import {
    Users,
    UserCheck,
    UserX,
    Clock,
    TrendingUp,
    TrendingDown,
    GraduationCap,
    ClipboardCheck,
    FolderKanban,
    CalendarDays,
    Award,
    AlertTriangle,
    BookOpen,
    Target,
    CheckCircle2,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

const metrics: {
    label: string;
    value: string;
    description: string;
    icon: LucideIcon;
    trend: string;
    positive: boolean;
}[] = [
    {
        label: "Total élèves",
        value: "30",
        description: "Élèves inscrits",
        icon: Users,
        trend: "+12%",
        positive: true,
    },
    {
        label: "Présence moyenne",
        value: "87.5%",
        description: "Sur les 30 derniers jours",
        icon: UserCheck,
        trend: "+5.2%",
        positive: true,
    },
    {
        label: "Absences",
        value: "42",
        description: "Absences enregistrées",
        icon: UserX,
        trend: "-8%",
        positive: true,
    },
    {
        label: "Retards",
        value: "18",
        description: "Retards enregistrés",
        icon: Clock,
        trend: "+3%",
        positive: false,
    },
    {
        label: "Moyenne générale",
        value: "15.8/20",
        description: "Résultats des examens",
        icon: GraduationCap,
        trend: "+1.4",
        positive: true,
    },
    {
        label: "Taux de réussite",
        value: "82%",
        description: "Examens réussis",
        icon: Award,
        trend: "+6%",
        positive: true,
    },
    {
        label: "Projets terminés",
        value: "18/25",
        description: "72% de réalisation",
        icon: FolderKanban,
        trend: "+12%",
        positive: true,
    },
    {
        label: "Progression",
        value: "78%",
        description: "Avancement pédagogique",
        icon: Target,
        trend: "+9%",
        positive: true,
    },
];

const attendance = [
    { day: "Lun", value: 85 },
    { day: "Mar", value: 92 },
    { day: "Mer", value: 78 },
    { day: "Jeu", value: 95 },
    { day: "Ven", value: 88 },
    { day: "Sam", value: 72 },
];

const examResults = [
    { label: "Examen 1", average: 12.5 },
    { label: "Examen 2", average: 14.2 },
    { label: "Examen 3", average: 16.8 },
    { label: "Examen 4", average: 15.8 },
];

const studentsDistribution = [
    {
        label: "Excellents (16 - 20)",
        value: 10,
        color: "bg-emerald-500",
    },
    {
        label: "Bien (14 - 16)",
        value: 9,
        color: "bg-blue-500",
    },
    {
        label: "Moyens (10 - 14)",
        value: 7,
        color: "bg-amber-500",
    },
    {
        label: "En difficulté (<10)",
        value: 4,
        color: "bg-red-500",
    },
];

const projects = [
    { label: "Terminés", value: 18, color: "bg-emerald-500" },
    { label: "En cours", value: 5, color: "bg-blue-500" },
    { label: "En retard", value: 2, color: "bg-red-500" },
];

const topStudents = [
    { name: "Jean Rakoto", average: 18.5, attendance: 98 },
    { name: "Marie Rasoanaivo", average: 17.8, attendance: 95 },
    { name: "Andry Randria", average: 17.2, attendance: 92 },
    { name: "Sarah Rakoto", average: 16.9, attendance: 90 },
    { name: "Paul Rabe", average: 16.5, attendance: 96 },
];

function MetricCard({
    label,
    value,
    description,
    icon: Icon,
    trend,
    positive,
}: (typeof metrics)[number]) {
    return (
        <div className="rounded-xl border bg-card p-4 transition-colors hover:bg-accent/30">
            <div className="mb-4 flex items-center justify-between">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-4.5" />
                </div>

                <span
                    className={`flex items-center gap-1 text-xs font-semibold ${
                        positive ? "text-emerald-600" : "text-red-500"
                    }`}
                >
                    {positive ? (
                        <TrendingUp className="size-3.5" />
                    ) : (
                        <TrendingDown className="size-3.5" />
                    )}
                    {trend}
                </span>
            </div>

            <p className="text-2xl font-bold tracking-tight">{value}</p>
            <p className="mt-1 text-sm font-medium">{label}</p>
            <p className="mt-1 text-xs text-muted-foreground">
                {description}
            </p>
        </div>
    );
}

function ProgressRow({
    label,
    value,
    total,
    color,
}: {
    label: string;
    value: number;
    total: number;
    color: string;
}) {
    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-semibold">
                    {value}
                    {total === 100 ? "%" : ""}
                </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                    className={`h-full rounded-full ${color} transition-all`}
                    style={{ width: `${(value / total) * 100}%` }}
                />
            </div>
        </div>
    );
}

export default function WaveActionStat() {
    return (
        <ContainerScrollbar height="75vh">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h3 className="font-semibold">Vue analytique</h3>
                    <p className="text-xs text-muted-foreground">
                        Indicateurs de performance et suivi pédagogique
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs">
                    <CalendarDays className="size-4 text-muted-foreground" />
                    <span>30 derniers jours</span>
                </div>
            </div>

            {/* Main metrics */}
            <section className="space-y-3">
                <div>
                    <h3 className="text-sm font-semibold">Indicateurs clés</h3>
                    <p className="text-xs text-muted-foreground">
                        Vue globale de la performance de la vague
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {metrics.map((metric) => (
                        <MetricCard key={metric.label} {...metric} />
                    ))}
                </div>
            </section>

            {/* Attendance and distribution */}
            <section className="grid gap-4 lg:grid-cols-2">

                {/* Attendance chart */}
                <div className="rounded-xl border bg-card p-4">
                    <div className="mb-6 flex items-start justify-between">
                        <div>
                            <h3 className="font-semibold">
                                Évolution des présences
                            </h3>
                            <p className="text-xs text-muted-foreground">
                                Taux de présence par jour
                            </p>
                        </div>

                        <ClipboardCheck className="size-5 text-primary" />
                    </div>

                    <div className="flex h-44 items-end justify-between gap-3">
                        {attendance.map((item) => (
                            <div
                                key={item.day}
                                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                            >
                                <span className="text-xs font-medium">
                                    {item.value}%
                                </span>

                                <div className="flex h-full w-full items-end overflow-hidden rounded-t-md bg-muted">
                                    <div
                                        className="w-full rounded-t-md bg-primary transition-all hover:opacity-80"
                                        style={{
                                            height: `${item.value}%`,
                                        }}
                                    />
                                </div>

                                <span className="text-xs text-muted-foreground">
                                    {item.day}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Attendance distribution */}
                <div className="rounded-xl border bg-card p-4">
                    <div className="mb-5">
                        <h3 className="font-semibold">
                            Répartition des présences
                        </h3>
                        <p className="text-xs text-muted-foreground">
                            Situation globale des élèves
                        </p>
                    </div>

                    <div className="flex items-center justify-center gap-8 py-3">
                        <div
                            className="relative flex size-36 shrink-0 items-center justify-center rounded-full"
                            style={{
                                background:
                                    "conic-gradient(#10b981 0% 80%, #ef4444 80% 93%, #f59e0b 93% 100%)",
                            }}
                        >
                            <div className="flex size-24 flex-col items-center justify-center rounded-full bg-card">
                                <span className="text-2xl font-bold">80%</span>
                                <span className="text-xs text-muted-foreground">
                                    Présence
                                </span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {[
                                { label: "Présents", value: 24, color: "bg-emerald-500" },
                                { label: "Absents", value: 4, color: "bg-red-500" },
                                { label: "Retards", value: 2, color: "bg-amber-500" },
                            ].map((item) => (
                                <div key={item.label} className="flex items-center gap-2">
                                    <span className={`size-2.5 rounded-full ${item.color}`} />
                                    <div>
                                        <p className="text-xs text-muted-foreground">
                                            {item.label}
                                        </p>
                                        <p className="text-sm font-semibold">
                                            {item.value} élèves
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Exams */}
            <section className="grid gap-4 lg:grid-cols-2">

                {/* Exam evolution */}
                <div className="rounded-xl border bg-card p-4">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold">
                                Évolution des examens
                            </h3>
                            <p className="text-xs text-muted-foreground">
                                Moyenne obtenue sur 20
                            </p>
                        </div>

                        <GraduationCap className="size-5 text-primary" />
                    </div>

                    <div className="space-y-5">
                        {examResults.map((exam) => (
                            <ProgressRow
                                key={exam.label}
                                label={exam.label}
                                value={exam.average}
                                total={20}
                                color="bg-primary"
                            />
                        ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between rounded-lg bg-muted/60 p-3">
                        <span className="text-xs text-muted-foreground">
                            Moyenne générale
                        </span>
                        <span className="text-lg font-bold">15.8/20</span>
                    </div>
                </div>

                {/* Students performance */}
                <div className="rounded-xl border bg-card p-4">
                    <div className="mb-6">
                        <h3 className="font-semibold">
                            Niveau des élèves
                        </h3>
                        <p className="text-xs text-muted-foreground">
                            Répartition selon les notes
                        </p>
                    </div>

                    <div className="space-y-5">
                        {studentsDistribution.map((item) => (
                            <ProgressRow
                                key={item.label}
                                label={item.label}
                                value={item.value}
                                total={30}
                                color={item.color}
                            />
                        ))}
                    </div>

                    <div className="mt-6 flex items-center gap-2 rounded-lg bg-amber-500/10 p-3 text-amber-700 dark:text-amber-400">
                        <AlertTriangle className="size-4 shrink-0" />
                        <p className="text-xs">
                            4 élèves nécessitent un accompagnement supplémentaire.
                        </p>
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section className="rounded-xl border bg-card p-4">
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h3 className="font-semibold">Suivi des projets</h3>
                        <p className="text-xs text-muted-foreground">
                            État d'avancement des projets attribués
                        </p>
                    </div>

                    <FolderKanban className="size-5 text-primary" />
                </div>

                <div className="mb-5 flex h-4 overflow-hidden rounded-full bg-muted">
                    {projects.map((project) => (
                        <div
                            key={project.label}
                            className={project.color}
                            style={{
                                width: `${(project.value / 25) * 100}%`,
                            }}
                        />
                    ))}
                </div>

                <div className="grid grid-cols-3 gap-3">
                    {projects.map((project) => (
                        <div key={project.label} className="space-y-1">
                            <div className="flex items-center gap-2">
                                <span className={`size-2 rounded-full ${project.color}`} />
                                <span className="text-xs text-muted-foreground">
                                    {project.label}
                                </span>
                            </div>
                            <p className="text-xl font-bold">{project.value}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Top students */}
            <section className="rounded-xl border bg-card p-4">
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h3 className="font-semibold">
                            Meilleurs élèves
                        </h3>
                        <p className="text-xs text-muted-foreground">
                            Classement selon la moyenne générale
                        </p>
                    </div>

                    <Award className="size-5 text-amber-500" />
                </div>

                <div className="space-y-3">
                    {topStudents.map((student, index) => (
                        <div
                            key={student.name}
                            className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted/50"
                        >
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">
                                {index + 1}
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium">
                                    {student.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Présence : {student.attendance}%
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="font-bold text-emerald-600">
                                    {student.average}/20
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Moyenne
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Pedagogical summary */}
            <section className="rounded-xl border bg-card p-4">
                <div className="mb-4 flex items-center gap-2">
                    <BookOpen className="size-5 text-primary" />
                    <h3 className="font-semibold">
                        Bilan pédagogique
                    </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                            <CheckCircle2 className="size-5" />
                        </div>
                        <div>
                            <p className="text-sm font-medium">Compétences acquises</p>
                            <p className="text-xs text-muted-foreground">
                                12 compétences validées
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
                            <Target className="size-5" />
                        </div>
                        <div>
                            <p className="text-sm font-medium">Objectifs pédagogiques</p>
                            <p className="text-xs text-muted-foreground">
                                8 objectifs sur 10 atteints
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <p className="text-center text-xs text-muted-foreground">
                Les chiffres affichés sont des données de démonstration.
            </p>
        </ContainerScrollbar>
    );
}
