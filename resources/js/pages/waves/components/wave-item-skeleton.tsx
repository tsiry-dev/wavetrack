import { Skeleton } from "@/components/ui/skeleton";


export default function WaveItemSkeleton() {
    return (
        <div className="space-y-4 rounded-xl border p-5">
            {/* Header */}
            <div className="flex items-center justify-between">
                <Skeleton className="h-5 w-60" />
                <Skeleton className="h-6 w-20 rounded-full" />
            </div>

            {/* Dates */}
            <div className="flex justify-between">
                 <div className="flex gap-2">
                    <Skeleton className="h-4 w-5" />
                    <Skeleton className="h-4 w-15" />
                 </div>
                <Skeleton className="h-4 w-5" />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end border-t pt-4">
                <div className="flex gap-2">
                    <Skeleton className="h-7 w-25" />
                    <Skeleton className="h-7 w-25 rounded-md" />
                </div>
            </div>
        </div>
    );
}
