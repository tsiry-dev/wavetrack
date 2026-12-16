import AppContainer from "@/components/app-container";
import ContainerScrollbar from "@/components/ui/container-scrollbar";

import { Wave } from "./types/wave";
import { ReactElement } from "react";
import AppLayout from "@/layouts/app-layout";
import WaveActions from "./components/wave-actions";
import { formatDate } from "@/lib/utils";
import { useDispatch } from "react-redux";
import { setWaveActiveAction } from "@/store/features/waveSlice";
import { AttendanceStats, AttendanceStudent } from "../attendance/types/types";
import { Student } from "../students/types/student";



const attendanceData = [
    { day: "Lun", percentage: 85 },
    { day: "Mar", percentage: 92 },
    { day: "Mer", percentage: 78 },
    { day: "Jeu", percentage: 95 },
    { day: "Ven", percentage: 88 },
    { day: "Sam", percentage: 72 },
    { day: "Dim", percentage: 90 },
];

const studentStats = [
    { label: "Présents", value: 24, color: "bg-emerald-500" },
    { label: "Absents", value: 4, color: "bg-red-500" },
    { label: "En retard", value: 2, color: "bg-amber-500" },
];

type WaveDetailProps = {
    wave: Wave;
    students: Student[];
    attendances: AttendanceStudent[];
    attendancePerMonth: any;
    attendanceStats: AttendanceStats
}

export default function WaveDetail({ 
    wave, 
    students,
    attendances,
    attendancePerMonth,
    attendanceStats
}: WaveDetailProps) {

    console.log("Présences: ",attendances);
    

    const dispatch = useDispatch();
    dispatch(setWaveActiveAction(wave));
    
    
    return (
        <AppContainer>
            <ContainerScrollbar  >
                {/* Statistiques */}
                <section className="space-y-4">

                    <div className="grid gap-4 lg:grid-cols-3">
                        {/* Évolution des présences */}
                        <div className="rounded-xl border bg-card p-5 lg:col-span-2">
                            <div className="mb-6 flex items-center justify-between">
                                <div>
                                    <h3 className="font-semibold">
                                        Évolution des présences
                                    </h3>
                                    <p className="text-xs text-muted-foreground">
                                        Taux de présence cette semaine
                                    </p>
                                </div>

                                <span className="rounded-lg bg-emerald-500/10 px-3 py-1.5 text-sm font-semibold text-emerald-600">
                                    +8.5%
                                </span>
                            </div>

                            <div className="flex h-48 items-end justify-between gap-3">
                                {attendanceData.map((item) => (
                                    <div
                                        key={item.day}
                                        className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                                    >
                                        <span className="text-xs font-medium text-muted-foreground">
                                            {item.percentage}%
                                        </span>

                                        <div className="flex h-full w-full items-end overflow-hidden rounded-t-md bg-muted">
                                            <div
                                                className="w-full rounded-t-md bg-primary transition-all duration-300 hover:opacity-80"
                                                style={{
                                                    height: `${item.percentage}%`,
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

                        {/* Répartition des élèves */}
                        <div className="rounded-xl border bg-card p-5">
                            <div className="mb-6">
                                <h3 className="font-semibold">
                                    Assiduité des élèves
                                </h3>
                                <p className="text-xs text-muted-foreground">
                                    Répartition actuelle
                                </p>
                            </div>

                            <div className="mb-6 flex flex-col items-center">
                                <div className="flex size-32 flex-col items-center justify-center rounded-full border-[12px] border-emerald-500/20">
                                    <span className="text-3xl font-bold">80%</span>
                                    <span className="text-xs text-muted-foreground">
                                        Présence
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {studentStats.map((stat) => (
                                    <div key={stat.label} className="space-y-2">
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-2">
                                                <span className={`size-2.5 rounded-full ${stat.color}`} />
                                                <span>{stat.label}</span>
                                            </div>

                                            <span className="font-semibold">
                                                {stat.value}
                                            </span>
                                        </div>

                                        <div className="h-2 overflow-hidden rounded-full bg-muted">
                                            <div
                                                className={`h-full rounded-full ${stat.color}`}
                                                style={{
                                                    width: `${(stat.value / 30) * 100}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Actions */}
                <WaveActions 
                     students={students} 
                     wave={wave}
                     attendances={attendances}
                     attendancePerMonth={attendancePerMonth}
                     attendanceStats={attendanceStats}
                />

            </ContainerScrollbar>
        </AppContainer>
    );
}

WaveDetail.layout = (page: any) => {
    const element = page?.props?.wave ? page : page?.children;
    const wave = element?.props?.wave as Wave | undefined;

    const waveTitle = `${wave?.title} | Rentrée ${formatDate(wave?.startDate)}`;

    return (
        <AppLayout
            breadcrumbs={[
                { title: "Vagues", href: "/waves" },
                { title: waveTitle ?? "Vague", href: "" },
            ]}
        >
            {element}
        </AppLayout>
    );
};