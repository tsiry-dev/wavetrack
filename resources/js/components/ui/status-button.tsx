/* STATUS BUTTON */
export default function StatusButton({
    active,
    color,
    onClick,
    children,
}: {
    active: boolean;
    color: "green" | "red" | "orange";
    onClick: () => void;
    children: React.ReactNode;
}) {
    const styles = {
        green: active
            ? "border-green-600 bg-green-600 text-white shadow-sm"
            : "border-green-200 bg-green-50/50 text-green-700 hover:bg-green-100 dark:border-green-900 dark:bg-green-950/20 dark:text-green-400",
        red: active
            ? "border-red-600 bg-red-600 text-white shadow-sm"
            : "border-red-200 bg-red-50/50 text-red-700 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/20 dark:text-red-400",
        orange: active
            ? "border-orange-500 bg-orange-500 text-white shadow-sm"
            : "border-orange-200 bg-orange-50/50 text-orange-700 hover:bg-orange-100 dark:border-orange-900 dark:bg-orange-950/20 dark:text-orange-400",
    };

    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${styles[color]}`}
        >
            {children}
        </button>
    );
}