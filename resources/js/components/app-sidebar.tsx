import { Link } from '@inertiajs/react';
import { BookOpen, BookOpenText, Cpu, FolderGit2, GraduationCap, LayoutGrid, List } from 'lucide-react';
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


const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Vagues',
        href: ListWaveController(),
        icon: GraduationCap,
    },
    {
        title: 'Categories',
        href: ListCategoryController(),
        icon: List,
    },
    {
        title: 'Présentations',
        href: ListPresentationController(),
        icon: BookOpenText,
    },
    {
        title: 'Technologies',
        href: ListTechnoController(),
        icon: Cpu,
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
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
