import {
    Crown,
    KeyRound,
    Pencil,
    ShieldCheck,
    Trash2,
    User,
    UserPen,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import CardPrimary from '@/components/ui/card-primary';

export interface Role {
    id: number;
    name: string;
    slug: string;
    permissions: string[];
}

interface Props {
    role: Role;
    onEdit?: (role: Role) => void;
    onDelete?: (role: Role) => void;
}

export default function RoleItem({ role, onEdit, onDelete }: Props) {
    // Choix dynamique de l'icône Lucide selon le slug du rôle
    const renderRoleIcon = (slug: string) => {
        switch (slug) {
            case 'super-admin':
                return <Crown className="size-5" />;
            case 'admin':
                return <ShieldCheck className="size-5" />;
            case 'moderator':
                return <UserPen className="size-5" />;
            default:
                return <User className="size-5" />;
        }
    };

    return (
        <CardPrimary>
            {/* En-tête */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        {renderRoleIcon(role.slug)}
                    </div>

                    <div>
                        <h3 className="leading-tight font-semibold hover:cursor-pointer hover:text-blue-800">
                            {role.name}
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">
                            {role.slug}
                        </p>
                    </div>
                </div>

                <Badge variant="secondary" className="shrink-0">
                    #{role.id}
                </Badge>
            </div>

            {/* Liste des permissions */}
            <div className="space-y-2 text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                    <KeyRound className="size-4" />
                    Permissions ({role.permissions.length})
                </span>

                <div className="flex flex-wrap gap-1.5">
                    {role.permissions.length > 0 ? (
                        role.permissions.map((permission, index) => (
                            <Badge
                                key={index}
                                variant="outline"
                                className="text-xs font-normal"
                            >
                                {permission}
                            </Badge>
                        ))
                    ) : (
                        <span className="text-xs italic text-muted-foreground">
                            Aucune permission attribuée
                        </span>
                    )}
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 border-t pt-3">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit?.(role)}
                >
                    <Pencil className="size-4" />
                    Modifier
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onDelete?.(role)}
                >
                    <Trash2 className="size-4 text-destructive" />
                    Supprimer
                </Button>
            </div>
        </CardPrimary>
    );
}
