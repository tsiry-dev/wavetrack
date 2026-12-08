
import { useMemo, useState } from "react";
import {
    Award,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    Clock,
    Download,
    Eye,
    FileText,
    Pencil,
    Plus,
    Search,
    Trash2,
    Trophy,
    Users,
    XCircle,
    MoreHorizontal,
    BarChart3,
    Check,
} from "lucide-react";

import ContainerScrollbar from "@/components/ui/container-scrollbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ExamStatus = "upcoming" | "completed" | "draft";
type ExamType = "quiz" | "practical" | "project" | "final";
type ResultStatus = "graded" | "pending" | "absent";

interface Student {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
}

interface ExamResult {
    studentId: number;
    score: number | null;
    status: ResultStatus;
    comment?: string;
}

interface Exam {
    id: number;
    title: string;
    subject: string;
    description: string;
    type: ExamType;
    status: ExamStatus;
    date: string;
    duration: number;
    totalPoints: number;
    results: ExamResult[];
}

const students: Student[] = [
    { id: 1, firstname: "Jean", lastname: "Rakoto", email: "jean@gmail.com" },
    { id: 2, firstname: "Marie", lastname: "Rabe", email: "marie@gmail.com" },
    { id: 3, firstname: "Paul", lastname: "Andria", email: "paul@gmail.com" },
    { id: 4, firstname: "Sarah", lastname: "Rasoa", email: "sarah@gmail.com" },
    { id: 5, firstname: "David", lastname: "Randria", email: "david@gmail.com" },
    { id: 6, firstname: "Nina", lastname: "Rakoto", email: "nina@gmail.com" },
    { id: 7, firstname: "Kevin", lastname: "Rabe", email: "kevin@gmail.com" },
    { id: 8, firstname: "Lina", lastname: "Andria", email: "lina@gmail.com" },
];

const initialExams: Exam[] = [
    {
        id: 1,
        title: "Évaluation JavaScript",
        subject: "JavaScript",
        description: "Fonctions, tableaux, conditions et méthodes natives.",
        type: "quiz",
        status: "upcoming",
        date: "2026-12-06",
        duration: 90,
        totalPoints: 20,
        results: students.map((student) => ({
            studentId: student.id,
            score: null,
            status: "pending",
        })),
    },
    {
        id: 2,
        title: "Mini-projet Laravel",
        subject: "Laravel",
        description: "Création d'une API CRUD avec validation et relations.",
        type: "project",
        status: "completed",
        date: "2026-11-28",
        duration: 180,
        totalPoints: 40,
        results: students.map((student, index) => ({
            studentId: student.id,
            score: [34, 29, 32, 25, 18, 36, 30, 27][index],
            status: "graded",
        })),
    },
    {
        id: 3,
        title: "Examen HTML & CSS",
        subject: "HTML / CSS",
        description: "Intégration responsive d'une interface web.",
        type: "practical",
        status: "draft",
        date: "2026-12-15",
        duration: 120,
        totalPoints: 30,
        results: students.map((student) => ({
            studentId: student.id,
            score: null,
            status: "pending",
        })),
    },
];

const typeLabels: Record<ExamType, string> = {
    quiz: "Quiz",
    practical: "Pratique",
    project: "Projet",
    final: "Examen final",
};

const statusLabels: Record<ExamStatus, string> = {
    upcoming: "À venir",
    completed: "Terminé",
    draft: "Brouillon",
};

const resultLabels: Record<ResultStatus, string> = {
    graded: "Noté",
    pending: "En attente",
    absent: "Absent",
};

const emptyForm = {
    title: "",
    subject: "",
    description: "",
    type: "quiz" as ExamType,
    date: "",
    duration: "90",
    totalPoints: "20",
};

