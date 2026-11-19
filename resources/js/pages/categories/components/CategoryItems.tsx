
import { Folder, Pencil, Tag, Trash2 } from 'lucide-react';

import CardPrimary from '@/components/ui/card-primary';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Category {
    id: number;
    name: string;
    slug: string;
}

interface Props {
    category: Category;
}

export default function CategoryItem({ category }: Props) {
    return (
        <CardPrimary>
            {/* En-tête */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Folder className="size-5" />
                    </div>

                    <div>
                        <h3 className="font-semibold leading-tight hover:cursor-pointer hover:text-blue-800">
                            {category.name}
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">
                            {category.slug}
                        </p>
                    </div>
                </div>

                <Badge variant="secondary" className="shrink-0">
                    #{category.id}
                </Badge>
            </div>

            {/* Informations */}
            <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                    <Tag className="size-4" />
                    Identifiant
                </span>

                <span className="font-medium">
                    {category.slug}
                </span>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 border-t pt-3">
                <Button variant="outline" size="sm">
                    <Pencil className="size-4" />
                    Modifier
                </Button>

                <Button variant="outline" size="sm">
                    <Trash2 className="size-4 text-destructive" />
                    Supprimer
                </Button>
            </div>
        </CardPrimary>
    );
}
