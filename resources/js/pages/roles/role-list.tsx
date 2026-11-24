import { Eye, Plus } from 'lucide-react';

import AppContainer from '@/components/app-container';
import { Button } from '@/components/ui/button';
import RoleItem, { Role } from './components/role-item';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import Modal from '@/components/ui/modal';
import RoleCreate from './components/role-create';
import { Permission } from '../permissions/types/permission';
import PermissionList from '../permissions/components/permission-list';

// Exemple de tableau de rôles (à remplacer par vos props Inertia / API si nécessaire)
const MOCK_ROLES: Role[] = [
    {
        id: 1,
        name: 'Super Administrateur',
        slug: 'admin',
        permissions: [
            'users.manage',
            'roles.manage',
            'settings.edit',
            'billing.view',
        ],
    },
    {
        id: 2,
        name: 'Administrateur',
        slug: 'admin',
        permissions: ['users.create', 'users.edit', 'categories.manage'],
    },
    {
        id: 3,
        name: 'Modérateur',
        slug: 'moderator',
        permissions: ['posts.edit', 'posts.delete', 'comments.moderate'],
    },
    {
        id: 4,
        name: 'Utilisateur',
        slug: 'user',
        permissions: ['profile.view', 'profile.edit'],
    },
];

interface Props {
    roles?: Role[];
    permissions: Permission[];
}

export default function RoleList({ roles = MOCK_ROLES , permissions}: Props) {
    console.log(permissions);
    
    const handleEdit = (role: Role) => {
        console.log('Modifier le rôle :', role);
    };

    const handleDelete = (role: Role) => {
        console.log('Supprimer le rôle :', role);
    };

    console.log(roles);
    

    return (
        <AppContainer>

            {/* Barre d'en-tête */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Rôles</h1>
                    <p className="text-sm text-muted-foreground">
                        Gérez les rôles utilisateurs et leurs permissions d'accès.
                    </p>
                </div>

                <div className="flex gap-2">
                    <Modal
                        triggerLabel="Permissions"
                        title="Liste des permissions"
                        description="Trouver tous les permissions."
                        size="4xl"
                        icon={<Eye />}
                    >
                        <div className="space-y-4">
                            <PermissionList permissions={permissions}/>
                        </div>
                    </Modal>
                    <Modal
                        triggerLabel="Nouveaux role"
                        title="Ajouter un nouveau role"
                        description="Créer un nouveau role."
                        size="lg"
                        icon={<Plus />}
                    >
                         <RoleCreate />
                    </Modal>
                </div>
            </div>

            {/* Grille de rôles */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {roles.map((role) => (
                    <RoleItem
                        key={role.id}
                        role={role}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                ))}
            </div>
        </AppContainer>
    );
}

RoleList.layout = {
    breadcrumbs: [
        {
            title: 'Roles',
            href: '',
        },
    ],
};
