import { Badge } from "@/components/ui/badge"
import type { Student } from "../types/student"
import { Eye, Mail, MoreHorizontal, Pencil, Phone, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"
import { Button } from "@/components/ui/button"
import { DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Dispatch, SetStateAction, useState } from "react"
import { statusConfig } from "../student-manage"
import { router } from "@inertiajs/react"
import ConfirmDialog from "@/components/ui/confirm-dialod"
import { useConfirm } from "@/hooks/use-confirm"

interface StudentItemProps {
    student: Student;
    waveId: number;
    setSelectedStudent: Dispatch<SetStateAction<Student | null>>;
    setSelectedEditStudent: Dispatch<SetStateAction<Student | null>>;
}

export default function StudentItem({ student, waveId, setSelectedStudent, setSelectedEditStudent }: StudentItemProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const status = statusConfig[student.status];
    const { confirm, ConfirmDialog } = useConfirm();

    const handleDelete = async() => {
        const confirmed = await confirm({
            title: "Supprimer cet étudiant ?",
            description:
            "Cet étudiant sera supprimé de cette vague. Cette action est irréversible.",
            confirmText: "Supprimer",
            cancelText: "Annuler",
        });

        if (!confirmed) return;

        router.delete(`/students/${student.id}`, {
            data: {
                userId: student.id,
                waveId: waveId,
            },
            preserveScroll: true,
            onStart: () => setIsDeleting(true),
            onFinish: () => setIsDeleting(false),
        });
    };

    return (    
        <div
            key={student.id}
            className="group rounded-xl border bg-card p-4 transition-colors hover:border-primary/30 hover:bg-accent/20"
        >
            <div className="flex flex-wrap items-center gap-3">
                {/* Avatar */}
                {student.image ? (
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img src={`/storage/${student.image}`} alt={student.firstname} />
                    </div>
                ) : (
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {student.firstname[0].toUpperCase()}
                    </div>
                )}

                {/* Identity */}
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-semibold">
                            {student.firstname} {student.lastname}
                        </p>

                        <Badge
                            variant="outline"
                            className={status.className}
                        >
                            {status.label}
                        </Badge>
                    </div>

                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <Mail className="size-3" />
                            {student.email}
                        </span>

                        <span className="flex items-center gap-1">
                            <Phone className="size-3" />
                            {student.phone}
                        </span>
                    </div>
                </div>

                {/* Performance */}
                <div className="hidden items-center gap-5 md:flex">
                    <div className="text-center">
                        <p className="text-sm font-bold">
                            {student.average}/20
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Moyenne
                        </p>
                    </div>

                    <div className="text-center">
                        <p className={`text-sm font-bold ${
                            student.attendance < 75
                                ? "text-red-500"
                                : "text-emerald-600"
                        }`}>
                            {student.attendance}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Présence
                        </p>
                    </div>

                    <div className="text-center">
                        <p className="text-sm font-bold">
                            {student.projects}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Projets
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-8"
                        >
                            <MoreHorizontal className="size-4" />
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                        <DropdownMenuItem
                            onSelect={() => setSelectedStudent(student)}
                        >
                            <Eye className="mr-2 size-4" />
                            Voir
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onSelect={() => setSelectedEditStudent(student)}
                        >
                            <Pencil className="mr-2 size-4" />
                            Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={handleDelete}
                        >
                            <Trash2 className="mr-2 size-4" />
                            Supprimer
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                {ConfirmDialog}
            </div>

            {/* Mobile performance */}
            <div className="mt-4 grid grid-cols-3 gap-3 border-t pt-3 md:hidden">
                <div>
                    <p className="text-sm font-bold">
                        {student?.average}/20
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Moyenne
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold">
                        {student.attendance}%
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Présence
                    </p>
                </div>
                <div>
                    <p className="text-sm font-bold">
                        {student.projects}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Projets
                    </p>
                </div>
            </div>
        </div>
    );
}
