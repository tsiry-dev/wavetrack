import { useMemo, useState } from "react";
import type { ElementType } from "react";

import {
    AlertCircle,
    Award,
    BarChart3,
    CalendarDays,
    Check,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Download,
    Eye,
    FileSpreadsheet,
    Filter,
    GraduationCap,
    MoreHorizontal,
    Pencil,
    Search,
    Send,
    UserRound,
    Users,
    X,
} from "lucide-react";

import {
    format,
    isValid,
    parseISO,
    startOfDay,
    endOfDay,
} from "date-fns";
import { fr } from "date-fns/locale";

// shadcn/ui
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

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
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import ContainerScrollbar from "@/components/ui/container-scrollbar";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type ExamType = "quiz" | "practical" | "project" | "final";

type ResultStatus =
    | "pending"
    | "draft"
    | "published"
    | "absent";

type Student = {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
};

type Exam = {
    id: number;
    title: string;
    subject: string;
    type: ExamType;
    date: string;
    totalPoints: number;
};

type ExamResult = {
    id: number;
    examId: number;
    studentId: number;
    score: number | null;
    status: ResultStatus;
    comment: string;
    publishedAt: string | null;
    updatedAt: string;
};

// --------------------------------------------------
// MOCK DATA
// --------------------------------------------------

const students: Student[] = [
    {
        id: 1,
        firstname: "Jean",
        lastname: "Rakoto",
        email: "jean@example.com",
        phone: "034 12 345 67",
    },
    {
        id: 2,
        firstname: "Marie",
        lastname: "Rasoanaivo",
        email: "marie@example.com",
        phone: "034 22 345 67",
    },
    {
        id: 3,
        firstname: "Paul",
        lastname: "Andria",
        email: "paul@example.com",
        phone: "034 32 345 67",
    },
    {
        id: 4,
        firstname: "Sarah",
        lastname: "Randria",
        email: "sarah@example.com",
        phone: "034 42 345 67",
    },
    {
        id: 5,
        firstname: "David",
        lastname: "Rakoto",
        email: "david@example.com",
        phone: "034 52 345 67",
    },
    {
        id: 6,
        firstname: "Nina",
        lastname: "Rabe",
        email: "nina@example.com",
        phone: "034 62 345 67",
    },
];

const exams: Exam[] = [
    {
        id: 1,
        title: "Évaluation HTML & CSS",
        subject: "Frontend",
        type: "quiz",
        date: "2026-11-25",
        totalPoints: 20,
    },
    {
        id: 2,
        title: "Projet Laravel API",
        subject: "Backend",
        type: "project",
        date: "2026-11-28",
        totalPoints: 30,
    },
    {
        id: 3,
        title: "JavaScript avancé",
        subject: "JavaScript",
        type: "practical",
        date: "2026-12-01",
        totalPoints: 20,
    },
];

const initialResults: ExamResult[] = [
    { id: 1, examId: 1, studentId: 1, score: 17, status: "published", comment: "Très bon travail.", publishedAt: "2026-11-26", updatedAt: "2026-11-26" },
    { id: 2, examId: 1, studentId: 2, score: 15, status: "published", comment: "Bon travail.", publishedAt: "2026-11-26", updatedAt: "2026-11-26" },
    { id: 3, examId: 1, studentId: 3, score: 11, status: "published", comment: "", publishedAt: "2026-11-26", updatedAt: "2026-11-26" },
    { id: 4, examId: 1, studentId: 4, score: 8, status: "published", comment: "Doit approfondir les bases.", publishedAt: "2026-11-26", updatedAt: "2026-11-26" },
    { id: 5, examId: 1, studentId: 5, score: 19, status: "published", comment: "Excellent.", publishedAt: "2026-11-26", updatedAt: "2026-11-26" },
    { id: 6, examId: 1, studentId: 6, score: null, status: "absent", comment: "Absence justifiée.", publishedAt: null, updatedAt: "2026-11-26" },

    { id: 7, examId: 2, studentId: 1, score: 25, status: "published", comment: "Très bonne architecture.", publishedAt: "2026-11-30", updatedAt: "2026-11-30" },
    { id: 8, examId: 2, studentId: 2, score: 22, status: "published", comment: "Bon projet.", publishedAt: "2026-11-30", updatedAt: "2026-11-30" },
    { id: 9, examId: 2, studentId: 3, score: 18, status: "draft", comment: "Quelques erreurs techniques.", publishedAt: null, updatedAt: "2026-11-30" },
    { id: 10, examId: 2, studentId: 4, score: null, status: "absent", comment: "", publishedAt: null, updatedAt: "2026-11-30" },
    { id: 11, examId: 2, studentId: 5, score: 27, status: "draft", comment: "", publishedAt: null, updatedAt: "2026-11-30" },
    { id: 12, examId: 2, studentId: 6, score: null, status: "pending", comment: "", publishedAt: null, updatedAt: "2026-11-30" },

    { id: 13, examId: 3, studentId: 1, score: 16, status: "draft", comment: "", publishedAt: null, updatedAt: "2026-12-02" },
    { id: 14, examId: 3, studentId: 2, score: 14, status: "draft", comment: "", publishedAt: null, updatedAt: "2026-12-02" },
    { id: 15, examId: 3, studentId: 3, score: 12, status: "draft", comment: "", publishedAt: null, updatedAt: "2026-12-02" },
    { id: 16, examId: 3, studentId: 4, score: null, status: "pending", comment: "", publishedAt: null, updatedAt: "2026-12-02" },
    { id: 17, examId: 3, studentId: 5, score: 18, status: "draft", comment: "", publishedAt: null, updatedAt: "2026-12-02" },
    { id: 18, examId: 3, studentId: 6, score: null, status: "pending", comment: "", publishedAt: null, updatedAt: "2026-12-02" },
];

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const getStudent = (id: number) =>
    students.find((student) => student.id === id);

