
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogClose,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import ContainerScrollbar from "@/components/ui/container-scrollbar";

import type { Student } from "../types/student";
import { Dispatch, SetStateAction } from "react";
import { statusConfig } from "../student-manage";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    Legend,
    LineChart,
    Line,
} from "recharts";

import {
    UserRound,
    Mail,
    Phone,
    CalendarDays,
    GraduationCap,
    ClipboardCheck,
    Clock,
    FileText,
    FolderKanban,
    Award,
    TrendingUp,
    CheckCircle2,
    XCircle,
    Activity,
    Trophy,
    BookOpen,
    Target,
    Medal,
    ChartNoAxesCombined,
} from "lucide-react";

// ------------------------------------------------------
// TYPES
// ------------------------------------------------------

type StudentProfileModalProps = {
    selectedStudent: Student | null;
    setSelectedStudent: Dispatch<SetStateAction<Student | null>>;
};

type Exam = {
    id: number;
    title: string;
    shortTitle: string;
    score: number | null;
    date: string;
    status: string;
};

type Project = {
    id: number;
    title: string;
    status: string;
    date: string;
};

type Certification = {
    id: number;
    title: string;
    obtainedAt: string | null;
    status: string;
};

type ActivityItem = {
    id: number;
    title: string;
    description: string;
    date: string;
    type: "attendance" | "exam" | "project" | "certification";
};

type StudentProfile = Student & {
    average: number;
    attendance: number;

    statistics: {
        totalSessions: number;
        present: number;
        absent: number;
        late: number;

        totalExams: number;
        completedExams: number;
        averageExam: number;
        bestScore: number;

        totalProjects: number;
        completedProjects: number;
        inProgressProjects: number;

        totalCertifications: number;
        obtainedCertifications: number;
    };

    exams: Exam[];
    projects: Project[];
    certifications: Certification[];
    recentActivities: ActivityItem[];
};

// ------------------------------------------------------
// DEMO DATA
// ------------------------------------------------------

function getDemoProfile(student: Student): StudentProfile {
    return {
        ...student,

        average: 16.4,
        attendance: 92,

        statistics: {
            totalSessions: 48,
            present: 40,
            absent: 3,
            late: 5,

            totalExams: 8,
            completedExams: 7,
            averageExam: 16.4,
            bestScore: 19,

            totalProjects: 5,
            completedProjects: 3,
            inProgressProjects: 2,

            totalCertifications: 3,
            obtainedCertifications: 2,
        },

        exams: [
            {
                id: 1,
                title: "HTML5 et CSS3",
                shortTitle: "HTML/CSS",
                score: 18,
                date: "2026-11-12",
                status: "Réussi",
            },
            {
                id: 2,
                title: "JavaScript avancé",
                shortTitle: "JavaScript",
                score: 17,
                date: "2026-11-19",
                status: "Réussi",
            },
            {
                id: 3,
                title: "React JS",
                shortTitle: "React",
                score: 19,
                date: "2026-11-25",
                status: "Excellent",
            },
            {
                id: 4,
                title: "Laravel et API REST",
                shortTitle: "Laravel",
                score: 15,
                date: "2026-12-02",
                status: "Réussi",
            },
            {
                id: 5,
                title: "Base de données MySQL",
                shortTitle: "MySQL",
                score: 14,
                date: "2026-12-05",
                status: "Réussi",
            },
            {
                id: 6,
                title: "Git et GitHub",
                shortTitle: "Git",
                score: 16,
                date: "2026-12-08",
                status: "Réussi",
            },
            {
                id: 7,
                title: "Architecture logicielle",
                shortTitle: "Architecture",
                score: null,
                date: "2026-12-10",
                status: "En attente",
            },
        ],

        projects: [
            {
                id: 1,
                title: "Intégration d'une maquette responsive",
                status: "Terminé",
                date: "2026-10-20",
            },
            {
                id: 2,
                title: "Application de gestion des tâches",
                status: "Terminé",
                date: "2026-11-05",
            },
            {
                id: 3,
                title: "API de gestion des utilisateurs",
                status: "Terminé",
                date: "2026-11-20",
            },
            {
                id: 4,
                title: "Application e-commerce",
                status: "En cours",
                date: "2026-12-05",
            },
            {
                id: 5,
                title: "Projet final Fullstack",
                status: "En cours",
                date: "2026-12-10",
            },
        ],

        certifications: [
            {
                id: 1,
                title: "Certification HTML & CSS",
                obtainedAt: "2026-10-25",
                status: "Obtenue",
            },
            {
                id: 2,
                title: "Certification JavaScript",
                obtainedAt: "2026-11-28",
                status: "Obtenue",
            },
            {
                id: 3,
                title: "Certification Fullstack",
                obtainedAt: null,
                status: "En attente",
            },
        ],

        recentActivities: [
            {
                id: 1,
                title: "Examen React JS réussi",
                description: "Note obtenue : 19/20",
                date: "2026-12-10",
                type: "exam",
            },
            {
                id: 2,
                title: "Retard enregistré",
                description: "Retard de 15 minutes pendant une séance.",
                date: "2026-12-09",
                type: "attendance",
            },
            {
                id: 3,
                title: "Projet e-commerce commencé",
                description: "Le projet est actuellement en cours.",
                date: "2026-12-08",
                type: "project",
            },
            {
                id: 4,
                title: "Certification JavaScript obtenue",
                description: "Certification validée avec succès.",
                date: "2026-11-28",
                type: "certification",
            },
        ],
    };
}

