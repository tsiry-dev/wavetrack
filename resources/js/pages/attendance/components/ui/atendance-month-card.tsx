export default function AtendanceMonthCount({
    value,
    label,
    color,
}: {
    value: number;
    label: string;
    color: "green" | "red" | "orange";
}) {
    const styles = {
        green: "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400",
        red: "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400",
        orange: "bg-orange-50 text-orange-700 dark:bg-orange-950/30 dark:text-orange-400",
    };

    return (
        <div className={`min-w-16 rounded-lg px-3 py-2 text-center ${styles[color]}`}>
            <p className="text-lg font-bold">{value}</p>
            <p className="text-[10px] font-medium">{label}</p>
        </div>
    );
}
