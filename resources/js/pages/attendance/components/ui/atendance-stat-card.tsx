export default function AtendanceStatCard({
    label,
    value,
    icon,
    color,
}: {
    label: string;
    value: number;
    icon: React.ReactNode;
    color: "blue" | "green" | "red" | "orange";
}) {
    const styles = {
        blue: "bg-blue-100 text-blue-600 dark:bg-blue-950",
        green: "bg-green-100 text-green-600 dark:bg-green-950",
        red: "bg-red-100 text-red-600 dark:bg-red-950",
        orange: "bg-orange-100 text-orange-600 dark:bg-orange-950",
    };

    return (
        <div className="flex items-center gap-4 rounded-xl border bg-card p-5">
            <div className={`rounded-xl p-3 ${styles[color]}`}>
                {icon}
            </div>

            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </div>
    );
}