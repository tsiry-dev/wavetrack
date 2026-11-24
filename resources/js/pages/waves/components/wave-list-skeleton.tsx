import { Skeleton } from '@/components/ui/skeleton';
import WaveItemSkeleton from './wave-item-skeleton';

export default function WaveListSkeleton() {
    return (
        <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 9 }).map((_, index) => (
                    <WaveItemSkeleton key={index} />
                ))}
            </div>
            <div className='flex justify-between mt-10 items-center'>
                <div><Skeleton className='h-6 w-60'/></div>
                <div className='flex gap-2 rounded-md'>
                    <Skeleton className='h-8 w-10'/>
                    <Skeleton className='h-8 w-10'/>
                    <Skeleton className='h-8 w-10'/>
                    <Skeleton className='h-8 w-10'/>
                </div>
            </div>
        </>
    );
}