export default function WaveActionExamen() {
    const [exams, setExams] = useState<Exam[]>(initialExams);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");

    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [formOpen, setFormOpen] = useState(false);
    const [detailOpen, setDetailOpen] = useState(false);
    const [gradingOpen, setGradingOpen] = useState(false);

    const [selectedExam, setSelectedExam] = useState<Exam | null>(null);

    const [gradingResults, setGradingResults] = useState<ExamResult[]>([]);

    // Statistiques générales
    const stats = useMemo(() => {
        const completed = exams.filter(
            (exam) => exam.status === "completed"
        );

        const upcoming = exams.filter(
            (exam) => exam.status === "upcoming"
        );

        const allResults = completed.flatMap((exam) =>
            exam.results.filter(
                (result) => result.status === "graded" && result.score !== null
            )
        );

        const average = allResults.length
            ? allResults.reduce((sum, result) => sum + (result.score ?? 0), 0)
                / allResults.length
            : 0;

        return {
            total: exams.length,
            upcoming: upcoming.length,
            completed: completed.length,
            average: average.toFixed(1),
        };
    }, [exams]);

    // Filtrage
    const filteredExams = useMemo(() => {
        return exams.filter((exam) => {
            const matchesSearch =
                exam.title.toLowerCase().includes(search.toLowerCase()) ||
                exam.subject.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "all" || exam.status === statusFilter;

            const matchesType =
                typeFilter === "all" || exam.type === typeFilter;

            return matchesSearch && matchesStatus && matchesType;
        });
    }, [exams, search, statusFilter, typeFilter]);

    // Statistiques d'un examen
    const getExamStats = (exam: Exam) => {
        const graded = exam.results.filter(
            (result) => result.status === "graded" && result.score !== null
        );

        const absent = exam.results.filter(
            (result) => result.status === "absent"
        ).length;

        const average = graded.length
            ? graded.reduce((sum, result) => sum + (result.score ?? 0), 0)
                / graded.length
            : 0;

        const passed = graded.filter(
            (result) =>
                (result.score ?? 0) >= exam.totalPoints * 0.5
        ).length;

        const best = graded.length
            ? Math.max(...graded.map((result) => result.score ?? 0))
            : 0;

        return {
            graded: graded.length,
            pending: exam.results.filter(
                (result) => result.status === "pending"
            ).length,
            absent,
            average,
            best,
            passed,
            successRate: graded.length
                ? Math.round((passed / graded.length) * 100)
                : 0,
        };
    };

    // Ouvrir création
    const openCreate = () => {
        setEditingId(null);
        setForm(emptyForm);
        setFormOpen(true);
    };

    // Ouvrir modification
    const openEdit = (exam: Exam) => {
        setEditingId(exam.id);

        setForm({
            title: exam.title,
            subject: exam.subject,
            description: exam.description,
            type: exam.type,
            date: exam.date,
            duration: String(exam.duration),
            totalPoints: String(exam.totalPoints),
        });

        setFormOpen(true);
    };

    // Enregistrer examen
    const saveExam = () => {
        if (
            !form.title.trim() ||
            !form.subject.trim() ||
            !form.date ||
            Number(form.duration) <= 0 ||
            Number(form.totalPoints) <= 0
        ) {
            return;
        }

        if (editingId !== null) {
            setExams((previous) =>
                previous.map((exam) =>
                    exam.id === editingId
                        ? {
                            ...exam,
                            ...form,
                            duration: Number(form.duration),
                            totalPoints: Number(form.totalPoints),
                        }
                        : exam
                )
            );
        } else {
            const newExam: Exam = {
                id: Date.now(),
                ...form,
                duration: Number(form.duration),
                totalPoints: Number(form.totalPoints),
                status: "upcoming",
                results: students.map((student) => ({
                    studentId: student.id,
                    score: null,
                    status: "pending",
                })),
            };

            setExams((previous) => [newExam, ...previous]);
        }

        setFormOpen(false);
        setForm(emptyForm);
        setEditingId(null);
    };

    // Supprimer examen
    const deleteExam = (exam: Exam) => {
        if (!window.confirm(`Supprimer l'examen "${exam.title}" ?`)) return;

        setExams((previous) =>
            previous.filter((item) => item.id !== exam.id)
        );

        if (selectedExam?.id === exam.id) {
            setSelectedExam(null);
            setDetailOpen(false);
        }
    };

    // Consulter examen
    const openDetails = (exam: Exam) => {
        setSelectedExam(exam);
        setDetailOpen(true);
    };

    // Ouvrir notation
    const openGrading = (exam: Exam) => {
        setSelectedExam(exam);

        setGradingResults(
            exam.results.map((result) => ({ ...result }))
        );

        setGradingOpen(true);
    };

    // Modifier une note
    const updateGrade = (
        studentId: number,
        score: number | null
    ) => {
        setGradingResults((previous) =>
            previous.map((result) =>
                result.studentId === studentId
                    ? {
                        ...result,
                        score,
                        status: score === null ? "pending" : "graded",
                    }
                    : result
            )
        );
    };

    // Modifier statut d'un élève
    const updateResultStatus = (
        studentId: number,
        status: ResultStatus
    ) => {
        setGradingResults((previous) =>
            previous.map((result) =>
                result.studentId === studentId
                    ? {
                        ...result,
                        status,
                        score: status === "absent" || status === "pending"
                            ? null
                            : result.score,
                    }
                    : result
            )
        );
    };

    // Enregistrer les notes
    const saveGrades = () => {
        if (!selectedExam) return;

        const invalid = gradingResults.some(
            (result) =>
                result.score !== null &&
                (
                    result.score < 0 ||
                    result.score > selectedExam.totalPoints
                )
        );

        if (invalid) return;

        const updatedExam: Exam = {
            ...selectedExam,
            results: gradingResults,
        };

        setExams((previous) =>
            previous.map((exam) =>
                exam.id === selectedExam.id
                    ? updatedExam
                    : exam
            )
        );

        setSelectedExam(updatedExam);
        setGradingOpen(false);
    };

    // Terminer un examen
    const completeExam = (exam: Exam) => {
        if (!window.confirm("Confirmer la clôture de cet examen ?")) return;

        setExams((previous) =>
            previous.map((item) =>
                item.id === exam.id
                    ? { ...item, status: "completed" }
                    : item
            )
        );
    };

    // Exporter les résultats CSV
    const exportResults = (exam: Exam) => {
        const rows = [
            ["Élève", "Email", "Note", "Note maximale", "Statut", "Commentaire"],
            ...exam.results.map((result) => {
                const student = students.find(
                    (item) => item.id === result.studentId
                );

                return [
                    student
                        ? `${student.firstname} ${student.lastname}`
                        : "",
                    student?.email ?? "",
                    result.score === null ? "" : String(result.score),
                    String(exam.totalPoints),
                    resultLabels[result.status],
                    result.comment ?? "",
                ];
            }),
        ];

        const csv = rows
            .map((row) =>
                row.map((value) =>
                    `"${String(value).replaceAll('"', '""')}"`
                ).join(";")
            )
            .join("\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `resultats-${exam.title.replaceAll(" ", "-")}.csv`;
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <ContainerScrollbar height="75vh">
            <div className="space-y-6 pb-5">

                {/* HEADER */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <BookOpen className="size-5" />
                            </div>

                            <h2 className="text-lg font-semibold">
                                Gestion des examens
                            </h2>
                        </div>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Organisez les évaluations et suivez les résultats de vos élèves.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button variant="outline" onClick={() => {
                            const completed = exams.filter(
                                (exam) => exam.status === "completed"
                            );

                            completed.forEach(exportResults);
                        }}>
                            <Download className="mr-2 size-4" />
                            Exporter les résultats
                        </Button>

                        <Button onClick={openCreate}>
                            <Plus className="mr-2 size-4" />
                            Nouvel examen
                        </Button>
                    </div>
                </div>

                {/* STATISTIQUES */}
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatCard
                        label="Total examens"
                        value={stats.total}
                        icon={FileText}
                        color="text-primary"
                        bg="bg-primary/10"
                    />

                    <StatCard
                        label="À venir"
                        value={stats.upcoming}
                        icon={CalendarDays}
                        color="text-blue-600"
                        bg="bg-blue-50"
                    />

                    <StatCard
                        label="Terminés"
                        value={stats.completed}
                        icon={CheckCircle2}
                        color="text-emerald-600"
                        bg="bg-emerald-50"
                    />

                    <StatCard
                        label="Moyenne générale"
                        value={`${stats.average}/20`}
                        icon={Trophy}
                        color="text-amber-600"
                        bg="bg-amber-50"
                    />
                </div>

                {/* FILTRES */}
                <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Rechercher un examen..."
                            className="pl-9"
                        />
                    </div>

                    <Select
                        value={statusFilter}
                        onValueChange={setStatusFilter}
                    >
                        <SelectTrigger className="sm:w-44">
                            <SelectValue placeholder="Tous les statuts" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">Tous les statuts</SelectItem>
                            <SelectItem value="upcoming">À venir</SelectItem>
                            <SelectItem value="completed">Terminés</SelectItem>
                            <SelectItem value="draft">Brouillons</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select
                        value={typeFilter}
                        onValueChange={setTypeFilter}
                    >
                        <SelectTrigger className="sm:w-44">
                            <SelectValue placeholder="Tous les types" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">Tous les types</SelectItem>
                            <SelectItem value="quiz">Quiz</SelectItem>
                            <SelectItem value="practical">Pratique</SelectItem>
                            <SelectItem value="project">Projet</SelectItem>
                            <SelectItem value="final">Examen final</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* LISTE DES EXAMENS */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold">
                            Liste des examens
                        </h3>

                        <span className="text-xs text-muted-foreground">
                            {filteredExams.length} résultat(s)
                        </span>
                    </div>

                    {filteredExams.map((exam) => {
                        const examStats = getExamStats(exam);

                        return (
                            <div
                                key={exam.id}
                                className="rounded-xl border bg-card p-4 transition hover:border-primary/30"
                            >
                                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h4 className="font-semibold">
                                                {exam.title}
                                            </h4>

                                            <span className="rounded-full bg-muted px-2.5 py-1 text-xs">
                                                {typeLabels[exam.type]}
                                            </span>

                                            <ExamStatusBadge status={exam.status} />
                                        </div>

                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {exam.subject}
                                        </p>

                                        <p className="mt-2 text-sm text-muted-foreground">
                                            {exam.description}
                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1.5">
                                                <CalendarDays className="size-3.5" />
                                                {exam.date}
                                            </span>

                                            <span className="flex items-center gap-1.5">
                                                <Clock className="size-3.5" />
                                                {exam.duration} min
                                            </span>

                                            <span className="flex items-center gap-1.5">
                                                <Award className="size-3.5" />
                                                {exam.totalPoints} points
                                            </span>

                                            <span className="flex items-center gap-1.5">
                                                <Users className="size-3.5" />
                                                {exam.results.length} élèves
                                            </span>
                                        </div>
                                    </div>

                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="shrink-0"
                                            >
                                                <MoreHorizontal className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>

                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem
                                                onClick={() => openDetails(exam)}
                                            >
                                                <Eye className="mr-2 size-4" />
                                                Détails
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                onClick={() => openEdit(exam)}
                                            >
                                                <Pencil className="mr-2 size-4" />
                                                Modifier
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                onClick={() => openGrading(exam)}
                                            >
                                                <Award className="mr-2 size-4" />
                                                Saisir les notes
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                onClick={() => exportResults(exam)}
                                            >
                                                <Download className="mr-2 size-4" />
                                                Exporter résultats
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                onClick={() => deleteExam(exam)}
                                                className="text-destructive focus:text-destructive"
                                            >
                                                <Trash2 className="mr-2 size-4" />
                                                Supprimer
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>

                                {/* MINI STATISTIQUES */}
                                <div className="mt-4 grid grid-cols-2 gap-3 border-t pt-4 sm:grid-cols-4">
                                    <MiniStat
                                        label="Notés"
                                        value={examStats.graded}
                                    />

                                    <MiniStat
                                        label="En attente"
                                        value={examStats.pending}
                                    />

                                    <MiniStat
                                        label="Moyenne"
                                        value={`${examStats.average.toFixed(1)}/${exam.totalPoints}`}
                                    />

                                    <MiniStat
                                        label="Réussite"
                                        value={`${examStats.successRate}%`}
                                    />
                                </div>

                                {/* ACTIONS */}
                                <div className="mt-4 flex flex-wrap gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => openDetails(exam)}
                                    >
                                        <Eye className="mr-2 size-4" />
                                        Consulter
                                    </Button>

                                    <Button
                                        size="sm"
                                        onClick={() => openGrading(exam)}
                                    >
                                        <Award className="mr-2 size-4" />
                                        Gérer les notes
                                    </Button>

                                    {exam.status !== "completed" && (
                                        <Button
                                            size="sm"
                                            variant="secondary"
                                            onClick={() => completeExam(exam)}
                                        >
                                            <Check className="mr-2 size-4" />
                                            Clôturer
                                        </Button>
                                    )}
                                </div>
                            </div>
                        );
                    })}

                    {filteredExams.length === 0 && (
                        <div className="rounded-xl border border-dashed py-12 text-center">
                            <FileText className="mx-auto size-8 text-muted-foreground" />

                            <p className="mt-3 font-medium">
                                Aucun examen trouvé
                            </p>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Modifiez vos filtres ou créez un nouvel examen.
                            </p>
                        </div>
                    )}
                </div>

                {/* FORMULAIRE CREATION / MODIFICATION */}
                    <Dialog open={formOpen} onOpenChange={setFormOpen}>
                        <DialogContent className="sm:max-w-xl">
                            <DialogHeader>
                                <DialogTitle>
                                    {editingId ? "Modifier l'examen" : "Créer un examen"}
                                </DialogTitle>

                                <DialogDescription>
                                    Configurez les informations de votre évaluation.
                                </DialogDescription>
                            </DialogHeader>

                            <div className="max-h-[65vh] space-y-4 overflow-y-auto px-1">
                                <FormField label="Titre de l'examen">
                                    <Input
                                        value={form.title}
                                        onChange={(event) =>
                                            setForm({ ...form, title: event.target.value })
                                        }
                                        placeholder="Ex : Examen JavaScript"
                                    />
                                </FormField>

                                <FormField label="Matière / Technologie">
                                    <Input
                                        value={form.subject}
                                        onChange={(event) =>
                                            setForm({ ...form, subject: event.target.value })
                                        }
                                        placeholder="Ex : JavaScript, Laravel..."
                                    />
                                </FormField>

                                <FormField label="Description">
                                    <Textarea
                                        value={form.description}
                                        onChange={(event) =>
                                            setForm({ ...form, description: event.target.value })
                                        }
                                        placeholder="Description des objectifs de l'examen..."
                                    />
                                </FormField>

                                <div className="grid grid-cols-2 gap-3">
                                    <FormField label="Type">
                                        <Select
                                            value={form.type}
                                            onValueChange={(value: ExamType) =>
                                                setForm({ ...form, type: value })
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>

                                            <SelectContent>
                                                <SelectItem value="quiz">Quiz</SelectItem>
                                                <SelectItem value="practical">Pratique</SelectItem>
                                                <SelectItem value="project">Projet</SelectItem>
                                                <SelectItem value="final">Examen final</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </FormField>

                                    <FormField label="Date">
                                        <Input
                                            type="date"
                                            value={form.date}
                                            onChange={(event) =>
                                                setForm({ ...form, date: event.target.value })
                                            }
                                        />
                                    </FormField>

                                    <FormField label="Durée (minutes)">
                                        <Input
                                            type="number"
                                            min="1"
                                            value={form.duration}
                                            onChange={(event) =>
                                                setForm({ ...form, duration: event.target.value })
                                            }
                                        />
                                    </FormField>

                                    <FormField label="Note maximale">
                                        <Input
                                            type="number"
                                            min="1"
                                            value={form.totalPoints}
                                            onChange={(event) =>
                                                setForm({ ...form, totalPoints: event.target.value })
                                            }
                                        />
                                    </FormField>
                                </div>
                            </div>

                            <DialogFooter>
                                <Button
                                    variant="outline"
                                    onClick={() => setFormOpen(false)}
                                >
                                    Annuler
                                </Button>

                                <Button onClick={saveExam}>
                                    {editingId ? "Enregistrer" : "Créer l'examen"}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>

                {/* DETAILS EXAMEN */}
                <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                        {selectedExam && (
                            <>
                                <DialogHeader>
                                    <DialogTitle>
                                        {selectedExam.title}
                                    </DialogTitle>

                                    <DialogDescription>
                                        Détails et résultats de l'évaluation.
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="space-y-5">
                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                        <MiniStat
                                            label="Élèves"
                                            value={selectedExam.results.length}
                                        />

                                        <MiniStat
                                            label="Notés"
                                            value={getExamStats(selectedExam).graded}
                                        />

                                        <MiniStat
                                            label="Moyenne"
                                            value={getExamStats(selectedExam).average.toFixed(1)}
                                        />

                                        <MiniStat
                                            label="Réussite"
                                            value={`${getExamStats(selectedExam).successRate}%`}
                                        />
                                    </div>

                                    <div className="space-y-2 rounded-xl border p-4">
                                        <p className="text-sm font-semibold">
                                            Informations générales
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            Matière : {selectedExam.subject}
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            Type : {typeLabels[selectedExam.type]}
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            Date : {selectedExam.date}
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            Durée : {selectedExam.duration} minutes
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            Note maximale : {selectedExam.totalPoints} points
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            {selectedExam.description}
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="mb-3 font-semibold">
                                            Résultats des élèves
                                        </h3>

                                        <div className="divide-y rounded-xl border">
                                            {selectedExam.results.map((result) => {
                                                const student = students.find(
                                                    (item) => item.id === result.studentId
                                                );

                                                if (!student) return null;

                                                return (
                                                    <div
                                                        key={result.studentId}
                                                        className="flex items-center justify-between gap-3 p-3"
                                                    >
                                                        <div className="min-w-0">
                                                            <p className="truncate text-sm font-medium">
                                                                {student.firstname} {student.lastname}
                                                            </p>

                                                            <p className="text-xs text-muted-foreground">
                                                                {student.email}
                                                            </p>
                                                        </div>

                                                        <div className="text-right">
                                                            <p className="text-sm font-semibold">
                                                                {result.score === null
                                                                    ? "—"
                                                                    : `${result.score}/${selectedExam.totalPoints}`}
                                                            </p>

                                                            <p className="text-xs text-muted-foreground">
                                                                {resultLabels[result.status]}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>

                                <DialogFooter>
                                    <Button
                                        variant="outline"
                                        onClick={() => exportResults(selectedExam)}
                                    >
                                        <Download className="mr-2 size-4" />
                                        Exporter
                                    </Button>

                                    <Button
                                        onClick={() => {
                                            setDetailOpen(false);
                                            openGrading(selectedExam);
                                        }}
                                    >
                                        Gérer les notes
                                    </Button>
                                </DialogFooter>
                            </>
                        )}
                    </DialogContent>
                </Dialog>

                {/* NOTATION DES ELEVES */}
                <Dialog open={gradingOpen} onOpenChange={setGradingOpen}>
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
                        {selectedExam && (
                            <>
                                <DialogHeader>
                                    <DialogTitle>
                                        Notation des élèves
                                    </DialogTitle>

                                    <DialogDescription>
                                        {selectedExam.title} — Note maximale : {selectedExam.totalPoints}
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="space-y-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="text-sm font-medium">
                                            {gradingResults.filter(
                                                (result) => result.status === "graded"
                                            ).length} / {students.length} élèves notés
                                        </p>

                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                setGradingResults((previous) =>
                                                    previous.map((result) => ({
                                                        ...result,
                                                        score: null,
                                                        status: "pending",
                                                    }))
                                                )
                                            }
                                        >
                                            Réinitialiser les notes
                                        </Button>
                                    </div>

                                    <div className="divide-y rounded-xl border">
                                        {gradingResults.map((result) => {
                                            const student = students.find(
                                                (item) => item.id === result.studentId
                                            );

                                            if (!student) return null;

                                            return (
                                                <div
                                                    key={result.studentId}
                                                    className="grid gap-3 p-3 sm:grid-cols-[minmax(0,1fr)_100px_130px] sm:items-center"
                                                >
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-medium">
                                                            {student.firstname} {student.lastname}
                                                        </p>

                                                        <p className="truncate text-xs text-muted-foreground">
                                                            {student.email}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <Input
                                                            type="number"
                                                            min="0"
                                                            max={selectedExam.totalPoints}
                                                            placeholder="Note"
                                                            value={result.score ?? ""}
                                                            disabled={result.status !== "graded"}
                                                            onChange={(event) =>
                                                                updateGrade(
                                                                    result.studentId,
                                                                    event.target.value === ""
                                                                        ? null
                                                                        : Number(event.target.value)
                                                                )
                                                            }
                                                        />
                                                    </div>

                                                    <Select
                                                        value={result.status}
                                                        onValueChange={(value: ResultStatus) =>
                                                            updateResultStatus(
                                                                result.studentId,
                                                                value
                                                            )
                                                        }
                                                    >
                                                        <SelectTrigger>
                                                            <SelectValue />
                                                        </SelectTrigger>

                                                        <SelectContent>
                                                            <SelectItem value="graded">Noté</SelectItem>
                                                            <SelectItem value="pending">En attente</SelectItem>
                                                            <SelectItem value="absent">Absent</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <DialogFooter>
                                    <Button
                                        variant="outline"
                                        onClick={() => setGradingOpen(false)}
                                    >
                                        Annuler
                                    </Button>

                                    <Button onClick={saveGrades}>
                                        <CheckCircle2 className="mr-2 size-4" />
                                        Enregistrer les notes
                                    </Button>
                                </DialogFooter>
                            </>
                        )}
                    </DialogContent>
                </Dialog>

                {/* INFORMATION */}
                <div className="rounded-xl border border-dashed p-4">
                    <div className="flex items-start gap-3">
                        <BarChart3 className="mt-0.5 size-4 text-muted-foreground" />

                        <div>
                            <p className="text-sm font-medium">
                                Gestion des évaluations
                            </p>

                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                Cette maquette utilise des données locales.
                                Connecte les opérations à ton API Laravel pour
                                enregistrer les examens et les résultats durablement.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </ContainerScrollbar>
    );
}

// COMPOSANTS REUTILISABLES

function StatCard({
    label,
    value,
    icon: Icon,
    color,
    bg,
}: {
    label: string;
    value: string | number;
    icon: React.ElementType;
    color: string;
    bg: string;
}) {
    return (
        <div className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-muted-foreground">
                    {label}
                </p>

                <div className={`rounded-lg p-2 ${bg} ${color}`}>
                    <Icon className="size-4" />
                </div>
            </div>

            <p className="mt-3 text-2xl font-bold tabular-nums">
                {value}
            </p>
        </div>
    );
}

function MiniStat({
    label,
    value,
}: {
    label: string;
    value: string | number;
}) {
    return (
        <div>
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-lg font-bold tabular-nums">{value}</p>
        </div>
    );
}

function ExamStatusBadge({ status }: { status: ExamStatus }) {
    const styles: Record<ExamStatus, string> = {
        upcoming: "bg-blue-50 text-blue-700 border-blue-200",
        completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
        draft: "bg-muted text-muted-foreground border-border",
    };

    return (
        <span
            className={`rounded-full border px-2.5 py-1 text-xs font-medium ${styles[status]}`}
        >
            {statusLabels[status]}
        </span>
    );
}

function FormField({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <label className="text-sm font-medium">{label}</label>
            {children}
        </div>
    );
}
