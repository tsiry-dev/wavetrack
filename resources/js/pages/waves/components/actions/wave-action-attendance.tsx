
import { useMemo, useState } from "react";
import {
    CalendarDays,
    CalendarRange,
    CalendarCheck,
    ChevronLeft,
    ChevronRight,
    Download,
    Search,
    Users,
    UserCheck,
    UserX,
    Clock,
    Check,
    X,
    AlertTriangle,
    CheckCircle2,
    ClipboardCheck,
    Calendar,
    Filter,
    RotateCcw,
} from "lucide-react";

import ContainerScrollbar from "@/components/ui/container-scrollbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

type AttendanceStatus = "present" | "absent" | "late" | "excused";
type ViewMode = "day" | "month" | "year";

interface Student {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    avatar?: string;
}

interface AttendanceRecord {
    studentId: number;
    status: AttendanceStatus;
    arrivalTime?: string;
    note?: string;
}

interface AttendanceData {
    [date: string]: AttendanceRecord[];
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

const statusConfig: Record<
    AttendanceStatus,
    { label: string; color: string; icon: typeof Check }
> = {
    present: {
        label: "Présent",
        color: "bg-emerald-50 text-emerald-700 border-emerald-200",
        icon: CheckCircle2,
    },
    absent: {
        label: "Absent",
        color: "bg-red-50 text-red-700 border-red-200",
        icon: X,
    },
    late: {
        label: "Retard",
        color: "bg-amber-50 text-amber-700 border-amber-200",
        icon: Clock,
    },
    excused: {
        label: "Justifié",
        color: "bg-blue-50 text-blue-700 border-blue-200",
        icon: ClipboardCheck,
    },
};

const statusOptions: AttendanceStatus[] = [
    "present",
    "late",
    "absent",
    "excused",
];

const getLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const getInitialAttendance = (): AttendanceData => {
    const today = new Date();
    const data: AttendanceData = {};

    // Données de démonstration pour les derniers jours.
    for (let offset = 0; offset < 5; offset++) {
        const date = new Date(today);
        date.setDate(today.getDate() - offset);

        data[getLocalDate(date)] = students.map((student, index) => ({
            studentId: student.id,
            status:
                offset === 0
                    ? (["present", "present", "late", "present", "absent", "present", "excused", "present"] as AttendanceStatus[])[index]
                    : (["present", "present", "present", "late", "absent", "present", "present", "excused"] as AttendanceStatus[])[(index + offset) % 8],
            arrivalTime: index === 2 ? "08:25" : "08:00",
        }));
    }

    return data;
};

const formatDate = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

const formatMonth = (date: Date) =>
    date.toLocaleDateString("fr-FR", {
        month: "long",
        year: "numeric",
    });

export default function WaveActionAttendance() {
    const [view, setView] = useState<ViewMode>("day");
    const [selectedDate, setSelectedDate] = useState(getLocalDate(new Date()));
    const [attendance, setAttendance] = useState<AttendanceData>(
        getInitialAttendance,
    );
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const selectedMonth = selectedDate.slice(0, 7);
    const selectedYear = selectedDate.slice(0, 4);

    const currentRecords = attendance[selectedDate] ?? [];

    const getRecord = (studentId: number) =>
        currentRecords.find((record) => record.studentId === studentId);

    const updateStatus = (
        studentId: number,
        status: AttendanceStatus,
    ) => {
        setAttendance((previous) => {
            const records = previous[selectedDate] ?? [];

            const existing = records.find(
                (record) => record.studentId === studentId,
            );

            const updated = existing
                ? records.map((record) =>
                      record.studentId === studentId
                          ? {
                                ...record,
                                status,
                                arrivalTime:
                                    status === "late"
                                        ? record.arrivalTime ?? "08:15"
                                        : undefined,
                            }
                          : record,
                  )
                : [
                      ...records,
                      {
                          studentId,
                          status,
                          arrivalTime:
                              status === "late" ? "08:15" : undefined,
                      },
                  ];

            return {
                ...previous,
                [selectedDate]: updated,
            };
        });
    };

    const markAllPresent = () => {
        setAttendance((previous) => ({
            ...previous,
            [selectedDate]: students.map((student) => ({
                studentId: student.id,
                status: "present",
            })),
        }));
    };

    const resetDay = () => {
        setAttendance((previous) => ({
            ...previous,
            [selectedDate]: [],
        }));
    };

    const dailyStats = useMemo(() => {
        const count = (status: AttendanceStatus) =>
            currentRecords.filter((record) => record.status === status).length;

        const present = count("present");
        const absent = count("absent");
        const late = count("late");
        const excused = count("excused");

        const recorded = present + absent + late + excused;

        return {
            present,
            absent,
            late,
            excused,
            recorded,
            pending: Math.max(students.length - recorded, 0),
            rate: recorded
                ? Math.round(((present + late) / recorded) * 100)
                : 0,
        };
    }, [currentRecords]);

    const monthlyStats = useMemo(() => {
        const days = Object.entries(attendance).filter(([date]) =>
            date.startsWith(selectedMonth),
        );

        return days.reduce(
            (total, [, records]) => {
                records.forEach((record) => {
                    total[record.status]++;
                    total.total++;
                });

                return total;
            },
            {
                present: 0,
                absent: 0,
                late: 0,
                excused: 0,
                total: 0,
            },
        );
    }, [attendance, selectedMonth]);

    const yearlyStats = useMemo(() => {
        const days = Object.entries(attendance).filter(([date]) =>
            date.startsWith(selectedYear),
        );

        return days.reduce(
            (total, [, records]) => {
                records.forEach((record) => {
                    total[record.status]++;
                    total.total++;
                });

                return total;
            },
            {
                present: 0,
                absent: 0,
                late: 0,
                excused: 0,
                total: 0,
            },
        );
    }, [attendance, selectedYear]);

    const filteredStudents = useMemo(() => {
        return students.filter((student) => {
            const fullName =
                `${student.firstname} ${student.lastname}`.toLowerCase();

            const matchesSearch =
                fullName.includes(search.toLowerCase()) ||
                student.email.toLowerCase().includes(search.toLowerCase());

            const status = getRecord(student.id)?.status;

            const matchesStatus =
                statusFilter === "all"
                    ? true
                    : statusFilter === "pending"
                      ? !status
                      : status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter, currentRecords]);

    const changeDate = (amount: number) => {
        const date = new Date(`${selectedDate}T12:00:00`);

        if (view === "year") {
            date.setFullYear(date.getFullYear() + amount);
        } else if (view === "month") {
            date.setMonth(date.getMonth() + amount);
        } else {
            date.setDate(date.getDate() + amount);
        }

        setSelectedDate(getLocalDate(date));
    };

    const changeView = (newView: ViewMode) => {
        setView(newView);
    };

    const exportCSV = () => {
        const rows = [
            ["Date", "Élève", "Email", "Statut", "Heure d'arrivée"],
        ];

        Object.entries(attendance)
            .sort(([a], [b]) => a.localeCompare(b))
            .forEach(([date, records]) => {
                records.forEach((record) => {
                    const student = students.find(
                        (item) => item.id === record.studentId,
                    );

                    if (!student) return;

                    rows.push([
                        date,
                        `${student.firstname} ${student.lastname}`,
                        student.email,
                        statusConfig[record.status].label,
                        record.arrivalTime ?? "",
                    ]);
                });
            });

        const csv = rows
            .map((row) =>
                row.map((value) => `"${value.replaceAll('"', '""')}"`).join(";"),
            )
            .join("\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `presences-${selectedYear}.csv`;
        link.click();

        URL.revokeObjectURL(url);
    };

    const getPeriodLabel = () => {
        const date = new Date(`${selectedDate}T12:00:00`);

        if (view === "year") {
            return selectedYear;
        }

        if (view === "month") {
            return formatMonth(date);
        }

        return formatDate(selectedDate);
    };

    const summary =
        view === "day"
            ? {
                  present: dailyStats.present,
                  absent: dailyStats.absent,
                  late: dailyStats.late,
                  excused: dailyStats.excused,
                  total: students.length,
              }
            : view === "month"
              ? { ...monthlyStats, total: monthlyStats.total }
              : { ...yearlyStats, total: yearlyStats.total };

    const rate =
        summary.total > 0
            ? Math.round(
                  ((summary.present + summary.late) / summary.total) * 100,
              )
            : 0;

    return (
        <ContainerScrollbar height="75vh">
            <div className="space-y-6 pb-5">

                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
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
                        onClick={exportCSV}
                        variant="outline"
                        className="gap-2"
                    >
                        <Download className="size-4" />
                        Exporter CSV
                    </Button>
                </div>

                {/* View selector */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-3">
                    <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
                        {([
                            { value: "day", label: "Jour", icon: CalendarDays },
                            { value: "month", label: "Mois", icon: CalendarRange },
                            { value: "year", label: "Année", icon: Calendar },
                        ] as const).map((item) => {
                            const Icon = item.icon;

                            return (
                                <button
                                    key={item.value}
                                    onClick={() => changeView(item.value)}
                                    className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition ${
                                        view === item.value
                                            ? "bg-background text-foreground shadow-sm"
                                            : "text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    <Icon className="size-4" />
                                    {item.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => changeDate(-1)}
                        >
                            <ChevronLeft className="size-4" />
                        </Button>

                        {view === "day" ? (
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(event) =>
                                    setSelectedDate(event.target.value)
                                }
                                className="h-9 rounded-md border bg-background px-3 text-sm"
                            />
                        ) : view === "month" ? (
                            <input
                                type="month"
                                value={selectedMonth}
                                onChange={(event) =>
                                    setSelectedDate(`${event.target.value}-01`)
                                }
                                className="h-9 rounded-md border bg-background px-3 text-sm"
                            />
                        ) : (
                            <Select
                                value={selectedYear}
                                onValueChange={(value) =>
                                    setSelectedDate(`${value}-01-01`)
                                }
                            >
                                <SelectTrigger className="w-[120px]">
                                    <SelectValue placeholder="Année" />
                                </SelectTrigger>

                                <SelectContent>
                                    {Array.from(
                                        { length: 10 },
                                        (_, index) =>
                                            new Date().getFullYear() - index,
                                    ).map((year) => (
                                        <SelectItem key={year} value={String(year)}>
                                            {year}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}

                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => changeDate(1)}
                        >
                            <ChevronRight className="size-4" />
                        </Button>

                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setSelectedDate(getLocalDate(new Date()))}
                        >
                            Aujourd'hui
                        </Button>
                    </div>
                </div>

                {/* Period label */}
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                            Période sélectionnée
                        </p>
                        <h3 className="mt-1 text-base font-semibold capitalize">
                            {getPeriodLabel()}
                        </h3>
                    </div>
                    <span className="rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium">
                        {view === "day"
                            ? "Vue quotidienne"
                            : view === "month"
                              ? "Vue mensuelle"
                              : "Vue annuelle"}
                    </span>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatCard
                        label="Présents"
                        value={summary.present}
                        icon={UserCheck}
                        color="text-emerald-600"
                        background="bg-emerald-50"
                    />
                    <StatCard
                        label="Absents"
                        value={summary.absent}
                        icon={UserX}
                        color="text-red-600"
                        background="bg-red-50"
                    />
                    <StatCard
                        label="Retards"
                        value={summary.late}
                        icon={Clock}
                        color="text-amber-600"
                        background="bg-amber-50"
                    />
                    <StatCard
                        label="Justifiés"
                        value={summary.excused}
                        icon={ClipboardCheck}
                        color="text-blue-600"
                        background="bg-blue-50"
                    />
                </div>

                {/* Attendance rate */}
                <div className="rounded-xl border bg-card p-4">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-sm font-medium">
                                Taux de présence
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Présents et retards par rapport aux enregistrements
                            </p>
                        </div>
                        <span className="text-2xl font-bold tabular-nums">
                            {rate}%
                        </span>
                    </div>

                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-emerald-500 transition-all"
                            style={{ width: `${rate}%` }}
                        />
                    </div>
                </div>

                {/* Daily actions */}
                {view === "day" && (
                    <>
                        <div className="flex flex-col justify-between gap-3 rounded-xl border bg-card p-4 sm:flex-row sm:items-center">
                            <div>
                                <h3 className="font-semibold">
                                    Pointage des élèves
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {dailyStats.recorded} sur {students.length} élèves pointés
                                    {dailyStats.pending > 0 &&
                                        ` · ${dailyStats.pending} en attente`}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={resetDay}
                                    className="gap-2"
                                >
                                    <RotateCcw className="size-4" />
                                    Réinitialiser
                                </Button>
                                <Button
                                    size="sm"
                                    onClick={markAllPresent}
                                    className="gap-2"
                                >
                                    <Check className="size-4" />
                                    Tous présents
                                </Button>
                            </div>
                        </div>

                        {/* Search and filter */}
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Rechercher un élève..."
                                    className="pl-9"
                                />
                            </div>

                            <div className="relative flex items-end gap-3">
                              
                                <Filter className="top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Select
                                    value={statusFilter}
                                    onValueChange={setStatusFilter}
                                >
                                    <SelectTrigger className="w-full sm:w-48">
                                        <SelectValue placeholder="Tous les statuts" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        <SelectItem value="all">Tous les statuts</SelectItem>
                                        <SelectItem value="present">Présents</SelectItem>
                                        <SelectItem value="absent">Absents</SelectItem>
                                        <SelectItem value="late">En retard</SelectItem>
                                        <SelectItem value="excused">Justifiés</SelectItem>
                                        <SelectItem value="pending">Non pointés</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Students list */}
                        <div className="overflow-hidden rounded-xl border bg-card">
                            <div className="hidden grid-cols-[minmax(0,1fr)_130px_230px] gap-3 border-b bg-muted/40 px-4 py-3 text-xs font-semibold text-muted-foreground md:grid">
                                <span>ÉLÈVE</span>
                                <span>STATUT</span>
                                <span className="text-right">ACTIONS</span>
                            </div>

                            <div className="divide-y">
                                {filteredStudents.map((student) => {
                                    const record = getRecord(student.id);
                                    const status = record?.status;
                                    const config = status
                                        ? statusConfig[status]
                                        : null;

                                    return (
                                        <div
                                            key={student.id}
                                            className="flex flex-col gap-3 p-4 transition hover:bg-muted/20 md:grid md:grid-cols-[minmax(0,1fr)_130px_230px] md:items-center"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                                                    {student.firstname[0]}
                                                    {student.lastname[0]}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-semibold">
                                                        {student.firstname}{" "}
                                                        {student.lastname}
                                                    </p>
                                                    <p className="truncate text-xs text-muted-foreground">
                                                        {student.email}
                                                    </p>
                                                    {record?.arrivalTime && (
                                                        <p className="mt-1 text-xs text-muted-foreground">
                                                            Arrivée : {record.arrivalTime}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            <div>
                                                {config ? (
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${config.color}`}
                                                    >
                                                        <config.icon className="size-3.5" />
                                                        {config.label}
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex rounded-full border border-dashed px-2.5 py-1 text-xs text-muted-foreground">
                                                        Non pointé
                                                    </span>
                                                )}
                                            </div>

                                            <div className="flex flex-wrap gap-1.5 md:justify-end">
                                                {statusOptions.map((option) => {
                                                    const item = statusConfig[option];
                                                    const Icon = item.icon;

                                                    return (
                                                        <button
                                                            key={option}
                                                            title={item.label}
                                                            onClick={() =>
                                                                updateStatus(
                                                                    student.id,
                                                                    option,
                                                                )
                                                            }
                                                            className={`flex size-8 items-center justify-center rounded-lg border transition ${
                                                                status === option
                                                                    ? item.color
                                                                    : "border-transparent bg-muted/60 text-muted-foreground hover:border-border hover:bg-muted"
                                                            }`}
                                                        >
                                                            <Icon className="size-4" />
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                })}

                                {filteredStudents.length === 0 && (
                                    <div className="py-12 text-center">
                                        <Users className="mx-auto size-8 text-muted-foreground" />
                                        <p className="mt-3 text-sm font-medium">
                                            Aucun élève trouvé
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Modifiez votre recherche ou votre filtre.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex flex-wrap gap-3">
                            {statusOptions.map((status) => {
                                const config = statusConfig[status];
                                const Icon = config.icon;

                                return (
                                    <div
                                        key={status}
                                        className="flex items-center gap-1.5 text-xs text-muted-foreground"
                                    >
                                        <Icon className="size-3.5" />
                                        {config.label}
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}

                {/* Monthly view */}
                {view === "month" && (
                    <div className="space-y-4">
                        <div className="rounded-xl border bg-card p-4">
                            <div className="flex items-center gap-2">
                                <CalendarRange className="size-5 text-primary" />
                                <h3 className="font-semibold">
                                    Bilan du mois
                                </h3>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Résumé des pointages enregistrés pendant{" "}
                                {formatMonth(new Date(`${selectedDate}T12:00:00`))}.
                            </p>

                            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Total pointages
                                    </p>
                                    <p className="mt-1 text-2xl font-bold">
                                        {monthlyStats.total}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Présences
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-emerald-600">
                                        {monthlyStats.present}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Absences
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-red-600">
                                        {monthlyStats.absent}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Retards
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-amber-600">
                                        {monthlyStats.late}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border bg-card p-4">
                            <h3 className="font-semibold">
                                Historique des journées
                            </h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Sélectionnez une journée pour consulter ou modifier
                                son pointage.
                            </p>

                            <div className="mt-4 space-y-2">
                                {Object.entries(attendance)
                                    .filter(([date]) =>
                                        date.startsWith(selectedMonth),
                                    )
                                    .sort(([a], [b]) => b.localeCompare(a))
                                    .map(([date, records]) => {
                                        const present = records.filter(
                                            (item) =>
                                                item.status === "present" ||
                                                item.status === "late",
                                        ).length;

                                        const absent = records.filter(
                                            (item) =>
                                                item.status === "absent",
                                        ).length;

                                        return (
                                            <button
                                                key={date}
                                                onClick={() => {
                                                    setSelectedDate(date);
                                                    setView("day");
                                                }}
                                                className="flex w-full flex-col justify-between gap-3 rounded-lg border p-3 text-left transition hover:border-primary/40 hover:bg-muted/30 sm:flex-row sm:items-center"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                                        <CalendarDays className="size-4" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium capitalize">
                                                            {formatDate(date)}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {records.length} pointages
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3 text-xs">
                                                    <span className="text-emerald-600">
                                                        {present} présents
                                                    </span>
                                                    <span className="text-red-600">
                                                        {absent} absents
                                                    </span>
                                                    <ChevronRight className="size-4 text-muted-foreground" />
                                                </div>
                                            </button>
                                        );
                                    })}

                                {!Object.keys(attendance).some((date) =>
                                    date.startsWith(selectedMonth),
                                ) && (
                                    <p className="py-8 text-center text-sm text-muted-foreground">
                                        Aucune présence enregistrée pour ce mois.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Yearly view */}
                {view === "year" && (
                    <div className="space-y-4">
                        <div className="rounded-xl border bg-card p-4">
                            <div className="flex items-center gap-2">
                                <Calendar className="size-5 text-primary" />
                                <h3 className="font-semibold">
                                    Bilan annuel {selectedYear}
                                </h3>
                            </div>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Vue globale des pointages de l'année.
                            </p>

                            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Total pointages
                                    </p>
                                    <p className="mt-1 text-2xl font-bold">
                                        {yearlyStats.total}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Présences
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-emerald-600">
                                        {yearlyStats.present}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Absences
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-red-600">
                                        {yearlyStats.absent}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Retards
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-amber-600">
                                        {yearlyStats.late}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border bg-card p-4">
                            <h3 className="font-semibold">
                                Activité mensuelle
                            </h3>

                            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                                {Array.from({ length: 12 }, (_, index) => {
                                    const date = new Date(
                                        Number(selectedYear),
                                        index,
                                        1,
                                    );
                                    const month = `${selectedYear}-${String(index + 1).padStart(2, "0")}`;

                                    const records = Object.entries(attendance)
                                        .filter(([key]) =>
                                            key.startsWith(month),
                                        )
                                        .flatMap(([, value]) => value);

                                    const present = records.filter(
                                        (record) =>
                                            record.status === "present" ||
                                            record.status === "late",
                                    ).length;

                                    const absent = records.filter(
                                        (record) =>
                                            record.status === "absent",
                                    ).length;

                                    return (
                                        <button
                                            key={month}
                                            onClick={() => {
                                                setSelectedDate(`${month}-01`);
                                                setView("month");
                                            }}
                                            className="rounded-xl border p-3 text-left transition hover:border-primary/40 hover:bg-muted/30"
                                        >
                                            <p className="text-sm font-semibold capitalize">
                                                {date.toLocaleDateString("fr-FR", {
                                                    month: "long",
                                                })}
                                            </p>
                                            <p className="mt-3 text-xl font-bold">
                                                {records.length}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                pointages
                                            </p>

                                            <div className="mt-3 flex items-center justify-between text-xs">
                                                <span className="text-emerald-600">
                                                    {present} présents
                                                </span>
                                                <span className="text-red-600">
                                                    {absent} absents
                                                </span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {/* Footer information */}
                <div className="flex items-start gap-3 rounded-xl border border-dashed p-4">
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
            </div>
        </ContainerScrollbar>
    );
}

interface StatCardProps {
    label: string;
    value: number;
    icon: typeof Users;
    color: string;
    background: string;
}

function StatCard({
    label,
    value,
    icon: Icon,
    color,
    background,
}: StatCardProps) {
    return (
        <div className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-muted-foreground">
                    {label}
                </p>
                <div className={`rounded-lg p-2 ${background} ${color}`}>
                    <Icon className="size-4" />
                </div>
            </div>
            <p className="mt-3 text-2xl font-bold tabular-nums">
                {value}
            </p>
        </div>
    );
}
