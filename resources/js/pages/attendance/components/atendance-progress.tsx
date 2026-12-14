export default function AtendanceProgress({ rate }: any) {
    return  <div className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <p className="text-sm font-medium">
                        Taux de présence
                    </p>
                    <p className="mt-1 text-lg text-muted-foreground">
                        Présents et retards par rapport aux enregistrements
                    </p>
                </div>
                <span className="text-2xl font-bold tabular-nums">
                    {rate}%
                </span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${rate}%` }}
                />
            </div>
    </div>
}