
import { useMemo, useState } from "react";
import {
    Search,
    Users,
    Download,
    Filter,
    UserCheck,
    AlertTriangle,
    Plus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ContainerScrollbar from "@/components/ui/container-scrollbar";
import Modal from "@/components/ui/modal";
import CreateStudent from "./components/create-student";
import { StatusType, type Student } from "./types/student";
import StudentItem  from "./components/student-item";
import { filters } from "./utils/filter";
import StudentProfileModal from "./components/student-profile-modal";
import { Wave } from "../waves/types/wave";
import StudentEdit from "./components/student-edit";



type StudentManageProps = {
    students: Student[];
    data: any;
    wave: Wave;
}

export const statusConfig = {
    actif: {
        label: "Actif",
        className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    },
    en_difficulte: {
        label: "En difficulté",
        className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    },
    abandonne: {
        label: "Abandonné",
        className: "bg-red-500/10 text-red-600 border-red-500/20",
    },
};

export default function StudentManage({ 
    students , 
    data, 
    wave,
}: StudentManageProps ) {    
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [selectedEditStudent, setSelectedEditStudent] = useState<Student|null>(null);
  
     console.log(filter);
     
  
    const filteredStudents = useMemo(() => {
        return students.filter((student: Student) => {

            const matchesSearch =
                student.firstname.includes(search.toLowerCase()) ||
                student.lastname.includes(search.toLowerCase()) ||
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
            value: students.filter((s: Student) => s.status === StatusType.ACTIF).length,
            icon: UserCheck,
            color: "text-emerald-600 bg-emerald-500/10",
        },
        {
            label: "En difficulté",
            value: students.filter((s: Student) => s.status === StatusType.EN_DIFFICULTE).length,
            icon: AlertTriangle,
            color: "text-amber-600 bg-amber-500/10",
        },
    ];


    const exportStudents = () => {
        const headers = ["Nom", "Prénom", "Email", "Téléphone", "Statut", "Moyenne", "Présence"];

        const rows = filteredStudents.map((s: Student) => [
            s.lastname,
            s.firstname,
            s.email,
            s.phone,
            s.status,
            s.average,
            s.attendance,
        ]);

        const csv = [headers, ...rows]
            .map((row) => row.map((value: any) => `"${value}"`).join(","))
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
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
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
                        size="lg"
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
                    filteredStudents.map((student: Student) => {

                        return (
                            <>
                                <StudentItem
                                    key={student.id} 
                                    setSelectedStudent={setSelectedStudent}
                                    setSelectedEditStudent={setSelectedEditStudent}
                                    student={student}
                                    waveId={wave.id}
                                />

                                {/* Profile modal */}
                                <StudentProfileModal
                                   key={selectedEditStudent?.id}
                                   selectedStudent={selectedStudent}
                                   setSelectedStudent={setSelectedStudent}
                                 />   

                            </>
                        );
                    })
                )}
            </div>

            {selectedEditStudent && (
                 <StudentEdit 
                     selectedEditStudent={selectedEditStudent}
                     setSelectedEditStudent={setSelectedEditStudent}
                />
            )}

        </ContainerScrollbar>
    );
}


//    key={selectedEditStudent.id}
//     action={`/students/${selectedEditStudent.id}`}
//     method="post"
//     transform={(data) => ({
//         ...data,
//         _method: "put",
//     })}
//     encType="multipart/form-data"
//     disableWhileProcessing
//     onSuccess={() => setSelectedEditStudent(null)}