
import { useMemo, useState } from "react";
import {
    FolderKanban,
    Plus,
    Search,
    CalendarDays,
    Clock3,
    Users,
    MoreHorizontal,
    Eye,
    Pencil,
    Trash2,
    Download,
    CheckCircle2,
    CircleDashed,
    AlertTriangle,
    Target,
    Code2,
    FileText,
    X,
    UserRound,
    Flag,
    ListChecks,
    CalendarCheck,
    ChevronRight,
} from "lucide-react";

import { format, parseISO, isBefore, startOfDay } from "date-fns";
import { fr } from "date-fns/locale";

import ContainerScrollbar from "@/components/ui/container-scrollbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

import { Calendar } from "@/components/ui/calendar";

// -----------------------------------------------------
// TYPES
// -----------------------------------------------------

type ProjectStatus =
    | "a_faire"
    | "en_cours"
    | "en_revision"
    | "termine"
    | "en_retard";

type ProjectPriority = "basse" | "normale" | "haute" | "urgente";

type Student = {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
};

type Project = {
    id: number;
    title: string;
    description: string;
    instructions: string;
    startDate: string;
    endDate: string;
    status: ProjectStatus;
    priority: ProjectPriority;
    progress: number;
    technologies: string[];
    studentIds: number[];
    deliverables: string[];
    createdAt: string;
};

// -----------------------------------------------------
// MOCK DATA
// -----------------------------------------------------

const students: Student[] = [
    {
        id: 1,
        firstname: "Jean",
        lastname: "Rakoto",
        email: "jean@example.com",
    },
    {
        id: 2,
        firstname: "Marie",
        lastname: "Andria",
        email: "marie@example.com",
    },
    {
        id: 3,
        firstname: "Paul",
        lastname: "Rabe",
        email: "paul@example.com",
    },
    {
        id: 4,
        firstname: "Sarah",
        lastname: "Ranaivo",
        email: "sarah@example.com",
    },
    {
        id: 5,
        firstname: "David",
        lastname: "Rakoto",
        email: "david@example.com",
    },
];

const initialProjects: Project[] = [
    {
        id: 1,
        title: "Application de gestion scolaire",
        description:
            "Développer une application complète pour gérer les étudiants, les formateurs et les cours.",
        instructions:
            "Créer une interface responsive avec authentification, gestion des rôles et tableau de bord.",
        startDate: "2026-11-20",
        endDate: "2026-12-20",
        status: "en_cours",
        priority: "haute",
        progress: 65,
        technologies: ["Laravel", "React", "MySQL", "Tailwind"],
        studentIds: [1, 2],
        deliverables: [
            "Code source GitHub",
            "Documentation technique",
            "Présentation du projet",
        ],
        createdAt: "2026-11-18",
    },
    {
        id: 2,
        title: "Site e-commerce",
        description:
            "Créer une plateforme e-commerce avec gestion du catalogue et des commandes.",
        instructions:
            "Développer les fonctionnalités principales d'une boutique en ligne.",
        startDate: "2026-11-25",
        endDate: "2026-12-15",
        status: "en_revision",
        priority: "normale",
        progress: 90,
        technologies: ["Vue.js", "Laravel", "MySQL"],
        studentIds: [3],
        deliverables: [
            "Application fonctionnelle",
            "Documentation utilisateur",
        ],
        createdAt: "2026-11-22",
    },
    {
        id: 3,
        title: "API REST de gestion des tâches",
        description:
            "Concevoir une API REST permettant de gérer les tâches et les utilisateurs.",
        instructions:
            "Utiliser les bonnes pratiques Laravel, validation, ressources API et authentification.",
        startDate: "2026-11-10",
        endDate: "2026-11-28",
        status: "en_retard",
        priority: "urgente",
        progress: 45,
        technologies: ["Laravel", "PHP", "PostgreSQL"],
        studentIds: [4, 5],
        deliverables: [
            "API documentée",
            "Collection Postman",
            "Code source",
        ],
        createdAt: "2026-11-08",
    },
];

// -----------------------------------------------------
// CONSTANTS
// -----------------------------------------------------

const statusConfig: Record<
    ProjectStatus,
    { label: string; className: string }
> = {
    a_faire: {
        label: "À faire",
        className: "bg-slate-100 text-slate-700",
    },
    en_cours: {
        label: "En cours",
        className: "bg-blue-100 text-blue-700",
    },
    en_revision: {
        label: "En révision",
        className: "bg-amber-100 text-amber-700",
    },
    termine: {
        label: "Terminé",
        className: "bg-green-100 text-green-700",
    },
    en_retard: {
        label: "En retard",
        className: "bg-red-100 text-red-700",
    },
};

