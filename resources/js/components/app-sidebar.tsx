import { Link } from '@inertiajs/react';
import { BookOpen, BookOpenText, Cpu, FolderGit2, GraduationCap, LayoutGrid, List, ShieldHalf, Speech } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';
import ListWaveController from '@/actions/App/Http/Controllers/Waves/ListWaveController';
import ListCategoryController from '@/actions/App/Http/Controllers/Category/ListCategoryController';
import ListPresentationController from '@/actions/App/Http/Controllers/Presentations/ListPresentationController';
import ListTechnoController from '@/actions/App/Http/Controllers/Technos/ListTechnoController';
import ListRoleController from '@/actions/App/Http/Controllers/RolePermissions/ListRoleController';
import { useRoute } from 'ziggy-js';
import { usePermissions } from '@/hooks/use-permission';
import ListFormateurController from '@/actions/App/Http/Controllers/Formateurs/ListFormateurController';


const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Categories',
        href: ListCategoryController(),
        icon: List,
        roles: ['admin'],
    },
    {
        title: 'Formateurs',
        href: ListFormateurController(),
        icon: Speech,
        roles: ['admin'],
    },
    {
        title: 'Vagues',
        href: ListWaveController(),
        icon: GraduationCap,
        // roles: ['admin'] 
    },
    {
        title: 'Présentations',
        href: ListPresentationController(),
        icon: BookOpenText,
        // roles: [...] selon le middleware de la route des présentations
    },
    {
        title: 'Technologies',
        href: ListTechnoController(),
        icon: Cpu,
        // roles: [...] selon le middleware de la route des technologies
    },
    {
        title: 'Roles',
        href: ListRoleController(),
        icon: ShieldHalf,
        roles: ['admin'],
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpenText,
    },
];

export function AppSidebar() {

    const route = useRoute();
    const { can, hasAnyRole } = usePermissions();

    const isVisible = (item: NavItem) => {
        if (item.permission && !can(item.permission)) return false;
        if (item.roles && !hasAnyRole(...item.roles)) return false;
        return true;
    };

    const visibleItems = mainNavItems.filter(isVisible);

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            

            <SidebarContent>
                <NavMain items={visibleItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
