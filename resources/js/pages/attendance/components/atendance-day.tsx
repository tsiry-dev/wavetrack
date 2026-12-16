import { useEffect, useMemo,useRef, useState } from "react";

import {
    CalendarDays,
    Clock,
    Users,
    UserRound,
    Check,
    X,
    Timer,
    RotateCcw,
    CheckCircle2,
    CircleAlert,
} from "lucide-react";

import { format } from "date-fns";
import { fr } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

import type { AttendanceRecord, AttendanceStats, AttendanceStudent } from "../types/types";
import AtendanceStatCard from "./ui/atendance-stat-card";
import AtendanceItem from "./atendance-item";
import { useDispatch } from "react-redux";
import { setSelectedDateAction } from "@/store/features/attendanceSlice";
import { router, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import { useSelector } from "react-redux";
import { RootState } from "@/store";





type AtendanceDayProps = {
    attendances: AttendanceStudent[];
    attendanceStats: AttendanceStats;
};

export default function AtendanceDay({ attendances , attendanceStats}: AtendanceDayProps) {
    
        console.log("Statistique", attendanceStats);
        
    // Date du jour sélectionnée automatiquement
    const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
    const dateKey = format(selectedDate, "yyyy-MM-dd");
    const [attendance, setAttendance] = useState<
        Record<number, AttendanceRecord>
    >({});
    const dispatch = useDispatch();
    dispatch(setSelectedDateAction(dateKey));
    const { selectedDate: dateActive } = useSelector((state: RootState) => state.attendance);

    //Selector state
    const { waveActive } = useSelector((state: RootState) => state.wave);
    

    // Initialiser les statuts depuis Laravel
    useEffect(() => {
        const initial: Record<number, AttendanceRecord> = {};

        attendances.forEach((student) => {
            const attendanceDate = student.attendance_date?.slice(0, 10);

            if (attendanceDate === dateKey) {
                initial[student.id] = {
                    status: student.attendance_status,
                    justification: student.justification ?? "",
                };
            } else {
                initial[student.id] = {
                    status: null,
                    justification: "",
                };
            }
        });

        setAttendance(initial);
    }, [attendances, dateKey]);


    const stats = {
        total: attendanceStats?.total ?? 0,
        present: attendanceStats?.present ?? 0,
        absent: attendanceStats?.absent ?? 0,
        late: attendanceStats?.late ?? 0,
        pending: attendanceStats?.pending ?? 0,
        progress: attendanceStats?.progress ?? 0,
    };

    const audioRef = useRef<HTMLAudioElement | null>(null);
    const hasPlayed = useRef(false);

    useEffect(() => {
        const completed = stats.total > 0 && stats.pending === 0;

        if (completed && !hasPlayed.current) {
            hasPlayed.current = true;

            audioRef.current?.play().catch((error) => {
                console.warn("Impossible de jouer le son :", error);
            });
        }

        if (!completed) {
            hasPlayed.current = false;
        }
    }, [stats.total, stats.pending]);


    const handleSelectedDate = (date: Date) => {
        const formattedDate = format(date, "yyyy-MM-dd");

        setSelectedDate(date);
        dispatch(setSelectedDateAction(formattedDate));

        router.get(
            route("waves.show", waveActive?.slug),
            { selectedDate: formattedDate },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                only: ["attendances", "attendanceStats", "selectedDate"],
            }
        );
    };


    return (
        
        <div className="space-y-6">
        <audio
            ref={audioRef}
            src="/songs/positive.wav"
            preload="auto"
            />

            {/* Date */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-950">
                        <CalendarDays className="size-6" />
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Date sélectionnée
                        </p>

                        <p className="text-lg font-bold capitalize">
                            {format(selectedDate, "EEEE d MMMM yyyy", {
                                locale: fr,
                            })}
                        </p>
                    </div>
                </div>

                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="gap-2">
                            <CalendarDays className="size-4" />
                            Choisir une date
                        </Button>
                    </PopoverTrigger>

                    <PopoverContent className="w-auto p-0" align="end">
                        <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={(date) => {
                                if (date) {
                                    setSelectedDate(date);
                                    dispatch(setSelectedDateAction(format(date, "yyyy-MM-dd")));
                                    handleSelectedDate(date);
                                }
                            }}
                            disabled={(date) => date > new Date(new Date().setHours(0, 0, 0, 0))}
                            locale={fr}
                        />
                    </PopoverContent>
                </Popover>
            </div>

            {/* Statistiques */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <AtendanceStatCard
                    label="Étudiants"
                    value={stats.total}
                    icon={<Users className="size-5" />}
                    color="blue"
                />

                <AtendanceStatCard
                    label="Présents"
                    value={stats.present}
                    icon={<CheckCircle2 className="size-5" />}
                    color="green"
                />

                <AtendanceStatCard
                    label="Absents"
                    value={stats.absent}
                    icon={<CircleAlert className="size-5" />}
                    color="red"
                />

                <AtendanceStatCard
                    label="En retard"
                    value={stats.late}
                    icon={<Clock className="size-5" />}
                    color="orange"
                />
            </div>


            {/* Progression multicolore */}
            <div className="space-y-3 rounded-xl border bg-card p-5">
                <div className="flex items-center justify-between">
                    <p className="font-semibold">
                        Progression des présences
                    </p>

                    <span className="text-sm font-bold text-muted-foreground">
                        {stats.progress}%
                    </span>
                </div>

                <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
                    {stats.total > 0 && (
                        <>
                            <div
                                className="h-full bg-green-500 transition-all duration-300"
                                style={{
                                    width: `${(stats.present / stats.total) * 100}%`,
                                }}
                            />

                            <div
                                className="h-full bg-red-500 transition-all duration-300"
                                style={{
                                    width: `${(stats.absent / stats.total) * 100}%`,
                                }}
                            />

                            <div
                                className="h-full bg-orange-500 transition-all duration-300"
                                style={{
                                    width: `${(stats.late / stats.total) * 100}%`,
                                }}
                            />

                            <div
                                className="h-full bg-muted-foreground/30 transition-all duration-300"
                                style={{
                                    width: `${(stats.pending / stats.total) * 100}%`,
                                }}
                            />
                        </>
                    )}
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <span>🟢 Présents ({stats.present})</span>
                    <span>🔴 Absents ({stats.absent})</span>
                    <span>🟠 Retards ({stats.late})</span>
                    <span>⚪ En attente ({stats.pending})</span>
                </div>

                <p className="text-sm text-muted-foreground">
                    {stats.pending} étudiant(s) en attente de pointage.
                </p>
            </div>


            {/* Liste des étudiants */}
            <div className="overflow-hidden rounded-xl border bg-card">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
                    <div>
                        <h3 className="text-lg font-bold">
                            Liste des étudiants
                        </h3>

                        <p className="text-sm text-muted-foreground">
                            Consultez et modifiez les présences.
                        </p>
                    </div>

                    <span className="rounded-lg bg-muted px-3 py-2 text-sm font-semibold">
                        {stats.total - stats.pending}/{stats.total} pointés
                    </span>
                </div>

                <div className="divide-y">
                    {attendances.length > 0 ? (
                        attendances.map((student: AttendanceStudent) => (
                            <AtendanceItem
                                key={student.id}
                                student={student}
                                attendance={attendance}
                                setAttendance={setAttendance}
                                selectedDate={format(selectedDate, "yyyy-MM-dd")}
                            />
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