const getExam = (id: number) =>
    exams.find((exam) => exam.id === id);

const getStudentName = (student?: Student) =>
    student
        ? `${student.firstname} ${student.lastname}`
        : "Étudiant inconnu";

const formatDate = (date: string | null) => {
    if (!date) return "—";

    const parsed = parseISO(date);

    return isValid(parsed)
        ? format(parsed, "dd MMM yyyy", { locale: fr })
        : date;
};

const getPercentage = (score: number | null, total: number) => {
    if (score === null || total <= 0) return null;

    return (score / total) * 100;
};

const getResultLabel = (status: ResultStatus) => {
    const labels: Record<ResultStatus, string> = {
        pending: "En attente",
        draft: "Brouillon",
        published: "Publié",
        absent: "Absent",
    };

    return labels[status];
};

const getExamTypeLabel = (type: ExamType) => {
    const labels: Record<ExamType, string> = {
        quiz: "Quiz",
        practical: "Pratique",
        project: "Projet",
        final: "Examen final",
    };

    return labels[type];
};

const getGradeLabel = (percentage: number | null) => {
    if (percentage === null) return "Non noté";
    if (percentage >= 80) return "Excellent";
    if (percentage >= 70) return "Très bien";
    if (percentage >= 60) return "Bien";
    if (percentage >= 50) return "Passable";
    return "Insuffisant";
};