const priorityConfig: Record<
    ProjectPriority,
    { label: string; className: string }
> = {
    basse: {
        label: "Basse",
        className: "bg-slate-100 text-slate-600",
    },
    normale: {
        label: "Normale",
        className: "bg-blue-100 text-blue-700",
    },
    haute: {
        label: "Haute",
        className: "bg-orange-100 text-orange-700",
    },
    urgente: {
        label: "Urgente",
        className: "bg-red-100 text-red-700",
    },
};

// -----------------------------------------------------
// HELPERS
// -----------------------------------------------------

const emptyProject = (): Omit<Project, "id" | "createdAt"> => ({
    title: "",
    description: "",
    instructions: "",
    startDate: "",
    endDate: "",
    status: "a_faire",
    priority: "normale",
    progress: 0,
    technologies: [],
    studentIds: [],
    deliverables: [],
});

function getStudentName(studentId: number) {
    const student = students.find((item) => item.id === studentId);

    return student
        ? `${student.firstname} ${student.lastname}`
        : "Étudiant inconnu";
}

function formatDate(date: string) {
    if (!date) return "Non définie";

    return format(parseISO(date), "dd MMM yyyy", {
        locale: fr,
    });
}

function getInitials(student: Student) {
    return `${student.firstname[0]}${student.lastname[0]}`.toUpperCase();
}

// -----------------------------------------------------
// DATE PICKER
// -----------------------------------------------------

function ProjectDatePicker({
    value,
    onChange,
    placeholder,
}: {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
}) {
    const selectedDate = value ? parseISO(value) : undefined;

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    type="button"
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                >
                    <CalendarDays className="mr-2 h-4 w-4" />
                    {selectedDate
                        ? format(selectedDate, "dd MMMM yyyy", {
                              locale: fr,
                          })
                        : placeholder}
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) =>
                        onChange(date ? format(date, "yyyy-MM-dd") : "")
                    }
                    locale={fr}
                />
            </PopoverContent>
        </Popover>
    );
}

// -----------------------------------------------------
// MAIN COMPONENT
// -----------------------------------------------------

