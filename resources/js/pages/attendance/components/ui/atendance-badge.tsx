import type { AtendanceStatus } from "../../types/types";

export default function AtendanceStatusBadge({ status }: { status: AtendanceStatus }) {
    const styles = {
        present: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
        absent: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
        late: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
    };

    const labels = {
        present: "Présent",
        absent: "Absent",
        late: "Retard",
    };

    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
        >
            {labels[status]}
        </span>
    );
}