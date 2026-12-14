import { Users } from "lucide-react";

interface AtendanceStatCardProps {
    label: string;
    value: number;
    icon: typeof Users;
    color: string;
    background: string;
}



export default function AtendanceStatCard({
    label,
    value,
    icon: Icon,
    color,
    background,
}: AtendanceStatCardProps) {
    return (
        <div className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-muted-foreground">
                    {label}
                </p>
                <div className={`rounded-lg p-2 ${background} ${color}`}>
                    <Icon className="size-4" />
                </div>
            </div>
            <p className="mt-3 text-2xl font-bold tabular-nums">
                {value}
            </p>
        </div>
    );
}