// ------------------------------------------------------
// HELPERS
// ------------------------------------------------------

function formatDate(date?: string | null) {
    if (!date) return "Non renseignée";

    return new Intl.DateTimeFormat("fr-FR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).format(new Date(date));
}

function percentage(value: number) {
    return Math.min(100, Math.max(0, value));
}

// ------------------------------------------------------
// REUSABLE COMPONENTS
// ------------------------------------------------------

function SectionTitle({
    title,
    description,
    icon: Icon,
}: {
    title: string;
    description?: string;
    icon: React.ElementType;
}) {
    return (
        <div className="mb-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
            </div>

            <div>
                <h3 className="font-semibold tracking-tight">{title}</h3>

                {description && (
                    <p className="text-xs text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

function MetricCard({
    title,
    value,
    description,
    icon: Icon,
}: {
    title: string;
    value: string | number;
    description?: string;
    icon: React.ElementType;
}) {
    return (
        <div className="rounded-xl border bg-card p-4 transition-colors hover:bg-muted/30">
            <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{title}</p>
                <Icon className="size-4 text-muted-foreground" />
            </div>

            <p className="mt-3 text-2xl font-bold tracking-tight">
                {value}
            </p>

            {description && (
                <p className="mt-1 text-xs text-muted-foreground">
                    {description}
                </p>
            )}
        </div>
    );
}

function ProgressRow({
    label,
    value,
    description,
}: {
    label: string;
    value: number;
    description?: string;
}) {
    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <p className="text-sm font-medium">{label}</p>

                    {description && (
                        <p className="text-xs text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>

                <span className="text-sm font-semibold tabular-nums">
                    {value}%
                </span>
            </div>

            <Progress value={percentage(value)} />
        </div>
    );
}

// ------------------------------------------------------
// CHART COMPONENTS
// ------------------------------------------------------

function StudentCharts({
    student,
}: {
    student: StudentProfile;
}) {
    const stats = student.statistics;

    const attendanceData = [
        { name: "Présences", value: stats.present, fill: "#16a34a" },
        { name: "Absences", value: stats.absent, fill: "#ef4444" },
        { name: "Retards", value: stats.late, fill: "#f59e0b" },
    ];

    const examData = student.exams
        .filter((exam) => exam.score !== null)
        .map((exam) => ({
            name: exam.shortTitle,
            note: exam.score,
        }));

    const progressionData = [
        {
            name: "Octobre",
            moyenne: 13,
        },
        {
            name: "Novembre",
            moyenne: 15,
        },
        {
            name: "Décembre",
            moyenne: 16.4,
        },
    ];

    const projectProgress =
        stats.totalProjects > 0
            ? Math.round(
                  (stats.completedProjects / stats.totalProjects) * 100,
              )
            : 0;

    const certificationProgress =
        stats.totalCertifications > 0
            ? Math.round(
                  (stats.obtainedCertifications /
                      stats.totalCertifications) *
                      100,
              )
            : 0;

    return (
        <section>
            <SectionTitle
                title="Tableau de bord"
                description="Résumé graphique des performances de l'étudiant"
                icon={ChartNoAxesCombined}
            />

            <div className="grid gap-4 lg:grid-cols-2">
                {/* ASSIDUITÉ */}
                <div className="rounded-xl border bg-card p-5">
                    <div className="mb-4">
                        <h4 className="font-semibold">
                            Répartition de l'assiduité
                        </h4>
                        <p className="text-xs text-muted-foreground">
                            Présences, absences et retards
                        </p>
                    </div>

                    <div className="h-[230px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={attendanceData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={85}
                                    paddingAngle={4}
                                    strokeWidth={0}
                                >
                                    {attendanceData.map((entry, index) => (
                                        <Cell
                                            key={`attendance-${index}`}
                                            fill={entry.fill}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip
                                    formatter={(value) => [
                                        `${value} séances`,
                                        "Total",
                                    ]}
                                />

                                <Legend
                                    verticalAlign="bottom"
                                    iconType="circle"
                                    wrapperStyle={{ fontSize: 12 }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-2 text-center">
                        <p className="text-2xl font-bold">
                            {student.attendance}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Taux de présence
                        </p>
                    </div>
                </div>

                {/* NOTES */}
                <div className="rounded-xl border bg-card p-5">
                    <div className="mb-4">
                        <h4 className="font-semibold">
                            Résultats des examens
                        </h4>
                        <p className="text-xs text-muted-foreground">
                            Notes obtenues sur 20
                        </p>
                    </div>

                    <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={examData}
                                margin={{
                                    top: 10,
                                    right: 5,
                                    left: -20,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    className="stroke-muted"
                                />

                                <XAxis
                                    dataKey="name"
                                    tick={{ fontSize: 10 }}
                                    axisLine={false}
                                    tickLine={false}
                                    interval={0}
                                />

                                <YAxis
                                    domain={[0, 20]}
                                    tick={{ fontSize: 11 }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <Tooltip
                                    formatter={(value) => [
                                        `${value}/20`,
                                        "Note",
                                    ]}
                                />

                                <Bar
                                    dataKey="note"
                                    name="Note"
                                    fill="#6366f1"
                                    radius={[5, 5, 0, 0]}
                                    maxBarSize={38}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* ÉVOLUTION */}
                <div className="rounded-xl border bg-card p-5">
                    <div className="mb-4">
                        <h4 className="font-semibold">
                            Évolution de la moyenne
                        </h4>
                        <p className="text-xs text-muted-foreground">
                            Progression académique mensuelle
                        </p>
                    </div>

                    <div className="h-[240px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={progressionData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: -20,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    className="stroke-muted"
                                />

                                <XAxis
                                    dataKey="name"
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <YAxis
                                    domain={[0, 20]}
                                    tick={{ fontSize: 11 }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <Tooltip
                                    formatter={(value) => [
                                        `${value}/20`,
                                        "Moyenne",
                                    ]}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="moyenne"
                                    name="Moyenne"
                                    stroke="#6366f1"
                                    strokeWidth={3}
                                    dot={{
                                        r: 5,
                                        fill: "#6366f1",
                                    }}
                                    activeDot={{ r: 7 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* PROGRESSION GLOBALE */}
                <div className="rounded-xl border bg-card p-5">
                    <div className="mb-5">
                        <h4 className="font-semibold">
                            Progression globale
                        </h4>
                        <p className="text-xs text-muted-foreground">
                            Avancement des objectifs de formation
                        </p>
                    </div>

                    <div className="space-y-7">
                        <ProgressRow
                            label="Examens réalisés"
                            value={Math.round(
                                (stats.completedExams /
                                    stats.totalExams) *
                                    100,
                            )}
                            description={`${stats.completedExams} sur ${stats.totalExams}`}
                        />

                        <ProgressRow
                            label="Projets terminés"
                            value={projectProgress}
                            description={`${stats.completedProjects} sur ${stats.totalProjects}`}
                        />

                        <ProgressRow
                            label="Certifications obtenues"
                            value={certificationProgress}
                            description={`${stats.obtainedCertifications} sur ${stats.totalCertifications}`}
                        />

                        <ProgressRow
                            label="Assiduité"
                            value={student.attendance}
                            description={`${stats.present} présences sur ${stats.totalSessions} séances`}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

// ------------------------------------------------------
// MAIN MODAL
// ------------------------------------------------------

export default function StudentProfileModal({
    selectedStudent,
    setSelectedStudent,
}: StudentProfileModalProps) {
    const student = selectedStudent
        ? getDemoProfile(selectedStudent)
        : null;

    const statistics = student?.statistics;

    const attendanceRate =
        statistics && statistics.totalSessions > 0
            ? Math.round(
                  (statistics.present / statistics.totalSessions) * 100,
              )
            : 0;

    const examSuccessRate =
        statistics && statistics.totalExams > 0
            ? Math.round(
                  (statistics.completedExams / statistics.totalExams) *
                      100,
              )
            : 0;

    const activityIcons = {
        attendance: Clock,
        exam: FileText,
        project: FolderKanban,
        certification: Award,
    };

    return (
        <Dialog
            open={!!selectedStudent}
            onOpenChange={(open) => {
                if (!open) setSelectedStudent(null);
            }}
        >
            <DialogContent
                size="4xl"
                className="flex max-h-[94vh] flex-col gap-0 overflow-hidden p-0"
            >
                {/* HEADER */}
                <DialogHeader className="shrink-0 border-b px-6 py-5 sm:px-8">
                    <DialogTitle className="text-xl font-bold">
                        Profil de l'étudiant
                    </DialogTitle>

                    <DialogDescription>
                        Informations personnelles, assiduité et performances
                        académiques.
                    </DialogDescription>
                </DialogHeader>

                {student && statistics && (
                    <>
                        <ContainerScrollbar
                            direction="vertical"
                            className="min-h-0 flex-1 px-6 sm:px-8"
                            scrollbarSize={5}
                            scrollbarThumb="#94a3b8"
                            scrollbarTrack="transparent"
                            gap={0}
                        >
                            <div className="space-y-8 py-6">

                                {/* PROFIL */}
                                <section className="relative overflow-hidden rounded-2xl border bg-card p-6">
                                    <div className="absolute right-0 top-0 size-48 translate-x-16 -translate-y-16 rounded-full bg-primary/5" />

                                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                                        <div className="shrink-0">
                                            {student.image ? (
                                                <img
                                                    src={`/storage/${student.image}`}
                                                    alt={`${student.firstname} ${student.lastname}`}
                                                    className="size-36 rounded-2xl border-4 border-background object-cover shadow-lg sm:size-40"
                                                />
                                            ) : (
                                                <div className="flex size-36 items-center justify-center rounded-2xl border-4 border-background bg-primary/10 text-5xl font-bold text-primary shadow-lg sm:size-40">
                                                    {student.firstname
                                                        ?.charAt(0)
                                                        .toUpperCase()}
                                                </div>
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-3">
                                                <h2 className="text-2xl font-bold tracking-tight">
                                                    {student.firstname}{" "}
                                                    {student.lastname}
                                                </h2>

                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        statusConfig[
                                                            student.status
                                                        ]?.className
                                                    }
                                                >
                                                    {
                                                        statusConfig[
                                                            student.status
                                                        ]?.label
                                                    }
                                                </Badge>
                                            </div>

                                            <p className="mt-2 text-sm text-muted-foreground">
                                                Étudiant en formation
                                            </p>

                                            <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                                                <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
                                                    <Mail className="size-4 shrink-0" />
                                                    <span className="truncate">
                                                        {student.email}
                                                    </span>
                                                </div>

                                                {student.phone && (
                                                    <div className="flex items-center gap-2 text-muted-foreground">
                                                        <Phone className="size-4 shrink-0" />
                                                        {student.phone}
                                                    </div>
                                                )}

                                                <div className="flex items-center gap-2 text-muted-foreground">
                                                    <UserRound className="size-4 shrink-0" />
                                                    Étudiant
                                                </div>

                                                <div className="flex items-center gap-2 text-muted-foreground">
                                                    <CalendarDays className="size-4 shrink-0" />
                                                    Suivi individuel
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* INDICATEURS */}
                                <section>
                                    <SectionTitle
                                        title="Vue d'ensemble"
                                        description="Les principaux indicateurs de performance"
                                        icon={TrendingUp}
                                    />

                                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                        <MetricCard
                                            title="Moyenne générale"
                                            value={`${student.average}/20`}
                                            description="Très bon résultat"
                                            icon={GraduationCap}
                                        />

                                        <MetricCard
                                            title="Assiduité"
                                            value={`${student.attendance}%`}
                                            description="Taux de présence"
                                            icon={ClipboardCheck}
                                        />

                                        <MetricCard
                                            title="Examens terminés"
                                            value={`${statistics.completedExams}/${statistics.totalExams}`}
                                            description="Évaluations réalisées"
                                            icon={FileText}
                                        />

                                        <MetricCard
                                            title="Projets terminés"
                                            value={`${statistics.completedProjects}/${statistics.totalProjects}`}
                                            description="Travaux pratiques"
                                            icon={FolderKanban}
                                        />
                                    </div>
                                </section>

                                {/* GRAPHIQUES */}
                                <StudentCharts student={student} />

                                {/* ASSIDUITÉ */}
                                <section>
                                    <SectionTitle
                                        title="Assiduité et présence"
                                        description="Suivi des présences, absences et retards"
                                        icon={CalendarDays}
                                    />

                                    <div className="space-y-5 rounded-xl border p-5">
                                        <ProgressRow
                                            label="Taux de présence"
                                            value={attendanceRate}
                                            description={`${statistics.present} présences sur ${statistics.totalSessions} séances`}
                                        />

                                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                            <MetricCard
                                                title="Séances"
                                                value={statistics.totalSessions}
                                                icon={CalendarDays}
                                            />

                                            <MetricCard
                                                title="Présences"
                                                value={statistics.present}
                                                icon={CheckCircle2}
                                            />

                                            <MetricCard
                                                title="Absences"
                                                value={statistics.absent}
                                                icon={XCircle}
                                            />

                                            <MetricCard
                                                title="Retards"
                                                value={statistics.late}
                                                icon={Clock}
                                            />
                                        </div>

                                        <div className="rounded-lg bg-muted/40 p-4">
                                            <p className="text-sm font-medium">
                                                Analyse de l'assiduité
                                            </p>

                                            <p className="mt-1 text-sm text-muted-foreground">
                                                Cet étudiant présente une bonne
                                                régularité. Il doit néanmoins
                                                réduire ses retards et éviter
                                                les absences.
                                            </p>
                                        </div>
                                    </div>
                                </section>

                                {/* EXAMENS */}
                                <section>
                                    <SectionTitle
                                        title="Examens et évaluations"
                                        description="Résultats et progression académique"
                                        icon={BookOpen}
                                    />

                                    <div className="space-y-5 rounded-xl border p-5">
                                        <div className="grid gap-3 sm:grid-cols-3">
                                            <MetricCard
                                                title="Moyenne"
                                                value={`${statistics.averageExam}/20`}
                                                icon={GraduationCap}
                                            />

                                            <MetricCard
                                                title="Meilleure note"
                                                value={`${statistics.bestScore}/20`}
                                                icon={Trophy}
                                            />

                                            <MetricCard
                                                title="Examens réalisés"
                                                value={`${statistics.completedExams}/${statistics.totalExams}`}
                                                icon={ClipboardCheck}
                                            />
                                        </div>

                                        <ProgressRow
                                            label="Progression des examens"
                                            value={examSuccessRate}
                                        />

                                        <div className="space-y-3">
                                            <h4 className="text-sm font-semibold">
                                                Historique des examens
                                            </h4>

                                            {student.exams.map((exam) => (
                                                <div
                                                    key={exam.id}
                                                    className="flex flex-col justify-between gap-3 rounded-lg bg-muted/40 p-4 sm:flex-row sm:items-center"
                                                >
                                                    <div>
                                                        <p className="text-sm font-medium">
                                                            {exam.title}
                                                        </p>

                                                        <p className="mt-1 text-xs text-muted-foreground">
                                                            {formatDate(exam.date)}
                                                        </p>
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        {exam.score !== null ? (
                                                            <Badge variant="secondary">
                                                                {exam.score}/20
                                                            </Badge>
                                                        ) : (
                                                            <Badge variant="outline">
                                                                Non noté
                                                            </Badge>
                                                        )}

                                                        <Badge variant="outline">
                                                            {exam.status}
                                                        </Badge>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </section>

                                {/* PROJETS */}
                                <section>
                                    <SectionTitle
                                        title="Projets et travaux pratiques"
                                        description="Suivi de la réalisation des projets"
                                        icon={FolderKanban}
                                    />

                                    <div className="space-y-4 rounded-xl border p-5">
                                        <div className="grid gap-3 sm:grid-cols-3">
                                            <MetricCard
                                                title="Total"
                                                value={statistics.totalProjects}
                                                icon={FolderKanban}
                                            />

                                            <MetricCard
                                                title="Terminés"
                                                value={statistics.completedProjects}
                                                icon={CheckCircle2}
                                            />

                                            <MetricCard
                                                title="En cours"
                                                value={statistics.inProgressProjects}
                                                icon={Activity}
                                            />
                                        </div>

                                        <div className="space-y-3">
                                            {student.projects.map((project) => (
                                                <div
                                                    key={project.id}
                                                    className="flex flex-col justify-between gap-3 rounded-lg bg-muted/40 p-4 sm:flex-row sm:items-center"
                                                >
                                                    <div>
                                                        <p className="text-sm font-medium">
                                                            {project.title}
                                                        </p>

                                                        <p className="mt-1 text-xs text-muted-foreground">
                                                            {formatDate(project.date)}
                                                        </p>
                                                    </div>

                                                    <Badge variant="outline">
                                                        {project.status}
                                                    </Badge>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </section>

                                {/* CERTIFICATIONS */}
                                <section>
                                    <SectionTitle
                                        title="Certifications"
                                        description="Certificats obtenus et en attente"
                                        icon={Award}
                                    />

                                    <div className="space-y-4 rounded-xl border p-5">
                                        <div className="grid gap-3 sm:grid-cols-2">
                                            <MetricCard
                                                title="Certifications"
                                                value={statistics.totalCertifications}
                                                icon={Medal}
                                            />

                                            <MetricCard
                                                title="Obtenues"
                                                value={statistics.obtainedCertifications}
                                                icon={CheckCircle2}
                                            />
                                        </div>

                                        <div className="space-y-3">
                                            {student.certifications.map(
                                                (certification) => (
                                                    <div
                                                        key={certification.id}
                                                        className="flex flex-col justify-between gap-3 rounded-lg bg-muted/40 p-4 sm:flex-row sm:items-center"
                                                    >
                                                        <div>
                                                            <p className="text-sm font-medium">
                                                                {certification.title}
                                                            </p>

                                                            <p className="mt-1 text-xs text-muted-foreground">
                                                                {certification.obtainedAt
                                                                    ? `Obtenue le ${formatDate(certification.obtainedAt)}`
                                                                    : "En attente d'obtention"}
                                                            </p>
                                                        </div>

                                                        <Badge variant="outline">
                                                            {certification.status}
                                                        </Badge>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    </div>
                                </section>

                                {/* ACTIVITÉS */}
                                <section>
                                    <SectionTitle
                                        title="Activités récentes"
                                        description="Historique des événements de l'étudiant"
                                        icon={Activity}
                                    />

                                    <div className="space-y-5 rounded-xl border p-5">
                                        {student.recentActivities.map(
                                            (activity) => {
                                                const Icon =
                                                    activityIcons[activity.type];

                                                return (
                                                    <div
                                                        key={activity.id}
                                                        className="flex gap-3"
                                                    >
                                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                            <Icon className="size-4" />
                                                        </div>

                                                        <div className="min-w-0 flex-1 border-b pb-4 last:border-0">
                                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                                <p className="text-sm font-semibold">
                                                                    {activity.title}
                                                                </p>

                                                                <span className="text-xs text-muted-foreground">
                                                                    {formatDate(activity.date)}
                                                                </span>
                                                            </div>

                                                            <p className="mt-1 text-sm text-muted-foreground">
                                                                {activity.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );
                                            },
                                        )}
                                    </div>
                                </section>

                                {/* BILAN */}
                                <section className="rounded-xl border bg-primary/5 p-5">
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                            <Target className="size-5" />
                                        </div>

                                        <div>
                                            <h3 className="font-semibold">
                                                Bilan de l'étudiant
                                            </h3>

                                            <p className="text-xs text-muted-foreground">
                                                Synthèse de ses performances
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                                        L'étudiant obtient une moyenne de{" "}
                                        <strong className="text-foreground">
                                            {student.average}/20
                                        </strong>{" "}
                                        avec un taux de présence de{" "}
                                        <strong className="text-foreground">
                                            {student.attendance}%
                                        </strong>
                                        . Sa progression académique est
                                        satisfaisante. Il est recommandé de
                                        maintenir cette régularité et de
                                        poursuivre les efforts sur les projets
                                        en cours.
                                    </p>
                                </section>
                            </div>
                        </ContainerScrollbar>

                        {/* FOOTER FIXE */}
                        <div className="flex shrink-0 justify-end border-t px-6 py-4 sm:px-8">
                            <DialogClose asChild>
                                <Button variant="outline">
                                    Fermer le profil
                                </Button>
                            </DialogClose>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