const downloadCSV = (filename: string, rows: string[][]) => {
    const content = rows
        .map((row) =>
            row
                .map((value) => `"${String(value).replace(/"/g, '""')}"`)
                .join(";")
        )
        .join("\n");

    const blob = new Blob(["\uFEFF" + content], {
        type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
};

// --------------------------------------------------
// DATE PICKER - SHADCN
// --------------------------------------------------

function DatePicker({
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
                    className={cn(
                        "w-full justify-start text-left font-normal",
                        !value && "text-muted-foreground"
                    )}
                >
                    <CalendarDays className="mr-2 size-4" />

                    {selectedDate && isValid(selectedDate)
                        ? format(selectedDate, "dd MMM yyyy", {
                              locale: fr,
                          })
                        : placeholder}
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    mode="single"
                    selected={
                        selectedDate && isValid(selectedDate)
                            ? selectedDate
                            : undefined
                    }
                    onSelect={(date) =>
                        onChange(date ? format(date, "yyyy-MM-dd") : "")
                    }
                    locale={fr}
                    // initialFocus
                />
            </PopoverContent>
        </Popover>
    );
}

// --------------------------------------------------
// BADGES
// --------------------------------------------------

function ResultStatusBadge({
    status,
}: {
    status: ResultStatus;
}) {
    const styles: Record<ResultStatus, string> = {
        pending: "border-yellow-500/20 bg-yellow-500/10 text-yellow-600",
        draft: "border-orange-500/20 bg-orange-500/10 text-orange-600",
        published: "border-green-500/20 bg-green-500/10 text-green-600",
        absent: "border-red-500/20 bg-red-500/10 text-red-600",
    };

    return (
        <Badge variant="outline" className={styles[status]}>
            {getResultLabel(status)}
        </Badge>
    );
}

// --------------------------------------------------
// STAT CARD
// --------------------------------------------------

function StatCard({
    title,
    value,
    description,
    icon: Icon,
}: {
    title: string;
    value: string | number;
    description: string;
    icon: ElementType;
}) {
    return (
        <Card>
            <CardContent className="p-4">
                <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                        {title}
                    </p>

                    <div className="rounded-lg bg-primary/10 p-2 text-primary">
                        <Icon className="size-4" />
                    </div>
                </div>

                <p className="mt-3 text-2xl font-semibold tracking-tight">
                    {value}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                    {description}
                </p>
            </CardContent>
        </Card>
    );
}

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function WaveActionResultats() {
    const [results, setResults] =
        useState<ExamResult[]>(initialResults);

    // Filters
    const [search, setSearch] = useState("");
    const [examFilter, setExamFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [gradeFilter, setGradeFilter] = useState("all");
    const [sortBy, setSortBy] = useState("student");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    // Dialogs
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [publishOpen, setPublishOpen] = useState(false);

    const [selectedResult, setSelectedResult] =
        useState<ExamResult | null>(null);

    // Edit form
    const [form, setForm] = useState({
        score: "",
        status: "draft" as ResultStatus,
        comment: "",
    });

    // Pagination
    const [page, setPage] = useState(1);
    const perPage = 8;

    // --------------------------------------------------
    // FILTERING
    // --------------------------------------------------

    const filteredResults = useMemo(() => {
        let data = results.filter((result) => {
            const student = getStudent(result.studentId);
            const exam = getExam(result.examId);

            const studentName = getStudentName(student).toLowerCase();
            const examTitle = exam?.title.toLowerCase() ?? "";

            const searchValue = search.toLowerCase();

            const matchesSearch =
                studentName.includes(searchValue) ||
                student?.email.toLowerCase().includes(searchValue) ||
                examTitle.includes(searchValue) ||
                exam?.subject.toLowerCase().includes(searchValue);

            const matchesExam =
                examFilter === "all" ||
                result.examId === Number(examFilter);

            const matchesStatus =
                statusFilter === "all" ||
                result.status === statusFilter;

            const percentage = getPercentage(
                result.score,
                exam?.totalPoints ?? 0
            );

            let matchesGrade = true;

            if (gradeFilter === "passed") {
                matchesGrade =
                    percentage !== null && percentage >= 50;
            }

            if (gradeFilter === "failed") {
                matchesGrade =
                    percentage !== null && percentage < 50;
            }

            if (gradeFilter === "not_graded") {
                matchesGrade = result.score === null;
            }

            const examDate = exam
                ? parseISO(exam.date)
                : null;

            const matchesStartDate =
                !startDate ||
                (examDate !== null &&
                    examDate >= startOfDay(parseISO(startDate)));

            const matchesEndDate =
                !endDate ||
                (examDate !== null &&
                    examDate <= endOfDay(parseISO(endDate)));

            return (
                matchesSearch &&
                matchesExam &&
                matchesStatus &&
                matchesGrade &&
                matchesStartDate &&
                matchesEndDate
            );
        });

        data = [...data].sort((a, b) => {
            const studentA = getStudentName(
                getStudent(a.studentId)
            );

            const studentB = getStudentName(
                getStudent(b.studentId)
            );

            const examA = getExam(a.examId);
            const examB = getExam(b.examId);

            switch (sortBy) {
                case "student":
                    return studentA.localeCompare(studentB);

                case "student_desc":
                    return studentB.localeCompare(studentA);

                case "score_desc":
                    return (b.score ?? -1) - (a.score ?? -1);

                case "score_asc":
                    return (a.score ?? Infinity) - (b.score ?? Infinity);

                case "date_desc":
                    return (examB?.date ?? "").localeCompare(
                        examA?.date ?? ""
                    );

                case "date_asc":
                    return (examA?.date ?? "").localeCompare(
                        examB?.date ?? ""
                    );

                default:
                    return 0;
            }
        });

        return data;
    }, [
        results,
        search,
        examFilter,
        statusFilter,
        gradeFilter,
        sortBy,
        startDate,
        endDate,
    ]);

    // --------------------------------------------------
    // PAGINATION
    // --------------------------------------------------

    const totalPages = Math.max(
        1,
        Math.ceil(filteredResults.length / perPage)
    );

    const currentPage = Math.min(page, totalPages);

    const paginatedResults = filteredResults.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage
    );

    const resetFilters = () => {
        setSearch("");
        setExamFilter("all");
        setStatusFilter("all");
        setGradeFilter("all");
        setSortBy("student");
        setStartDate("");
        setEndDate("");
        setPage(1);
    };

    // --------------------------------------------------
    // STATISTICS
    // --------------------------------------------------

    const stats = useMemo(() => {
        const total = results.length;

        const published = results.filter(
            (result) => result.status === "published"
        ).length;

        const pending = results.filter(
            (result) =>
                result.status === "pending" ||
                result.status === "draft"
        ).length;

        const absent = results.filter(
            (result) => result.status === "absent"
        ).length;

        const gradedResults = results.filter(
            (result) =>
                result.score !== null &&
                result.status !== "absent"
        );

        const average = gradedResults.length
            ? gradedResults.reduce((sum, result) => {
                  const exam = getExam(result.examId);

                  if (!exam || exam.totalPoints <= 0) return sum;

                  return (
                      sum +
                      ((result.score ?? 0) / exam.totalPoints) * 100
                  );
              }, 0) / gradedResults.length
            : null;

        const passed = gradedResults.filter((result) => {
            const exam = getExam(result.examId);
            const percentage = getPercentage(
                result.score,
                exam?.totalPoints ?? 0
            );

            return percentage !== null && percentage >= 50;
        }).length;

        const successRate = gradedResults.length
            ? (passed / gradedResults.length) * 100
            : null;

        return {
            total,
            published,
            pending,
            absent,
            average,
            successRate,
        };
    }, [results]);

    // --------------------------------------------------
    // OPEN DETAILS
    // --------------------------------------------------

    const openDetails = (result: ExamResult) => {
        setSelectedResult(result);
        setDetailsOpen(true);
    };

    // --------------------------------------------------
    // EDIT RESULT
    // --------------------------------------------------

    const openEdit = (result: ExamResult) => {
        setSelectedResult(result);

        setForm({
            score: result.score === null ? "" : String(result.score),
            status: result.status,
            comment: result.comment,
        });

        setEditOpen(true);
    };

    const saveResult = () => {
        if (!selectedResult) return;

        const exam = getExam(selectedResult.examId);

        if (!exam) return;

        const score =
            form.score.trim() === ""
                ? null
                : Number(form.score);

        if (
            form.status === "draft" ||
            form.status === "published"
        ) {
            if (
                score === null ||
                !Number.isFinite(score) ||
                score < 0 ||
                score > exam.totalPoints
            ) {
                return;
            }
        }

        const updatedResult: ExamResult = {
            ...selectedResult,
            score:
                form.status === "absent" ||
                form.status === "pending"
                    ? null
                    : score,
            status: form.status,
            comment: form.comment,
            publishedAt:
                form.status === "published"
                    ? selectedResult.publishedAt ??
                      format(new Date(), "yyyy-MM-dd")
                    : null,
            updatedAt: format(new Date(), "yyyy-MM-dd"),
        };

        setResults((previous) =>
            previous.map((result) =>
                result.id === selectedResult.id
                    ? updatedResult
                    : result
            )
        );

        setSelectedResult(updatedResult);
        setEditOpen(false);
    };

    // --------------------------------------------------
    // PUBLISH RESULTS
    // --------------------------------------------------

    const publishResults = () => {
        const targetExamId =
            examFilter !== "all"
                ? Number(examFilter)
                : null;

        setResults((previous) =>
            previous.map((result) => {
                const matchesExam =
                    targetExamId === null ||
                    result.examId === targetExamId;

                const canPublish =
                    result.status === "draft" &&
                    result.score !== null;

                if (!matchesExam || !canPublish) {
                    return result;
                }

                return {
                    ...result,
                    status: "published",
                    publishedAt: format(new Date(), "yyyy-MM-dd"),
                    updatedAt: format(new Date(), "yyyy-MM-dd"),
                };
            })
        );

        setPublishOpen(false);
    };

    // --------------------------------------------------
    // MARK ABSENT / RESET
    // --------------------------------------------------

    const markAbsent = (result: ExamResult) => {
        setResults((previous) =>
            previous.map((item) =>
                item.id === result.id
                    ? {
                          ...item,
                          score: null,
                          status: "absent",
                          updatedAt: format(new Date(), "yyyy-MM-dd"),
                      }
                    : item
            )
        );
    };

    const resetResult = (result: ExamResult) => {
        setResults((previous) =>
            previous.map((item) =>
                item.id === result.id
                    ? {
                          ...item,
                          score: null,
                          status: "pending",
                          comment: "",
                          publishedAt: null,
                          updatedAt: format(new Date(), "yyyy-MM-dd"),
                      }
                    : item
            )
        );
    };

    // --------------------------------------------------
    // EXPORT
    // --------------------------------------------------

    const exportResults = (data: ExamResult[], filename: string) => {
        const rows = [
            [
                "Étudiant",
                "Email",
                "Examen",
                "Matière",
                "Date examen",
                "Note",
                "Note maximale",
                "Pourcentage",
                "Appréciation",
                "Statut",
                "Commentaire",
            ],
            ...data.map((result) => {
                const student = getStudent(result.studentId);
                const exam = getExam(result.examId);

                const percentage = getPercentage(
                    result.score,
                    exam?.totalPoints ?? 0
                );

                return [
                    getStudentName(student),
                    student?.email ?? "",
                    exam?.title ?? "",
                    exam?.subject ?? "",
                    exam?.date ?? "",
                    result.score === null ? "" : String(result.score),
                    String(exam?.totalPoints ?? ""),
                    percentage === null
                        ? ""
                        : `${percentage.toFixed(1)}%`,
                    getGradeLabel(percentage),
                    getResultLabel(result.status),
                    result.comment,
                ];
            }),
        ];

        downloadCSV(filename, rows);
    };

    const exportOneStudent = (studentId: number) => {
        const studentResults = results.filter(
            (result) => result.studentId === studentId
        );

        exportResults(
            studentResults,
            `resultats-etudiant-${studentId}.csv`
        );
    };

    // --------------------------------------------------
    // RENDER
    // --------------------------------------------------

    return (
        <ContainerScrollbar height="75vh">
            <div className="space-y-6">

                {/* HEADER */}

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-xl font-semibold tracking-tight">
                            Résultats des examens
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Consultez les performances, gérez les notes et publiez les résultats de la vague.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant="outline"
                            onClick={() =>
                                exportResults(
                                    filteredResults,
                                    "resultats-vague.csv"
                                )
                            }
                        >
                            <Download className="mr-2 size-4" />
                            Exporter
                        </Button>

                        <Button
                            onClick={() => setPublishOpen(true)}
                            disabled={
                                !results.some(
                                    (result) =>
                                        result.status === "draft" &&
                                        result.score !== null &&
                                        (
                                            examFilter === "all" ||
                                            result.examId === Number(examFilter)
                                        )
                                )
                            }
                        >
                            <Send className="mr-2 size-4" />
                            Publier les résultats
                        </Button>
                    </div>
                </div>

                {/* STATISTICS */}

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        title="Total des résultats"
                        value={stats.total}
                        description="Toutes les évaluations"
                        icon={FileSpreadsheet}
                    />

                    <StatCard
                        title="Résultats publiés"
                        value={stats.published}
                        description="Visibles par les étudiants"
                        icon={CheckCircle2}
                    />

                    <StatCard
                        title="En attente"
                        value={stats.pending}
                        description="Notes à compléter ou publier"
                        icon={AlertCircle}
                    />

                    <StatCard
                        title="Étudiants absents"
                        value={stats.absent}
                        description="Absences aux examens"
                        icon={Users}
                    />
                </div>

                {/* PERFORMANCE */}

                <div className="grid gap-3 md:grid-cols-2">
                    <Card>
                        <CardContent className="flex items-center justify-between p-4">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Moyenne générale
                                </p>

                                <p className="mt-2 text-2xl font-semibold">
                                    {stats.average === null
                                        ? "—"
                                        : `${stats.average.toFixed(1)} %`}
                                </p>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    Notes normalisées sur 100
                                </p>
                            </div>

                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <BarChart3 className="size-6" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="flex items-center justify-between p-4">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Taux de réussite
                                </p>

                                <p className="mt-2 text-2xl font-semibold">
                                    {stats.successRate === null
                                        ? "—"
                                        : `${stats.successRate.toFixed(1)} %`}
                                </p>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    Résultats avec une note supérieure ou égale à 50 %
                                </p>
                            </div>

                            <div className="rounded-xl bg-green-500/10 p-3 text-green-600">
                                <Award className="size-6" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* FILTERS */}

                <Card>
                    <CardContent className="space-y-4 p-4">
                        <div className="flex items-center gap-2">
                            <Filter className="size-4 text-muted-foreground" />

                            <h3 className="font-medium">
                                Filtres des résultats
                            </h3>

                            <div className="ml-auto">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={resetFilters}
                                >
                                    <X className="mr-2 size-4" />
                                    Réinitialiser
                                </Button>
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                                <Input
                                    value={search}
                                    onChange={(event) => {
                                        setSearch(event.target.value);
                                        setPage(1);
                                    }}
                                    placeholder="Étudiant, examen..."
                                    className="pl-9"
                                />
                            </div>

                            <Select
                                value={examFilter}
                                onValueChange={(value) => {
                                    setExamFilter(value);
                                    setPage(1);
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Tous les examens" />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="all">
                                        Tous les examens
                                    </SelectItem>

                                    {exams.map((exam) => (
                                        <SelectItem
                                            key={exam.id}
                                            value={String(exam.id)}
                                        >
                                            {exam.title}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select
                                value={statusFilter}
                                onValueChange={(value) => {
                                    setStatusFilter(value);
                                    setPage(1);
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Tous les statuts" />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="all">
                                        Tous les statuts
                                    </SelectItem>

                                    <SelectItem value="published">
                                        Publié
                                    </SelectItem>

                                    <SelectItem value="draft">
                                        Brouillon
                                    </SelectItem>

                                    <SelectItem value="pending">
                                        En attente
                                    </SelectItem>

                                    <SelectItem value="absent">
                                        Absent
                                    </SelectItem>
                                </SelectContent>
                            </Select>

                            <Select
                                value={gradeFilter}
                                onValueChange={(value) => {
                                    setGradeFilter(value);
                                    setPage(1);
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Toutes les notes" />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="all">
                                        Toutes les notes
                                    </SelectItem>

                                    <SelectItem value="passed">
                                        Réussite
                                    </SelectItem>

                                    <SelectItem value="failed">
                                        Échec
                                    </SelectItem>

                                    <SelectItem value="not_graded">
                                        Non noté
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <Separator />

                        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                            <div className="space-y-2">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Date de l'examen - début
                                </p>

                                <DatePicker
                                    value={startDate}
                                    onChange={(value) => {
                                        setStartDate(value);
                                        setPage(1);
                                    }}
                                    placeholder="Date de début"
                                />
                            </div>

                            <div className="space-y-2">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Date de l'examen - fin
                                </p>

                                <DatePicker
                                    value={endDate}
                                    onChange={(value) => {
                                        setEndDate(value);
                                        setPage(1);
                                    }}
                                    placeholder="Date de fin"
                                />
                            </div>

                            <div className="space-y-2">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Trier les résultats
                                </p>

                                <Select
                                    value={sortBy}
                                    onValueChange={setSortBy}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>

                                    <SelectContent>
                                        <SelectItem value="student">
                                            Étudiant A → Z
                                        </SelectItem>

                                        <SelectItem value="student_desc">
                                            Étudiant Z → A
                                        </SelectItem>

                                        <SelectItem value="score_desc">
                                            Meilleures notes
                                        </SelectItem>

                                        <SelectItem value="score_asc">
                                            Notes les plus faibles
                                        </SelectItem>

                                        <SelectItem value="date_desc">
                                            Examens les plus récents
                                        </SelectItem>

                                        <SelectItem value="date_asc">
                                            Examens les plus anciens
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* RESULTS TABLE */}

                <Card>
                    <CardContent className="p-0">
                        <div className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center">
                            <div>
                                <h3 className="font-semibold">
                                    Liste des résultats
                                </h3>

                                <p className="text-xs text-muted-foreground">
                                    {filteredResults.length} résultat(s) trouvé(s)
                                </p>
                            </div>

                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                    exportResults(
                                        filteredResults,
                                        "resultats-filtres.csv"
                                    )
                                }
                                disabled={filteredResults.length === 0}
                            >
                                <FileSpreadsheet className="mr-2 size-4" />
                                Exporter la sélection
                            </Button>
                        </div>

                        <Separator />

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[850px] text-sm">
                                <thead className="bg-muted/40 text-left">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">
                                            Étudiant
                                        </th>

                                        <th className="px-4 py-3 font-medium">
                                            Examen
                                        </th>

                                        <th className="px-4 py-3 font-medium">
                                            Date
                                        </th>

                                        <th className="px-4 py-3 font-medium">
                                            Note
                                        </th>

                                        <th className="px-4 py-3 font-medium">
                                            Appréciation
                                        </th>

                                        <th className="px-4 py-3 font-medium">
                                            Statut
                                        </th>

                                        <th className="px-4 py-3 text-right font-medium">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {paginatedResults.map((result) => {
                                        const student = getStudent(
                                            result.studentId
                                        );

                                        const exam = getExam(result.examId);

                                        const percentage = getPercentage(
                                            result.score,
                                            exam?.totalPoints ?? 0
                                        );

                                        return (
                                            <tr
                                                key={result.id}
                                                className="border-t transition-colors hover:bg-muted/30"
                                            >
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                                                            {student?.firstname[0]}
                                                            {student?.lastname[0]}
                                                        </div>

                                                        <div className="min-w-0">
                                                            <p className="font-medium">
                                                                {getStudentName(student)}
                                                            </p>

                                                            <p className="text-xs text-muted-foreground">
                                                                {student?.email}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-4 py-3">
                                                    <p className="font-medium">
                                                        {exam?.title ?? "Examen supprimé"}
                                                    </p>

                                                    <p className="text-xs text-muted-foreground">
                                                        {exam?.subject}
                                                    </p>
                                                </td>

                                                <td className="px-4 py-3 text-muted-foreground">
                                                    {formatDate(exam?.date ?? null)}
                                                </td>

                                                <td className="px-4 py-3">
                                                    <span className="font-semibold">
                                                        {result.score === null
                                                            ? "—"
                                                            : `${result.score}/${exam?.totalPoints}`}
                                                    </span>

                                                    {percentage !== null && (
                                                        <p className="text-xs text-muted-foreground">
                                                            {percentage.toFixed(1)} %
                                                        </p>
                                                    )}
                                                </td>

                                                <td className="px-4 py-3">
                                                    <span
                                                        className={cn(
                                                            "text-xs font-medium",
                                                            percentage !== null &&
                                                                percentage >= 50
                                                                ? "text-green-600"
                                                                : percentage !== null
                                                                ? "text-red-600"
                                                                : "text-muted-foreground"
                                                        )}
                                                    >
                                                        {getGradeLabel(percentage)}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-3">
                                                    <ResultStatusBadge
                                                        status={result.status}
                                                    />
                                                </td>

                                                <td className="px-4 py-3 text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                            >
                                                                <MoreHorizontal className="size-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>

                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuItem
                                                                onClick={() =>
                                                                    openDetails(result)
                                                                }
                                                            >
                                                                <Eye className="mr-2 size-4" />
                                                                Voir le résultat
                                                            </DropdownMenuItem>

                                                            <DropdownMenuItem
                                                                onClick={() =>
                                                                    openEdit(result)
                                                                }
                                                            >
                                                                <Pencil className="mr-2 size-4" />
                                                                Modifier la note
                                                            </DropdownMenuItem>

                                                            <DropdownMenuItem
                                                                onClick={() =>
                                                                    exportOneStudent(
                                                                        result.studentId
                                                                    )
                                                                }
                                                            >
                                                                <Download className="mr-2 size-4" />
                                                                Exporter l'étudiant
                                                            </DropdownMenuItem>

                                                            <DropdownMenuSeparator />

                                                            {result.status !== "absent" && (
                                                                <DropdownMenuItem
                                                                    onClick={() =>
                                                                        markAbsent(result)
                                                                    }
                                                                >
                                                                    <UserRound className="mr-2 size-4" />
                                                                    Marquer absent
                                                                </DropdownMenuItem>
                                                            )}

                                                            <DropdownMenuItem
                                                                onClick={() =>
                                                                    resetResult(result)
                                                                }
                                                                className="text-destructive focus:text-destructive"
                                                            >
                                                                <X className="mr-2 size-4" />
                                                                Réinitialiser le résultat
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </td>
                                            </tr>
                                        );
                                    })}

                                    {paginatedResults.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="px-4 py-12 text-center"
                                            >
                                                <FileSpreadsheet className="mx-auto size-9 text-muted-foreground" />

                                                <p className="mt-3 font-medium">
                                                    Aucun résultat trouvé
                                                </p>

                                                <p className="mt-1 text-sm text-muted-foreground">
                                                    Modifiez vos filtres pour afficher les résultats.
                                                </p>

                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="mt-4"
                                                    onClick={resetFilters}
                                                >
                                                    Réinitialiser les filtres
                                                </Button>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* PAGINATION */}

                        <Separator />

                        <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
                            <p className="text-xs text-muted-foreground">
                                Affichage de{" "}
                                {filteredResults.length === 0
                                    ? 0
                                    : (currentPage - 1) * perPage + 1}
                                {" "}à{" "}
                                {Math.min(currentPage * perPage, filteredResults.length)}
                                {" "}sur {filteredResults.length} résultats
                            </p>

                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    disabled={currentPage <= 1}
                                    onClick={() =>
                                        setPage((previous) => previous - 1)
                                    }
                                >
                                    <ChevronLeft className="size-4" />
                                </Button>

                                <span className="text-sm tabular-nums">
                                    Page {currentPage} / {totalPages}
                                </span>

                                <Button
                                    variant="outline"
                                    size="icon"
                                    disabled={currentPage >= totalPages}
                                    onClick={() =>
                                        setPage((previous) => previous + 1)
                                    }
                                >
                                    <ChevronRight className="size-4" />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* RESULT DETAILS */}

                <Dialog
                    open={detailsOpen}
                    onOpenChange={setDetailsOpen}
                >
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                        {selectedResult && (() => {
                            const student = getStudent(
                                selectedResult.studentId
                            );

                            const exam = getExam(
                                selectedResult.examId
                            );

                            const percentage = getPercentage(
                                selectedResult.score,
                                exam?.totalPoints ?? 0
                            );

                            return (
                                <>
                                    <DialogHeader>
                                        <DialogTitle>
                                            Détail du résultat
                                        </DialogTitle>

                                        <DialogDescription>
                                            Informations de l'étudiant et de son évaluation.
                                        </DialogDescription>
                                    </DialogHeader>

                                    <div className="space-y-5">
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                                                {student?.firstname[0]}
                                                {student?.lastname[0]}
                                            </div>

                                            <div>
                                                <p className="font-semibold">
                                                    {getStudentName(student)}
                                                </p>

                                                <p className="text-sm text-muted-foreground">
                                                    {student?.email}
                                                </p>
                                            </div>
                                        </div>

                                        <Separator />

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            <div className="rounded-lg border p-3">
                                                <p className="text-xs text-muted-foreground">
                                                    Examen
                                                </p>

                                                <p className="mt-1 font-medium">
                                                    {exam?.title}
                                                </p>
                                            </div>

                                            <div className="rounded-lg border p-3">
                                                <p className="text-xs text-muted-foreground">
                                                    Matière
                                                </p>

                                                <p className="mt-1 font-medium">
                                                    {exam?.subject}
                                                </p>
                                            </div>

                                            <div className="rounded-lg border p-3">
                                                <p className="text-xs text-muted-foreground">
                                                    Date de l'examen
                                                </p>

                                                <p className="mt-1 font-medium">
                                                    {formatDate(exam?.date ?? null)}
                                                </p>
                                            </div>

                                            <div className="rounded-lg border p-3">
                                                <p className="text-xs text-muted-foreground">
                                                    Type
                                                </p>

                                                <p className="mt-1 font-medium">
                                                    {exam
                                                        ? getExamTypeLabel(exam.type)
                                                        : "—"}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="rounded-xl border p-4">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm text-muted-foreground">
                                                        Note obtenue
                                                    </p>

                                                    <p className="mt-1 text-3xl font-bold">
                                                        {selectedResult.score === null
                                                            ? "—"
                                                            : `${selectedResult.score}/${exam?.totalPoints}`}
                                                    </p>
                                                </div>

                                                <div className="text-right">
                                                    <ResultStatusBadge
                                                        status={selectedResult.status}
                                                    />

                                                    <p className="mt-2 text-sm text-muted-foreground">
                                                        {percentage === null
                                                            ? "Non évalué"
                                                            : `${percentage.toFixed(1)} %`}
                                                    </p>
                                                </div>
                                            </div>

                                            {percentage !== null && (
                                                <>
                                                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                                                        <div
                                                            className="h-full rounded-full bg-primary"
                                                            style={{
                                                                width: `${Math.max(
                                                                    0,
                                                                    Math.min(100, percentage)
                                                                )}%`,
                                                            }}
                                                        />
                                                    </div>

                                                    <p className="mt-2 text-xs text-muted-foreground">
                                                        {getGradeLabel(percentage)}
                                                    </p>
                                                </>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-sm font-medium">
                                                Commentaire du formateur
                                            </p>

                                            <div className="rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground">
                                                {selectedResult.comment ||
                                                    "Aucun commentaire pour ce résultat."}
                                            </div>
                                        </div>

                                        <div className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
                                            <p>
                                                Dernière modification :{" "}
                                                {formatDate(selectedResult.updatedAt)}
                                            </p>

                                            <p>
                                                Publication :{" "}
                                                {formatDate(selectedResult.publishedAt)}
                                            </p>
                                        </div>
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
                                                openEdit(selectedResult);
                                            }}
                                        >
                                            <Pencil className="mr-2 size-4" />
                                            Modifier
                                        </Button>
                                    </DialogFooter>
                                </>
                            );
                        })()}
                    </DialogContent>
                </Dialog>

                {/* EDIT RESULT */}

                <Dialog
                    open={editOpen}
                    onOpenChange={setEditOpen}
                >
                    <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                            <DialogTitle>
                                Modifier le résultat
                            </DialogTitle>

                            <DialogDescription>
                                Modifiez la note et le commentaire de l'étudiant.
                            </DialogDescription>
                        </DialogHeader>

                        {selectedResult && (() => {
                            const exam = getExam(selectedResult.examId);
                            const student = getStudent(selectedResult.studentId);

                            return (
                                <div className="space-y-4">
                                    <div className="rounded-lg bg-muted/50 p-3">
                                        <p className="font-medium">
                                            {getStudentName(student)}
                                        </p>

                                        <p className="text-xs text-muted-foreground">
                                            {exam?.title}
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">
                                            Statut du résultat
                                        </label>

                                        <Select
                                            value={form.status}
                                            onValueChange={(value: ResultStatus) =>
                                                setForm({
                                                    ...form,
                                                    status: value,
                                                    score:
                                                        value === "absent" ||
                                                        value === "pending"
                                                            ? ""
                                                            : form.score,
                                                })
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>

                                            <SelectContent>
                                                <SelectItem value="pending">
                                                    En attente
                                                </SelectItem>

                                                <SelectItem value="draft">
                                                    Brouillon
                                                </SelectItem>

                                                <SelectItem value="published">
                                                    Publié
                                                </SelectItem>

                                                <SelectItem value="absent">
                                                    Absent
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">
                                            Note obtenue
                                        </label>

                                        <Input
                                            type="number"
                                            min="0"
                                            max={exam?.totalPoints ?? 20}
                                            step="0.5"
                                            disabled={
                                                form.status === "absent" ||
                                                form.status === "pending"
                                            }
                                            value={form.score}
                                            onChange={(event) =>
                                                setForm({
                                                    ...form,
                                                    score: event.target.value,
                                                })
                                            }
                                            placeholder="Saisir la note"
                                        />

                                        <p className="text-xs text-muted-foreground">
                                            Note maximale : {exam?.totalPoints ?? 20} points
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">
                                            Commentaire
                                        </label>

                                        <Textarea
                                            value={form.comment}
                                            onChange={(event) =>
                                                setForm({
                                                    ...form,
                                                    comment: event.target.value,
                                                })
                                            }
                                            placeholder="Ajouter une appréciation..."
                                            rows={4}
                                        />
                                    </div>
                                </div>
                            );
                        })()}

                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => setEditOpen(false)}
                            >
                                Annuler
                            </Button>

                            <Button onClick={saveResult}>
                                <Check className="mr-2 size-4" />
                                Enregistrer
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* PUBLISH CONFIRMATION */}

                <AlertDialog
                    open={publishOpen}
                    onOpenChange={setPublishOpen}
                >
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                Publier les résultats ?
                            </AlertDialogTitle>

                            <AlertDialogDescription>
                                Les résultats enregistrés en brouillon seront publiés
                                et considérés comme visibles par les étudiants.
                                {examFilter !== "all" && (
                                    <>
                                        {" "}Cette action concerne uniquement l'examen sélectionné.
                                    </>
                                )}
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <AlertDialogFooter>
                            <AlertDialogCancel>
                                Annuler
                            </AlertDialogCancel>

                            <AlertDialogAction onClick={publishResults}>
                                <Send className="mr-2 size-4" />
                                Confirmer la publication
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </ContainerScrollbar>
    );
}