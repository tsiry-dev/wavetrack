import { useState } from "react";
import { CalendarDays, CalendarRange } from "lucide-react";


import { Button } from "@/components/ui/button";
import AtendanceDay from "./components/atendance-day";
import AtendanceMonth from "./components/atendance-month";
import ContainerScrollbar from "@/components/ui/container-scrollbar";
import type { AttendanceStats, AttendanceStudent } from "./types/types";

type Props = {
    students: AttendanceStudent[];
    attendances: AttendanceStudent[];
    attendancePerMonth: any;
    attendanceStats: AttendanceStats
};

type Page = "day" | "month";

export default function AtendanceManage({ students, attendances,attendancePerMonth, attendanceStats }: Props) {
    const [page, setPage] = useState<Page>("day");
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());

    
    
    return (
        <ContainerScrollbar height="80vh" >
            <div className="space-y-6">
                {/* Navigation */}
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">
                            Gestion des présences
                        </h2>
                        <p className="text-muted-foreground">
                            Suivi des présences des étudiants.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border bg-muted/40 p-1">
                        <Button
                            variant={page === "day" ? "default" : "ghost"}
                            onClick={() => setPage("day")}
                            className="gap-2"
                        >
                            <CalendarDays className="size-4" />
                            Jour
                        </Button>

                        <Button
                            variant={page === "month" ? "default" : "ghost"}
                            onClick={() => setPage("month")}
                            className="gap-2"
                        >
                            <CalendarRange className="size-4" />
                            Mois
                        </Button>
                    </div>
                </div>

                {/* Pages */}
                {page === "day" ? (
                    // <AtendanceDay
                    //     selectedDate={selectedDate}
                    //     onDateChange={setSelectedDate}
                    //     attendances={attendances}
                    // />
                    <AtendanceDay attendances={attendances} attendanceStats={attendanceStats} />
                ) : (
                    <AtendanceMonth
                        attendancePerMonth={attendancePerMonth}
                        selectedDate={selectedDate}
                        onDateChange={setSelectedDate}
                    />
                )}
            </div>
        </ContainerScrollbar>
    );
}