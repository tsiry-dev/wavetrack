import { ClipboardCheck, Clock, UserCheck, UserX } from "lucide-react";
import AtendanceStatCard from "./ui/atendance-stat-card";



export default function AtendanceStat({ view, summary }: any) {


   return  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <AtendanceStatCard
            label="Présents"
            value={summary.present}
            icon={UserCheck}
            color="text-emerald-600"
            background="bg-emerald-50"
        />
        <AtendanceStatCard
            label="Absents"
            value={summary.absent}
            icon={UserX}
            color="text-red-600"
            background="bg-red-50"
        />
        <AtendanceStatCard
            label="Retards"
            value={summary.late}
            icon={Clock}
            color="text-amber-600"
            background="bg-amber-50"
        />
        <AtendanceStatCard
            label="Justifiés"
            value={summary.excused}
            icon={ClipboardCheck}
            color="text-blue-600"
            background="bg-blue-50"
        />
     </div>
}