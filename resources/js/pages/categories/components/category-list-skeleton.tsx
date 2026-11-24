import CategoryItemSkeleton from "./category-item-skeleton";

export default function CategoryListSkeleton() {
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
                <CategoryItemSkeleton key={index} />
            ))}
        </div>
    );
}