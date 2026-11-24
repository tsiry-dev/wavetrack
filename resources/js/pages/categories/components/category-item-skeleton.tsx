import { Skeleton } from '@/components/ui/skeleton';

export default function CategoryItemSkeleton() {
    return (
        <div className="space-y-4 rounded-xl border p-5">
            <div className="flex items-center gap-3">
                <Skeleton className="size-10 rounded-lg" />
                <Skeleton className="h-5 w-32" />
            </div>

            <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
            </div>

            <div className="flex items-center justify-between border-t pt-4">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-8 rounded-md" />
            </div>
        </div>
    );
}