export default function WaveActionProjet() {
    const [projects, setProjects] = useState<Project[]>(initialProjects);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [priorityFilter, setPriorityFilter] = useState("all");

    const [formOpen, setFormOpen] = useState(false);
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);

    const [selectedProject, setSelectedProject] =
        useState<Project | null>(null);

    const [formData, setFormData] = useState(emptyProject());
    const [technologyInput, setTechnologyInput] = useState("");
    const [deliverableInput, setDeliverableInput] = useState("");

    const [deleteId, setDeleteId] = useState<number | null>(null);

    // -------------------------------------------------
    // STATISTICS
    // -------------------------------------------------

    const stats = useMemo(() => {
        const total = projects.length;

        return {
            total,
            todo: projects.filter((p) => p.status === "a_faire").length,
            ongoing: projects.filter((p) => p.status === "en_cours").length,
            review: projects.filter((p) => p.status === "en_revision").length,
            completed: projects.filter((p) => p.status === "termine").length,
            late: projects.filter((p) => p.status === "en_retard").length,
            average:
                total > 0
                    ? Math.round(
                          projects.reduce((sum, p) => sum + p.progress, 0) /
                              total,
                      )
                    : 0,
        };
    }, [projects]);

    // -------------------------------------------------
    // FILTERS
    // -------------------------------------------------

    const filteredProjects = useMemo(() => {
        return projects.filter((project) => {
            const searchMatch = [
                project.title,
                project.description,
                ...project.technologies,
                ...project.studentIds.map(getStudentName),
            ]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase());

            const statusMatch =
                statusFilter === "all" || project.status === statusFilter;

            const priorityMatch =
                priorityFilter === "all" ||
                project.priority === priorityFilter;

            return searchMatch && statusMatch && priorityMatch;
        });
    }, [projects, search, statusFilter, priorityFilter]);

    // -------------------------------------------------
    // FORM
    // -------------------------------------------------

    function openCreate() {
        setSelectedProject(null);
        setFormData(emptyProject());
        setTechnologyInput("");
        setDeliverableInput("");
        setFormOpen(true);
    }

    function openEdit(project: Project) {
        setSelectedProject(project);

        setFormData({
            title: project.title,
            description: project.description,
            instructions: project.instructions,
            startDate: project.startDate,
            endDate: project.endDate,
            status: project.status,
            priority: project.priority,
            progress: project.progress,
            technologies: [...project.technologies],
            studentIds: [...project.studentIds],
            deliverables: [...project.deliverables],
        });

        setTechnologyInput("");
        setDeliverableInput("");
        setFormOpen(true);
    }

    function updateForm<K extends keyof typeof formData>(
        key: K,
        value: (typeof formData)[K],
    ) {
        setFormData((prev) => ({
            ...prev,
            [key]: value,
        }));
    }

    function toggleStudent(studentId: number) {
        setFormData((prev) => ({
            ...prev,
            studentIds: prev.studentIds.includes(studentId)
                ? prev.studentIds.filter((id) => id !== studentId)
                : [...prev.studentIds, studentId],
        }));
    }

    function addTechnology() {
        const value = technologyInput.trim();

        if (!value) return;

        if (
            formData.technologies.some(
                (tech) => tech.toLowerCase() === value.toLowerCase(),
            )
        ) {
            setTechnologyInput("");
            return;
        }

        updateForm("technologies", [...formData.technologies, value]);
        setTechnologyInput("");
    }

    function removeTechnology(technology: string) {
        updateForm(
            "technologies",
            formData.technologies.filter((item) => item !== technology),
        );
    }

    function addDeliverable() {
        const value = deliverableInput.trim();

        if (!value) return;

        updateForm("deliverables", [...formData.deliverables, value]);
        setDeliverableInput("");
    }

    function removeDeliverable(index: number) {
        updateForm(
            "deliverables",
            formData.deliverables.filter((_, i) => i !== index),
        );
    }

    function saveProject() {
        if (
            !formData.title.trim() ||
            !formData.startDate ||
            !formData.endDate
        ) {
            return;
        }

        if (formData.endDate < formData.startDate) {
            return;
        }

        if (selectedProject) {
            setProjects((prev) =>
                prev.map((project) =>
                    project.id === selectedProject.id
                        ? { ...project, ...formData }
                        : project,
                ),
            );
        } else {
            const newProject: Project = {
                ...formData,
                id: Math.max(0, ...projects.map((p) => p.id)) + 1,
                createdAt: format(new Date(), "yyyy-MM-dd"),
            };

            setProjects((prev) => [newProject, ...prev]);
        }

        setFormOpen(false);
        setSelectedProject(null);
    }

    // -------------------------------------------------
    // DELETE
    // -------------------------------------------------

    function confirmDelete() {
        if (deleteId === null) return;

        setProjects((prev) => prev.filter((p) => p.id !== deleteId));

        setDeleteId(null);
        setDeleteOpen(false);

        if (selectedProject?.id === deleteId) {
            setDetailsOpen(false);
            setSelectedProject(null);
        }
    }

    // -------------------------------------------------
    // QUICK ACTIONS
    // -------------------------------------------------

    function updateStatus(project: Project, status: ProjectStatus) {
        setProjects((prev) =>
            prev.map((p) =>
                p.id === project.id
                    ? {
                          ...p,
                          status,
                          progress:
                              status === "termine" ? 100 : p.progress,
                      }
                    : p,
            ),
        );
    }

    function updateProgress(project: Project, progress: number) {
        setProjects((prev) =>
            prev.map((p) =>
                p.id === project.id
                    ? {
                          ...p,
                          progress,
                          status:
                              progress === 100
                                  ? "termine"
                                  : progress > 0
                                    ? "en_cours"
                                    : "a_faire",
                      }
                    : p,
            ),
        );
    }

    // -------------------------------------------------
    // EXPORT CSV
    // -------------------------------------------------

    function exportCSV() {
        const headers = [
            "Projet",
            "Description",
            "Début",
            "Fin",
            "Statut",
            "Priorité",
            "Progression",
            "Étudiants",
            "Technologies",
        ];

        const rows = filteredProjects.map((p) => [
            p.title,
            p.description,
            p.startDate,
            p.endDate,
            statusConfig[p.status].label,
            priorityConfig[p.priority].label,
            `${p.progress}%`,
            p.studentIds.map(getStudentName).join(", "),
            p.technologies.join(", "),
        ]);

        const csv = [headers, ...rows]
            .map((row) =>
                row
                    .map(
                        (value) =>
                            `"${String(value).replace(/"/g, '""')}"`,
                    )
                    .join(";"),
            )
            .join("\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "projets-vague.csv";
        link.click();

        URL.revokeObjectURL(url);
    }

    // -------------------------------------------------
    // RENDER
    // -------------------------------------------------

    return (
        <ContainerScrollbar height="75vh">
            <div className="space-y-6 pr-2">

                {/* HEADER */}

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="flex items-center gap-2">
                            <FolderKanban className="h-5 w-5 text-primary" />
                            <h2 className="text-xl font-semibold">
                                Gestion des projets
                            </h2>
                        </div>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Gérez les projets, les étudiants et leur progression.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant="outline"
                            onClick={exportCSV}
                            disabled={filteredProjects.length === 0}
                        >
                            <Download className="mr-2 h-4 w-4" />
                            Exporter
                        </Button>

                        <Button onClick={openCreate}>
                            <Plus className="mr-2 h-4 w-4" />
                            Nouveau projet
                        </Button>
                    </div>
                </div>

                {/* STATISTICS */}

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatCard
                        title="Total projets"
                        value={stats.total}
                        icon={<FolderKanban className="h-5 w-5" />}
                        description="Tous les projets"
                    />

                    <StatCard
                        title="En cours"
                        value={stats.ongoing}
                        icon={<Clock3 className="h-5 w-5" />}
                        description={`${stats.review} en révision`}
                    />

                    <StatCard
                        title="Terminés"
                        value={stats.completed}
                        icon={<CheckCircle2 className="h-5 w-5" />}
                        description="Projets finalisés"
                    />

                    <StatCard
                        title="En retard"
                        value={stats.late}
                        icon={<AlertTriangle className="h-5 w-5" />}
                        description="À surveiller"
                    />
                </div>

                {/* GLOBAL PROGRESS */}

                <Card>
                    <CardContent className="p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <p className="text-sm font-medium">
                                    Progression globale des projets
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Moyenne de progression de tous les projets
                                </p>
                            </div>

                            <span className="text-2xl font-bold tabular-nums">
                                {stats.average}%
                            </span>
                        </div>

                        <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                            <div
                                className="h-full rounded-full bg-primary transition-all"
                                style={{ width: `${stats.average}%` }}
                            />
                        </div>

                        <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                            <span>{stats.todo} à faire</span>
                            <span>{stats.ongoing} en cours</span>
                            <span>{stats.completed} terminés</span>
                            <span>{stats.late} en retard</span>
                        </div>
                    </CardContent>
                </Card>

                {/* FILTERS */}

                <div className="flex flex-col gap-3 md:flex-row">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Rechercher un projet, étudiant, technologie..."
                            className="pl-9"
                        />
                    </div>

                    <Select
                        value={statusFilter}
                        onValueChange={setStatusFilter}
                    >
                        <SelectTrigger className="w-full md:w-[180px]">
                            <SelectValue placeholder="Tous les statuts" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">Tous les statuts</SelectItem>
                            <SelectItem value="a_faire">À faire</SelectItem>
                            <SelectItem value="en_cours">En cours</SelectItem>
                            <SelectItem value="en_revision">En révision</SelectItem>
                            <SelectItem value="termine">Terminé</SelectItem>
                            <SelectItem value="en_retard">En retard</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select
                        value={priorityFilter}
                        onValueChange={setPriorityFilter}
                    >
                        <SelectTrigger className="w-full md:w-[170px]">
                            <SelectValue placeholder="Priorité" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">Toutes priorités</SelectItem>
                            <SelectItem value="basse">Basse</SelectItem>
                            <SelectItem value="normale">Normale</SelectItem>
                            <SelectItem value="haute">Haute</SelectItem>
                            <SelectItem value="urgente">Urgente</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* PROJECT LIST */}

                <div className="flex items-center justify-between">
                    <h3 className="font-semibold">
                        Liste des projets
                    </h3>

                    <span className="text-xs text-muted-foreground">
                        {filteredProjects.length} résultat(s)
                    </span>
                </div>

                {filteredProjects.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
                        <FolderKanban className="mb-3 h-10 w-10 text-muted-foreground" />

                        <p className="font-medium">Aucun projet trouvé</p>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Modifiez vos filtres ou créez un nouveau projet.
                        </p>

                        <Button
                            className="mt-4"
                            size="sm"
                            onClick={openCreate}
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Créer un projet
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredProjects.map((project) => (
                            <Card
                                key={project.id}
                                className="transition-shadow hover:shadow-sm"
                            >
                                <CardContent className="p-4">
                                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h4 className="font-semibold">
                                                    {project.title}
                                                </h4>

                                                <Badge
                                                    variant="secondary"
                                                    className={statusConfig[project.status].className}
                                                >
                                                    {statusConfig[project.status].label}
                                                </Badge>

                                                <Badge
                                                    variant="secondary"
                                                    className={priorityConfig[project.priority].className}
                                                >
                                                    <Flag className="mr-1 h-3 w-3" />
                                                    {priorityConfig[project.priority].label}
                                                </Badge>
                                            </div>

                                            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                                                {project.description}
                                            </p>

                                            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1.5">
                                                    <CalendarDays className="h-3.5 w-3.5" />
                                                    {formatDate(project.startDate)}
                                                </span>

                                                <span className="flex items-center gap-1.5">
                                                    <CalendarCheck className="h-3.5 w-3.5" />
                                                    {formatDate(project.endDate)}
                                                </span>

                                                <span className="flex items-center gap-1.5">
                                                    <Users className="h-3.5 w-3.5" />
                                                    {project.studentIds.length} étudiant(s)
                                                </span>
                                            </div>

                                            {/* ASSIGNED STUDENTS */}

                                            <div className="mt-4 flex flex-wrap items-center gap-2">
                                                <span className="text-xs text-muted-foreground">
                                                    Attribué à :
                                                </span>

                                                {project.studentIds.length === 0 ? (
                                                    <span className="text-xs italic text-muted-foreground">
                                                        Aucun étudiant
                                                    </span>
                                                ) : (
                                                    project.studentIds.map((id) => {
                                                        const student = students.find(
                                                            (s) => s.id === id,
                                                        );

                                                        if (!student) return null;

                                                        return (
                                                            <div
                                                                key={id}
                                                                title={`${student.firstname} ${student.lastname}`}
                                                                className="flex items-center gap-1.5 rounded-full border bg-muted/40 py-1 pl-1 pr-2"
                                                            >
                                                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                                                                    {getInitials(student)}
                                                                </div>

                                                                <span className="text-xs">
                                                                    {student.firstname}
                                                                </span>
                                                            </div>
                                                        );
                                                    })
                                                )}
                                            </div>

                                            {/* TECHNOLOGIES */}

                                            {project.technologies.length > 0 && (
                                                <div className="mt-3 flex flex-wrap gap-1.5">
                                                    {project.technologies.map((tech) => (
                                                        <Badge
                                                            key={tech}
                                                            variant="outline"
                                                            className="text-[11px] font-normal"
                                                        >
                                                            {tech}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        {/* PROGRESS AND ACTIONS */}

                                        <div className="flex w-full flex-col gap-3 lg:w-48">
                                            <div>
                                                <div className="mb-2 flex items-center justify-between">
                                                    <span className="text-xs text-muted-foreground">
                                                        Progression
                                                    </span>

                                                    <span className="text-sm font-semibold tabular-nums">
                                                        {project.progress}%
                                                    </span>
                                                </div>

                                                <div className="h-2 overflow-hidden rounded-full bg-muted">
                                                    <div
                                                        className="h-full rounded-full bg-primary transition-all"
                                                        style={{
                                                            width: `${project.progress}%`,
                                                        }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => {
                                                        setSelectedProject(project);
                                                        setDetailsOpen(true);
                                                    }}
                                                >
                                                    <Eye className="mr-2 h-4 w-4" />
                                                    Détails
                                                </Button>

                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                        >
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>

                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem
                                                            onClick={() => {
                                                                setSelectedProject(project);
                                                                setDetailsOpen(true);
                                                            }}
                                                        >
                                                            <Eye className="mr-2 h-4 w-4" />
                                                            Voir le projet
                                                        </DropdownMenuItem>

                                                        <DropdownMenuItem
                                                            onClick={() => openEdit(project)}
                                                        >
                                                            <Pencil className="mr-2 h-4 w-4" />
                                                            Modifier
                                                        </DropdownMenuItem>

                                                        <DropdownMenuSeparator />

                                                        <DropdownMenuItem
                                                            onClick={() =>
                                                                updateStatus(project, "en_cours")
                                                            }
                                                        >
                                                            <Clock3 className="mr-2 h-4 w-4" />
                                                            Démarrer
                                                        </DropdownMenuItem>

                                                        <DropdownMenuItem
                                                            onClick={() =>
                                                                updateStatus(project, "termine")
                                                            }
                                                        >
                                                            <CheckCircle2 className="mr-2 h-4 w-4" />
                                                            Marquer terminé
                                                        </DropdownMenuItem>

                                                        <DropdownMenuSeparator />

                                                        <DropdownMenuItem
                                                            className="text-destructive focus:text-destructive"
                                                            onClick={() => {
                                                                setDeleteId(project.id);
                                                                setDeleteOpen(true);
                                                            }}
                                                        >
                                                            <Trash2 className="mr-2 h-4 w-4" />
                                                            Supprimer
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* CREATE / EDIT DIALOG */}

                <Dialog open={formOpen} onOpenChange={setFormOpen}>
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>
                                {selectedProject
                                    ? "Modifier le projet"
                                    : "Créer un nouveau projet"}
                            </DialogTitle>

                            <DialogDescription>
                                Configurez les informations, les dates et les étudiants attribués.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-5 py-2">

                            {/* GENERAL INFORMATION */}

                            <section className="space-y-3">
                                <h4 className="flex items-center gap-2 text-sm font-semibold">
                                    <FileText className="h-4 w-4 text-primary" />
                                    Informations générales
                                </h4>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">
                                        Nom du projet *
                                    </label>

                                    <Input
                                        value={formData.title}
                                        onChange={(e) =>
                                            updateForm("title", e.target.value)
                                        }
                                        placeholder="Ex : Application de gestion..."
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">
                                        Description
                                    </label>

                                    <Textarea
                                        value={formData.description}
                                        onChange={(e) =>
                                            updateForm("description", e.target.value)
                                        }
                                        placeholder="Décrivez le projet..."
                                        rows={3}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">
                                        Consignes et instructions
                                    </label>

                                    <Textarea
                                        value={formData.instructions}
                                        onChange={(e) =>
                                            updateForm("instructions", e.target.value)
                                        }
                                        placeholder="Précisez les exigences et les consignes..."
                                        rows={3}
                                    />
                                </div>
                            </section>

                            <Separator />

                            {/* DATES */}

                            <section className="space-y-3">
                                <h4 className="flex items-center gap-2 text-sm font-semibold">
                                    <CalendarDays className="h-4 w-4 text-primary" />
                                    Planning du projet
                                </h4>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">
                                            Date de début *
                                        </label>

                                        <ProjectDatePicker
                                            value={formData.startDate}
                                            onChange={(value) =>
                                                updateForm("startDate", value)
                                            }
                                            placeholder="Date de début"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">
                                            Date de fin *
                                        </label>

                                        <ProjectDatePicker
                                            value={formData.endDate}
                                            onChange={(value) =>
                                                updateForm("endDate", value)
                                            }
                                            placeholder="Date de fin"
                                        />
                                    </div>
                                </div>
                            </section>

                            <Separator />

                            {/* STATUS AND PRIORITY */}

                            <section className="space-y-3">
                                <h4 className="flex items-center gap-2 text-sm font-semibold">
                                    <Target className="h-4 w-4 text-primary" />
                                    Suivi du projet
                                </h4>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">
                                            Statut
                                        </label>

                                        <Select
                                            value={formData.status}
                                            onValueChange={(value) =>
                                                updateForm(
                                                    "status",
                                                    value as ProjectStatus,
                                                )
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>

                                            <SelectContent>
                                                <SelectItem value="a_faire">
                                                    À faire
                                                </SelectItem>
                                                <SelectItem value="en_cours">
                                                    En cours
                                                </SelectItem>
                                                <SelectItem value="en_revision">
                                                    En révision
                                                </SelectItem>
                                                <SelectItem value="termine">
                                                    Terminé
                                                </SelectItem>
                                                <SelectItem value="en_retard">
                                                    En retard
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">
                                            Priorité
                                        </label>

                                        <Select
                                            value={formData.priority}
                                            onValueChange={(value) =>
                                                updateForm(
                                                    "priority",
                                                    value as ProjectPriority,
                                                )
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>

                                            <SelectContent>
                                                <SelectItem value="basse">
                                                    Basse
                                                </SelectItem>
                                                <SelectItem value="normale">
                                                    Normale
                                                </SelectItem>
                                                <SelectItem value="haute">
                                                    Haute
                                                </SelectItem>
                                                <SelectItem value="urgente">
                                                    Urgente
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <label className="text-sm font-medium">
                                            Progression
                                        </label>

                                        <span className="text-sm font-semibold">
                                            {formData.progress}%
                                        </span>
                                    </div>

                                    <input
                                        type="range"
                                        min={0}
                                        max={100}
                                        step={5}
                                        value={formData.progress}
                                        onChange={(e) =>
                                            updateForm(
                                                "progress",
                                                Number(e.target.value),
                                            )
                                        }
                                        className="w-full accent-primary"
                                    />
                                </div>
                            </section>

                            <Separator />

                            {/* STUDENTS */}

                            <section className="space-y-3">
                                <div>
                                    <h4 className="flex items-center gap-2 text-sm font-semibold">
                                        <Users className="h-4 w-4 text-primary" />
                                        Attribution aux étudiants
                                    </h4>

                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Sélectionnez un ou plusieurs étudiants pour ce projet.
                                    </p>
                                </div>

                                <div className="max-h-48 space-y-2 overflow-y-auto rounded-lg border p-3">
                                    {students.map((student) => (
                                        <label
                                            key={student.id}
                                            className="flex cursor-pointer items-center gap-3 rounded-md p-2 hover:bg-muted/50"
                                        >
                                            <Checkbox
                                                checked={formData.studentIds.includes(
                                                    student.id,
                                                )}
                                                onCheckedChange={() =>
                                                    toggleStudent(student.id)
                                                }
                                            />

                                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                                                {getInitials(student)}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium">
                                                    {student.firstname} {student.lastname}
                                                </p>

                                                <p className="text-xs text-muted-foreground">
                                                    {student.email}
                                                </p>
                                            </div>
                                        </label>
                                    ))}
                                </div>

                                <p className="text-xs text-muted-foreground">
                                    {formData.studentIds.length} étudiant(s) sélectionné(s)
                                </p>
                            </section>

                            <Separator />

                            {/* TECHNOLOGIES */}

                            <section className="space-y-3">
                                <h4 className="flex items-center gap-2 text-sm font-semibold">
                                    <Code2 className="h-4 w-4 text-primary" />
                                    Technologies utilisées
                                </h4>

                                <div className="flex gap-2">
                                    <Input
                                        value={technologyInput}
                                        onChange={(e) =>
                                            setTechnologyInput(e.target.value)
                                        }
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault();
                                                addTechnology();
                                            }
                                        }}
                                        placeholder="Ex : Laravel, React..."
                                    />

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={addTechnology}
                                    >
                                        Ajouter
                                    </Button>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {formData.technologies.map((tech) => (
                                        <Badge
                                            key={tech}
                                            variant="secondary"
                                            className="gap-1"
                                        >
                                            {tech}

                                            <button
                                                type="button"
                                                onClick={() => removeTechnology(tech)}
                                                aria-label={`Retirer ${tech}`}
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </Badge>
                                    ))}
                                </div>
                            </section>

                            <Separator />

                            {/* DELIVERABLES */}

                            <section className="space-y-3">
                                <h4 className="flex items-center gap-2 text-sm font-semibold">
                                    <ListChecks className="h-4 w-4 text-primary" />
                                    Livrables attendus
                                </h4>

                                <div className="flex gap-2">
                                    <Input
                                        value={deliverableInput}
                                        onChange={(e) =>
                                            setDeliverableInput(e.target.value)
                                        }
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault();
                                                addDeliverable();
                                            }
                                        }}
                                        placeholder="Ex : Code source GitHub..."
                                    />

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={addDeliverable}
                                    >
                                        Ajouter
                                    </Button>
                                </div>

                                <div className="space-y-2">
                                    {formData.deliverables.map((item, index) => (
                                        <div
                                            key={`${item}-${index}`}
                                            className="flex items-center justify-between gap-2 rounded-md border p-2"
                                        >
                                            <span className="text-sm">{item}</span>

                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => removeDeliverable(index)}
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => setFormOpen(false)}
                            >
                                Annuler
                            </Button>

                            <Button
                                onClick={saveProject}
                                disabled={
                                    !formData.title.trim() ||
                                    !formData.startDate ||
                                    !formData.endDate ||
                                    formData.endDate < formData.startDate
                                }
                            >
                                {selectedProject
                                    ? "Enregistrer les modifications"
                                    : "Créer le projet"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* PROJECT DETAILS */}

                <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                        {selectedProject && (
                            <>
                                <DialogHeader>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Badge
                                            variant="secondary"
                                            className={statusConfig[selectedProject.status].className}
                                        >
                                            {statusConfig[selectedProject.status].label}
                                        </Badge>

                                        <Badge
                                            variant="secondary"
                                            className={priorityConfig[selectedProject.priority].className}
                                        >
                                            {priorityConfig[selectedProject.priority].label}
                                        </Badge>
                                    </div>

                                    <DialogTitle className="text-xl">
                                        {selectedProject.title}
                                    </DialogTitle>

                                    <DialogDescription>
                                        Projet créé le {formatDate(selectedProject.createdAt)}
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="space-y-5 py-2">
                                    <section>
                                        <h4 className="mb-2 text-sm font-semibold">
                                            Description
                                        </h4>

                                        <p className="text-sm leading-6 text-muted-foreground">
                                            {selectedProject.description || "Aucune description."}
                                        </p>
                                    </section>

                                    <section>
                                        <h4 className="mb-2 text-sm font-semibold">
                                            Consignes
                                        </h4>

                                        <p className="text-sm leading-6 text-muted-foreground">
                                            {selectedProject.instructions || "Aucune consigne."}
                                        </p>
                                    </section>

                                    <Separator />

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="rounded-lg border p-3">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <CalendarDays className="h-4 w-4" />
                                                Début
                                            </div>

                                            <p className="mt-2 text-sm font-semibold">
                                                {formatDate(selectedProject.startDate)}
                                            </p>
                                        </div>

                                        <div className="rounded-lg border p-3">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <CalendarCheck className="h-4 w-4" />
                                                Fin
                                            </div>

                                            <p className="mt-2 text-sm font-semibold">
                                                {formatDate(selectedProject.endDate)}
                                            </p>
                                        </div>
                                    </div>

                                    <section>
                                        <div className="mb-2 flex items-center justify-between">
                                            <h4 className="text-sm font-semibold">
                                                Progression
                                            </h4>

                                            <span className="text-sm font-bold">
                                                {selectedProject.progress}%
                                            </span>
                                        </div>

                                        <div className="h-2 overflow-hidden rounded-full bg-muted">
                                            <div
                                                className="h-full rounded-full bg-primary"
                                                style={{
                                                    width: `${selectedProject.progress}%`,
                                                }}
                                            />
                                        </div>

                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {[0, 25, 50, 75, 100].map((value) => (
                                                <Button
                                                    key={value}
                                                    size="sm"
                                                    variant={
                                                        selectedProject.progress === value
                                                            ? "default"
                                                            : "outline"
                                                    }
                                                    onClick={() =>
                                                        updateProgress(
                                                            selectedProject,
                                                            value,
                                                        )
                                                    }
                                                >
                                                    {value}%
                                                </Button>
                                            ))}
                                        </div>
                                    </section>

                                    <Separator />

                                    <section>
                                        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                                            <Users className="h-4 w-4" />
                                            Étudiants attribués
                                        </h4>

                                        {selectedProject.studentIds.length === 0 ? (
                                            <p className="text-sm text-muted-foreground">
                                                Aucun étudiant attribué.
                                            </p>
                                        ) : (
                                            <div className="space-y-2">
                                                {selectedProject.studentIds.map((id) => {
                                                    const student = students.find(
                                                        (s) => s.id === id,
                                                    );

                                                    if (!student) return null;

                                                    return (
                                                        <div
                                                            key={id}
                                                            className="flex items-center gap-3 rounded-lg border p-3"
                                                        >
                                                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                                                                {getInitials(student)}
                                                            </div>

                                                            <div>
                                                                <p className="text-sm font-medium">
                                                                    {student.firstname} {student.lastname}
                                                                </p>

                                                                <p className="text-xs text-muted-foreground">
                                                                    {student.email}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </section>

                                    <Separator />

                                    <section>
                                        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                                            <Code2 className="h-4 w-4" />
                                            Technologies
                                        </h4>

                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.technologies.length > 0 ? (
                                                selectedProject.technologies.map((tech) => (
                                                    <Badge key={tech} variant="outline">
                                                        {tech}
                                                    </Badge>
                                                ))
                                            ) : (
                                                <span className="text-sm text-muted-foreground">
                                                    Aucune technologie renseignée.
                                                </span>
                                            )}
                                        </div>
                                    </section>

                                    <Separator />

                                    <section>
                                        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                                            <ListChecks className="h-4 w-4" />
                                            Livrables attendus
                                        </h4>

                                        {selectedProject.deliverables.length > 0 ? (
                                            <div className="space-y-2">
                                                {selectedProject.deliverables.map(
                                                    (item, index) => (
                                                        <div
                                                            key={`${item}-${index}`}
                                                            className="flex items-center gap-2 text-sm"
                                                        >
                                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-muted-foreground" />
                                                            {item}
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-muted-foreground">
                                                Aucun livrable défini.
                                            </p>
                                        )}
                                    </section>
                                </div>

                                <DialogFooter>
                                    <Button
                                        variant="outline"
                                        onClick={() => setDetailsOpen(false)}
                                    >
                                        Fermer
                                    </Button>

                                    <Button
                                        onClick={() => {
                                            setDetailsOpen(false);
                                            openEdit(selectedProject);
                                        }}
                                    >
                                        <Pencil className="mr-2 h-4 w-4" />
                                        Modifier
                                    </Button>
                                </DialogFooter>
                            </>
                        )}
                    </DialogContent>
                </Dialog>

                {/* DELETE CONFIRMATION */}

                <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Supprimer le projet ?</DialogTitle>

                            <DialogDescription>
                                Cette action supprimera le projet de cette liste.
                                Cette opération est irréversible.
                            </DialogDescription>
                        </DialogHeader>

                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => setDeleteOpen(false)}
                            >
                                Annuler
                            </Button>

                            <Button
                                variant="destructive"
                                onClick={confirmDelete}
                            >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Supprimer
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </ContainerScrollbar>
    );
}

// -----------------------------------------------------
// STAT CARD
// -----------------------------------------------------

function StatCard({
    title,
    value,
    icon,
    description,
}: {
    title: string;
    value: number;
    icon: React.ReactNode;
    description: string;
}) {
    return (
        <Card>
            <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2">
                    <p className="text-sm text-muted-foreground">
                        {title}
                    </p>

                    <div className="rounded-lg bg-primary/10 p-2 text-primary">
                        {icon}
                    </div>
                </div>

                <p className="mt-2 text-2xl font-bold tabular-nums">
                    {value}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                    {description}
                </p>
            </CardContent>
        </Card>
    );
}
