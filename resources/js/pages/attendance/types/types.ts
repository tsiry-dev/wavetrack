export type AtendanceStatus = "present" | "absent" | "retard";


export type AttendanceStudent = {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    phone: string | null;
    image: string | null;
    student_status: string | null;
    attendance_status: AtendanceStatus | null;
    attendance_date: string | null;
    justification: string | null;
    wave_id: number | null;
    attendance_id: number;
    total_absent: number;
    total_present: number;
    total_retard: number;
    total_attendance: number;
};

export type AttendanceRecord = {
    status: AtendanceStatus | null;
    justification: string;
};

export type AttendanceStats = {
    total: number;
    present: number;
    absent: number;
    late: number;
    pending: number;
    progress: number;
};
