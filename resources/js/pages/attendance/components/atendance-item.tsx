
import { router } from "@inertiajs/react";
import { 
    useState, 
    type Dispatch, 
    type SetStateAction 
} from "react";

import {
    Check,
    RotateCcw,
    Timer,
    UserRound,
    X,
    Save,
} from "lucide-react";

import AtendanceStatusBadge from "./ui/atendance-badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import type {
    AtendanceStatus,
    AttendanceRecord,
    AttendanceStudent,
} from "../types/types";
import { format } from "date-fns";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { route } from "ziggy-js";

interface AtendanceItemProps {
    attendance: Record<number, AttendanceRecord>;
    student: AttendanceStudent;
    selectedDate: string;
    setAttendance: Dispatch<
        SetStateAction<Record<number, AttendanceRecord>>
    >;
}

export default function AtendanceItem({
    attendance,
    student,
    setAttendance,
}: AtendanceItemProps) {

    
    const [processing, setProcessing] = useState(false);
    const record = attendance[student.id];
    const status = record?.status;
    const justification = record?.justification ?? "";
    const { selectedDate } = useSelector((state: RootState) => state.attendance);


    const updateJustification = (value: string) => {
        setAttendance((prev) => ({
            ...prev,
            [student.id]: {
                status: prev[student.id]?.status ?? null,
                justification: value,
            },
        }));
    };

    // Enregistrement dans Laravel
    const handleStoreAttendance = (
        newStatus: AtendanceStatus,
        newJustification = ""
    ) => {
        setProcessing(true);

        router.post(
            "/attendances",
            {
                user_id: student.id,
                wave_id: student.wave_id,
                attendance_date: format(
                    new Date(`${selectedDate}T${format(new Date(), "HH:mm:ss")}`),
                    "yyyy-MM-dd HH:mm:ss"
                ),
                status: newStatus,
                justification: newJustification,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setAttendance((prev) => ({
                        ...prev,
                        [student.id]: {
                            status: newStatus,
                            justification: newJustification,
                        },
                    }));
                },
                onFinish: () => setProcessing(false),
                onError: (errors) => {
                    console.log("Erreurs Laravel :", errors);
                },
            }
        );
    };

    // Réinitialisation locale
    const resetStatus = () => {
        setAttendance((prev) => ({
            ...prev,
            [student.id]: {
                status: null,
                justification: "",
            },
        }));
    };

    const handleRemoveAttendance = (id: number) => {
        router.delete(route('attendances.delete', id),{
            onSuccess: () => {},
            onError: () => {}
        })
    }


    return (
        <div className="space-y-4 p-5 transition-colors hover:bg-muted/30">
            {/* Informations étudiant */}
            <div className="flex flex-wrap items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">
                    {student.image ? (
                        <img
                            src={`/storage/${student.image}`}
                            alt={`${student.firstname} ${student.lastname}`}
                            className="size-full object-cover"
                        />
                    ) : (
                        <UserRound className="size-6 text-muted-foreground" />
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                        {student.firstname} {student.lastname}
                    </p>
                    <p className="truncate text-sm text-muted-foreground">
                        {student.email}
                    </p>
                </div>

                <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold capitalize">
                    {student.student_status ?? "Non défini"}
                </span>

                {status ? (
                    <AtendanceStatusBadge status={status} />
                ) : (
                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                        En attente
                    </span>
                )}
            </div>

            {/* Boutons de présence */}
            <div className="flex flex-wrap items-center gap-2">
                <Button
                    size="sm"
                    disabled={processing}
                    variant={status === "present" ? "default" : "outline"}
                    className={`gap-2 ${
                        status === "present"
                            ? "bg-green-600 hover:bg-green-700"
                            : ""
                    }`}
                    onClick={() => handleStoreAttendance("present")}
                >
                    <Check className="size-4" />
                    Présent
                </Button>

                <Button
                    size="sm"
                    disabled={processing}
                    variant={status === "absent" ? "destructive" : "outline"}
                    className="gap-2"
                    onClick={() =>
                        setAttendance((prev) => ({
                            ...prev,
                            [student.id]: {
                                status: "absent",
                                justification: prev[student.id]?.justification ?? "",
                            },
                        }))
                    }
                >
                    <X className="size-4" />
                    Absent
                </Button>

                <Button
                    size="sm"
                    disabled={processing}
                    variant="outline"
                    className={
                        status === "retard"
                            ? "!border-orange-500 !bg-orange-500 !text-white hover:!bg-orange-600 hover:!text-white"
                            : "gap-2"
                    }
                    onClick={() =>
                        setAttendance((prev) => ({
                            ...prev,
                            [student.id]: {
                                status: "retard",
                                justification: prev[student.id]?.justification ?? "",
                            },
                        }))
                    }
                >
                    <Timer className="size-4" />
                    Retard
                </Button>

                {status && (
                    <Button
                        size="sm"
                        variant="ghost"
                        disabled={processing}
                        className="gap-2 text-muted-foreground"
                        onClick={() => {
                            resetStatus();
                            handleRemoveAttendance(student.attendance_id)
                        }}

                    >
                        <RotateCcw className="size-4" />
                        Réinitialiser
                    </Button>
                )}
            </div>

            {/* Justification */}
            {(status === "absent" || status === "retard") && (
                <div className="space-y-3 rounded-lg border bg-muted/30 p-4">
                    <label className="text-sm font-semibold">
                        Justification {status === "absent" ? "de l'absence" : "du retard"}
                    </label>

                    <Textarea
                        value={justification}
                        onChange={(e) => updateJustification(e.target.value)}
                        placeholder={
                            status === "absent"
                                ? "Motif de l'absence..."
                                : "Motif du retard..."
                        }
                        rows={2}
                        className="resize-none bg-background"
                    />

                    <div className="flex justify-end">
                        <Button
                            size="sm"
                            // disabled={processing || !justification.trim()}
                            onClick={() =>
                                handleStoreAttendance(status, justification)
                            }
                            className="gap-2"
                        >
                            <Save className="size-4" />
                            {processing ? "Enregistrement..." : "Valider"}
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
