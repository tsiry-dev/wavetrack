
import { useMemo, useState } from "react";
import {
    Search,
    Users,
    UserPlus,
    Mail,
    Phone,
    Eye,
    Pencil,
    Trash2,
    Download,
    Filter,
    MoreHorizontal,
    GraduationCap,
    UserCheck,
    AlertTriangle,
    TrendingUp,
    X,
    Plus,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ContainerScrollbar from "@/components/ui/container-scrollbar";
import Modal from "@/components/ui/modal";
import CreateStudent from "./create-student";

type StudentStatus = "actif" | "difficulte" | "abandonne";

type Student = {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    avatar: string;
    status: StudentStatus;
    average: number;
    attendance: number;
    projects: number;
};

const initialStudents: Student[] = [
    {
        id: 1,
        firstname: "Jean",
        lastname: "Rakoto",
        email: "jean@example.com",
        phone: "+261 34 12 345 67",
        avatar: "JR",
        status: "actif",
        average: 18.5,
        attendance: 98,
        projects: 5,
    },
    {
        id: 2,
        firstname: "Marie",
        lastname: "Rasoanaivo",
        email: "marie@example.com",
        phone: "+261 32 22 456 78",
        avatar: "MR",
        status: "actif",
        average: 17.8,
        attendance: 95,
        projects: 4,
    },
    {
        id: 3,
        firstname: "Andry",
        lastname: "Randria",
        email: "andry@example.com",
        phone: "+261 33 11 222 33",
        avatar: "AR",
        status: "actif",
        average: 17.2,
        attendance: 92,
        projects: 4,
    },
    {
        id: 4,
        firstname: "Sarah",
        lastname: "Rakoto",
        email: "sarah@example.com",
        phone: "+261 34 55 666 77",
        avatar: "SR",
        status: "difficulte",
        average: 9.5,
        attendance: 65,
        projects: 2,
    },
    {
        id: 5,
        firstname: "Paul",
        lastname: "Rabe",
        email: "paul@example.com",
        phone: "+261 32 44 555 66",
        avatar: "PR",
        status: "actif",
        average: 16.5,
        attendance: 96,
        projects: 5,
    },
    {
        id: 6,
        firstname: "Nina",
        lastname: "Andria",
        email: "nina@example.com",
        phone: "+261 33 77 888 99",
        avatar: "NA",
        status: "difficulte",
        average: 10.5,
        attendance: 72,
        projects: 1,
    },
    {
        id: 7,
        firstname: "Hery",
        lastname: "Rabe",
        email: "hery@example.com",
        phone: "+261 34 11 222 33",
        avatar: "HR",
        status: "abandonne",
        average: 0,
        attendance: 30,
        projects: 0,
    },
];

const statusConfig = {
    actif: {
        label: "Actif",
        className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    },
    difficulte: {
        label: "En difficulté",
        className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    },
    abandonne: {
        label: "Abandonné",
        className: "bg-red-500/10 text-red-600 border-red-500/20",
    },
};

const filters = [
    { label: "Tous", value: "all" },
    { label: "Actifs", value: "actif" },
    { label: "En difficulté", value: "difficulte" },
    { label: "Abandonnés", value: "abandonne" },
];

export default function StudentManage({ students: studentData, data, wave }:any ) {

    console.log("StudentData", studentData);
    console.log("DATA", data);
    console.log("VAGUE", wave);
    

    const [students, setStudents] = useState(initialStudents);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [showAddStudent, setShowAddStudent] = useState(false);

    const filteredStudents = useMemo(() => {
        return students.filter((student) => {
            const fullName = `${student.firstname} ${student.lastname}`.toLowerCase();

            const matchesSearch =
                fullName.includes(search.toLowerCase()) ||
                student.email.toLowerCase().includes(search.toLowerCase());

            const matchesFilter =
                filter === "all" || student.status === filter;

            return matchesSearch && matchesFilter;
        });
    }, [students, search, filter]);

    const stats = [
        {
            label: "Total élèves",
            value: students.length,
            icon: Users,
            color: "text-primary bg-primary/10",
        },
        {
            label: "Actifs",
            value: students.filter((s) => s.status === "actif").length,
            icon: UserCheck,
            color: "text-emerald-600 bg-emerald-500/10",
        },
        {
            label: "En difficulté",
            value: students.filter((s) => s.status === "difficulte").length,
            icon: AlertTriangle,
            color: "text-amber-600 bg-amber-500/10",
        },
        {
            label: "Moyenne",
            value: `${(
                students.filter((s) => s.status !== "abandonne").reduce((a, s) => a + s.average, 0) /
                (students.filter((s) => s.status !== "abandonne").length || 1)
            ).toFixed(1)}/20`,
            icon: TrendingUp,
            color: "text-blue-600 bg-blue-500/10",
        },
    ];

    const handleDelete = (id: number) => {
        setStudents((previous) => previous.filter((s) => s.id !== id));
    };

    const exportStudents = () => {
        const headers = ["Nom", "Prénom", "Email", "Téléphone", "Statut", "Moyenne", "Présence"];

        const rows = filteredStudents.map((s) => [
            s.lastname,
            s.firstname,
            s.email,
            s.phone,
            s.status,
            s.average,
            s.attendance,
        ]);

        const csv = [headers, ...rows]
            .map((row) => row.map((value) => `"${value}"`).join(","))
            .join("\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "eleves-vague.csv";
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <ContainerScrollbar height="75vh">

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.label}
                            className="rounded-xl border bg-card p-3"
                        >
                            <div className={`mb-3 flex size-9 items-center justify-center rounded-lg ${stat.color}`}>
                                <Icon className="size-4" />
                            </div>

                            <p className="text-2xl font-bold">{stat.value}</p>
                            <p className="text-xs text-muted-foreground">
                                {stat.label}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Toolbar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h3 className="font-semibold">Liste des élèves</h3>
                    <p className="text-xs text-muted-foreground">
                        Gérez les participants de cette vague.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={exportStudents}
                    >
                        <Download className="mr-2 size-4" />
                        Exporter
                    </Button>

                     {/* create student  */}
                    <Modal
                        triggerLabel="nouveaux"
                        title=""
                        description=""
                        size="xl"
                        icon={<Plus />}
                    >
                        <div className="space-y-4">
                            <CreateStudent wave={wave}/>
                        </div>
                    </Modal>
                </div>
            </div>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Rechercher un élève par nom ou email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-2">
                <Filter className="size-4 text-muted-foreground" />

                {filters.map((item) => (
                    <Button
                        key={item.value}
                        size="sm"
                        variant={filter === item.value ? "default" : "outline"}
                        onClick={() => setFilter(item.value)}
                    >
                        {item.label}
                    </Button>
                ))}
            </div>

            {/* Students */}
            <div className="space-y-3">
                {filteredStudents.length === 0 ? (
                    <div className="rounded-xl border border-dashed py-12 text-center">
                        <Users className="mx-auto mb-3 size-8 text-muted-foreground" />
                        <p className="font-medium">Aucun élève trouvé</p>
                        <p className="text-sm text-muted-foreground">
                            Modifiez votre recherche ou vos filtres.
                        </p>
                    </div>
                ) : (
                    filteredStudents.map((student) => {
                        const status = statusConfig[student.status];

                        return (
                            <div
                                key={student.id}
                                className="group rounded-xl border bg-card p-4 transition-colors hover:border-primary/30 hover:bg-accent/20"
                            >
                                <div className="flex flex-wrap items-center gap-3">
                                    {/* Avatar */}
                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                                        {student.avatar}
                                    </div>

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
                                                Voir le profil
                                            </DropdownMenuItem>

                                            <DropdownMenuItem>
                                                <Pencil className="mr-2 size-4" />
                                                Modifier
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                className="text-destructive focus:text-destructive"
                                                onSelect={() => handleDelete(student.id)}
                                            >
                                                <Trash2 className="mr-2 size-4" />
                                                Supprimer
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>

                                {/* Mobile performance */}
                                <div className="mt-4 grid grid-cols-3 gap-3 border-t pt-3 md:hidden">
                                    <div>
                                        <p className="text-sm font-bold">
                                            {student.average}/20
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
                    })
                )}
            </div>

            {/* Profile modal */}
            <Dialog
                open={!!selectedStudent}
                onOpenChange={(open) => !open && setSelectedStudent(null)}
            >
                <DialogContent size="lg">
                    {selectedStudent && (
                        <>
                            <DialogHeader>
                                <DialogTitle>Profil de l'élève</DialogTitle>
                                <DialogDescription>
                                    Informations et performances individuelles.
                                </DialogDescription>
                            </DialogHeader>

                            <div className="flex items-center gap-4 rounded-xl border p-4">
                                <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                                    {selectedStudent.avatar}
                                </div>

                                <div>
                                    <h3 className="font-semibold">
                                        {selectedStudent.firstname} {selectedStudent.lastname}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {selectedStudent.email}
                                    </p>
                                    <Badge
                                        variant="outline"
                                        className={`mt-2 ${statusConfig[selectedStudent.status].className}`}
                                    >
                                        {statusConfig[selectedStudent.status].label}
                                    </Badge>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="rounded-xl bg-muted/50 p-4">
                                    <p className="text-xs text-muted-foreground">Moyenne</p>
                                    <p className="mt-1 text-2xl font-bold">
                                        {selectedStudent.average}/20
                                    </p>
                                </div>
                                <div className="rounded-xl bg-muted/50 p-4">
                                    <p className="text-xs text-muted-foreground">Assiduité</p>
                                    <p className="mt-1 text-2xl font-bold">
                                        {selectedStudent.attendance}%
                                    </p>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <DialogClose asChild>
                                    <Button variant="outline">
                                        Fermer
                                    </Button>
                                </DialogClose>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </ContainerScrollbar>
    );
}
