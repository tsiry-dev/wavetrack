import {
    CalendarRange,
    CalendarDays,
    CheckCircle2,
    Clock,
    UserRound,
    XCircle,
} from "lucide-react";

import { format } from "date-fns";
import { fr } from "date-fns/locale";


import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";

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
import { Student } from "@/pages/students/types/student";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { AttendanceStudent } from "../types/types";
// import { setSelectedMonthAction } from "@/store/features/attendanceSlice";

type Props = {
    attendancePerMonth: any;
    selectedDate: Date;
    onDateChange: (date: Date) => void;
};

export default function AtendanceMonth({
    attendancePerMonth,
    selectedDate,
    onDateChange,
}: Props) {

    const { waveActive } = useSelector((state: RootState) => state.wave);

    console.log("Attendance per month", attendancePerMonth);
    


    const handleSelectedMonth = (date: Date) => {
        const month = date.getMonth() + 1;
        const year = date.getFullYear();

        router.get(
            route("waves.show", waveActive?.slug),
            {
                selectedMonth: month,
                selectedYear: year,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                only: [
                    "attendancePerMonth",
                    "selectedMonth",
                    "selectedYear",
                ],
            }
        );
    };


    return (
        <div className="space-y-6">
            {/* Sélection du mois */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-violet-100 p-3 text-violet-600 dark:bg-violet-950">
                        <CalendarRange className="size-6" />
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Mois sélectionné
                        </p>

                        <p className="text-lg font-bold capitalize">
                            {format(selectedDate, "MMMM yyyy", {
                                locale: fr,
                            })}
                        </p>
                    </div>
                </div>

                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="gap-2">
                            <CalendarDays className="size-4" />
                            Choisir un mois
                        </Button>
                    </PopoverTrigger>

                    <PopoverContent className="w-auto p-2" align="end">
                        <div className="flex gap-2">
                            <Select
                                value={String(selectedDate.getMonth())}
                                onValueChange={(month) => {
                                    const date = new Date(
                                        selectedDate.getFullYear(),
                                        Number(month),
                                        1
                                    );

                                    onDateChange(date);
                                    handleSelectedMonth(date);
                                }}
                            >
                                <SelectTrigger className="w-[140px]">
                                    <SelectValue placeholder="Mois" />
                                </SelectTrigger>

                                <SelectContent>
                                    {Array.from({ length: 12 }, (_, index) => {
                                        const date = new Date(
                                            selectedDate.getFullYear(),
                                            index,
                                            1
                                        );

                                        const isFuture =
                                            selectedDate.getFullYear() === new Date().getFullYear() &&
                                            index > new Date().getMonth();

                                        return (
                                            <SelectItem
                                                key={index}
                                                value={String(index)}
                                                disabled={isFuture}
                                            >
                                                {format(date, "MMMM", { locale: fr })}
                                            </SelectItem>
                                        );
                                    })}
                                </SelectContent>
                            </Select>

                            <Select
                                value={String(selectedDate.getFullYear())}
                                onValueChange={(year) => {
                                    const date = new Date(
                                        Number(year),
                                        selectedDate.getMonth(),
                                        1
                                    );

                                    onDateChange(date);
                                    handleSelectedMonth(date);
                                }}
                            >
                                <SelectTrigger className="w-[110px]">
                                    <SelectValue placeholder="Année" />
                                </SelectTrigger>

                                <SelectContent>
                                    {Array.from({ length: 6 }, (_, index) => {
                                        const year = new Date().getFullYear() - index;

                                        return (
                                            <SelectItem key={year} value={String(year)}>
                                                {year}
                                            </SelectItem>
                                        );
                                    })}
                                </SelectContent>
                            </Select>
                        </div>
                    </PopoverContent>
                </Popover>
            </div>

            {/* Résumé */}
            {/* <div className="grid gap-4 sm:grid-cols-3">
                <SummaryCard
                    label="Présences"
                    value={0}
                    icon={<CheckCircle2 className="size-5" />}
                    color="green"
                />

                <SummaryCard
                    label="Absences"
                    value={0}
                    icon={<XCircle className="size-5" />}
                    color="red"
                />

                <SummaryCard
                    label="Retards"
                    value={0}
                    icon={<Clock className="size-5" />}
                    color="orange"
                />
            </div> */}

            {/* Tableau des étudiants */}
            <div className="overflow-hidden rounded-xl border bg-card">
                <div className="border-b p-5">
                    <h3 className="text-lg font-bold">
                        Résumé mensuel des étudiants
                    </h3>

                    <p className="text-sm text-muted-foreground">
                        Statistiques du mois de{" "}
                        {format(selectedDate, "MMMM yyyy", {
                            locale: fr,
                        })}
                    </p>
                </div>

                <div className="divide-y">
                    {attendancePerMonth?.length > 0 ? (
                        attendancePerMonth?.map((student: AttendanceStudent) => (
                            <div
                                key={student.id}
                                className="flex flex-wrap items-center gap-4 p-4"
                            >
                                <div className="flex min-w-[180px] flex-1 items-center gap-3">
                                    <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">
                                        {student.image ? (
                                            <img
                                                src={`/storage/${student.image}`}
                                                alt={`${student.firstname} ${student.lastname}`}
                                                className="size-full object-cover"
                                            />
                                        ) : (
                                            <UserRound className="size-5 text-muted-foreground" />
                                        )}
                                    </div>

                                    <div className="min-w-0">
                                        <p className="truncate font-semibold">
                                            {student.firstname} {student.lastname}
                                        </p>
                                        <p className="truncate text-sm text-muted-foreground">
                                            {student.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <MonthCount
                                        value={student?.total_present}
                                        label="Présent"
                                        color="green"
                                    />

                                    <MonthCount
                                        value={student?.total_absent}
                                        label="Absent"
                                        color="red"
                                    />

                                    <MonthCount
                                        value={student?.total_retard}
                                        label="Retard"
                                        color="orange"
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-10 text-center text-muted-foreground">
                            Aucun étudiant disponible.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

/* Résumé */

function SummaryCard({
    label,
    value,
    icon,
    color,
}: {
    label: string;
    value: number;
    icon: React.ReactNode;
    color: "green" | "red" | "orange";
}) {
    const styles = {
        green: "bg-green-100 text-green-600 dark:bg-green-950",
        red: "bg-red-100 text-red-600 dark:bg-red-950",
        orange: "bg-orange-100 text-orange-600 dark:bg-orange-950",
    };

    return (
        <div className="flex items-center gap-4 rounded-xl border bg-card p-5">
            <div className={`rounded-xl p-3 ${styles[color]}`}>
                {icon}
            </div>

            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </div>
    );
}

/* Compteur */

function MonthCount({
    value = 0,
    label,
    color,
}: {
    value: number | null;
    label: string;
    color: "green" | "red" | "orange";
}) {
    const styles = {
        green: "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400",
        red: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400",
        orange: "bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
    };

    

    return (
        <div className={`min-w-20 rounded-lg px-3 py-2 text-center ${styles[color]}`}>
            <p className="text-lg font-bold">{value}</p>
            <p className="text-xs font-medium">{label}</p>
        </div>
    );
}