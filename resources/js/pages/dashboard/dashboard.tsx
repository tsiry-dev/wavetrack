
import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    CalendarDays,
    CheckCircle2,
    GraduationCap,
    Users,
    Waves,
} from 'lucide-react';

import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

// Données de démonstration
const statistics = [
    {
        title: 'Total des vagues',
        value: '24',
        evolution: '+12.5%',
        description: 'Par rapport au mois dernier',
        icon: Waves,
        trend: 'up',
    },
    {
        title: 'Étudiants inscrits',
        value: '186',
        evolution: '+8.2%',
        description: 'Par rapport au mois dernier',
        icon: Users,
        trend: 'up',
    },
    {
        title: 'Taux de présence',
        value: '92.5%',
        evolution: '+2.4%',
        description: 'Par rapport au mois dernier',
        icon: CalendarDays,
        trend: 'up',
    },
    {
        title: 'Vagues actives',
        value: '08',
        evolution: '-2.1%',
        description: 'Par rapport au mois dernier',
        icon: GraduationCap,
        trend: 'down',
    },
];

const registrationData = [
    { month: 'Jan', students: 18 },
    { month: 'Fév', students: 25 },
    { month: 'Mar', students: 32 },
    { month: 'Avr', students: 21 },
    { month: 'Mai', students: 38 },
    { month: 'Juin', students: 45 },
    { month: 'Juil', students: 35 },
    { month: 'Août', students: 52 },
    { month: 'Sep', students: 43 },
    { month: 'Oct', students: 58 },
    { month: 'Nov', students: 48 },
    { month: 'Déc', students: 65 },
];

const attendanceData = [
    { month: 'Jan', presence: 88, absence: 12 },
    { month: 'Fév', presence: 92, absence: 8 },
    { month: 'Mar', presence: 85, absence: 15 },
    { month: 'Avr', presence: 95, absence: 5 },
    { month: 'Mai', presence: 90, absence: 10 },
    { month: 'Juin', presence: 94, absence: 6 },
];

const waveDistribution = [
    { name: 'Terminées', value: 10, color: '#16a34a' },
    { name: 'En cours', value: 8, color: '#3b82f6' },
    { name: 'Planifiées', value: 6, color: '#f59e0b' },
];

const recentWaves = [
    {
        name: 'Développement Web',
        trainer: 'Jean Rakoto',
        students: 24,
        status: 'En cours',
        color: 'bg-blue-500/10 text-blue-600',
    },
    {
        name: 'Laravel & Vue.js',
        trainer: 'Marie Andria',
        students: 18,
        status: 'En cours',
        color: 'bg-blue-500/10 text-blue-600',
    },
    {
        name: 'HTML & CSS',
        trainer: 'Paul Rabe',
        students: 32,
        status: 'Terminée',
        color: 'bg-green-500/10 text-green-600',
    },
    {
        name: 'React & TypeScript',
        trainer: 'Jean Rakoto',
        students: 20,
        status: 'Planifiée',
        color: 'bg-amber-500/10 text-amber-600',
    },
];

const tooltipStyle = {
    borderRadius: '10px',
    border: '1px solid var(--border)',
    backgroundColor: 'var(--background)',
    fontSize: '12px',
};

function SectionTitle({
    title,
    description,
}: {
    title: string;
    description: string;
}) {
    return (
        <div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
                {description}
            </p>
        </div>
    );
}

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">

                {/* En-tête */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Dashboard
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Vue globale des activités de WaveTrack.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm">
                        <CalendarDays className="size-4 text-muted-foreground" />
                        Année 2026
                    </div>
                </div>

                {/* Statistiques principales */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statistics.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.title}
                                className="rounded-xl border bg-card p-5 shadow-sm"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        {stat.title}
                                    </p>
                                    <div className="rounded-lg bg-muted p-2">
                                        <Icon className="size-5 text-muted-foreground" />
                                    </div>
                                </div>

                                <div className="mt-4 flex items-end justify-between">
                                    <h2 className="text-3xl font-bold tracking-tight">
                                        {stat.value}
                                    </h2>

                                    <span
                                        className={`flex items-center gap-1 text-xs font-medium ${
                                            stat.trend === 'up'
                                                ? 'text-green-600'
                                                : 'text-red-500'
                                        }`}
                                    >
                                        {stat.trend === 'up' ? (
                                            <ArrowUpRight className="size-4" />
                                        ) : (
                                            <ArrowDownRight className="size-4" />
                                        )}
                                        {stat.evolution}
                                    </span>
                                </div>

                                <p className="mt-2 text-xs text-muted-foreground">
                                    {stat.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Graphiques principaux */}
                <div className="grid gap-4 xl:grid-cols-3">

                    {/* Inscriptions */}
                    <div className="rounded-xl border bg-card p-5 shadow-sm xl:col-span-2">
                        <SectionTitle
                            title="Évolution des inscriptions"
                            description="Nombre de nouveaux étudiants inscrits par mois."
                        />

                        <div className="mt-6 h-[280px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={registrationData}>
                                    <defs>
                                        <linearGradient
                                            id="registrationGradient"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="0%"
                                                stopColor="#3b82f6"
                                                stopOpacity={0.25}
                                            />
                                            <stop
                                                offset="95%"
                                                stopColor="#3b82f6"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                        stroke="var(--border)"
                                    />

                                    <XAxis
                                        dataKey="month"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12 }}
                                    />

                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12 }}
                                    />

                                    <Tooltip contentStyle={tooltipStyle} />

                                    <Area
                                        type="monotone"
                                        dataKey="students"
                                        name="Étudiants"
                                        stroke="#3b82f6"
                                        strokeWidth={2}
                                        fill="url(#registrationGradient)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Répartition des vagues */}
                    <div className="rounded-xl border bg-card p-5 shadow-sm">
                        <SectionTitle
                            title="Répartition des vagues"
                            description="État actuel des formations."
                        />

                        <div className="relative mt-4 h-[220px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={waveDistribution}
                                        dataKey="value"
                                        nameKey="name"
                                        innerRadius={65}
                                        outerRadius={90}
                                        paddingAngle={4}
                                        stroke="none"
                                    >
                                        {waveDistribution.map((item) => (
                                            <Cell
                                                key={item.name}
                                                fill={item.color}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={tooltipStyle} />
                                </PieChart>
                            </ResponsiveContainer>

                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-bold">24</span>
                                <span className="text-xs text-muted-foreground">
                                    Total vagues
                                </span>
                            </div>
                        </div>

                        <div className="mt-2 space-y-3">
                            {waveDistribution.map((item) => (
                                <div
                                    key={item.name}
                                    className="flex items-center justify-between text-sm"
                                >
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="size-2.5 rounded-full"
                                            style={{
                                                backgroundColor: item.color,
                                            }}
                                        />
                                        <span className="text-muted-foreground">
                                            {item.name}
                                        </span>
                                    </div>
                                    <span className="font-semibold">
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Présence et dernières vagues */}
                <div className="grid gap-4 xl:grid-cols-2">

                    {/* Présence */}
                    <div className="rounded-xl border bg-card p-5 shadow-sm">
                        <SectionTitle
                            title="Suivi des présences"
                            description="Évolution du taux de présence des étudiants."
                        />

                        <div className="mt-6 flex items-center gap-4">
                            <div>
                                <h2 className="text-3xl font-bold">
                                    92.5%
                                </h2>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Taux moyen global
                                </p>
                            </div>
                            <div className="ml-auto flex items-center gap-1 text-sm font-medium text-green-600">
                                <Activity className="size-4" />
                                +2.4%
                            </div>
                        </div>

                        <div className="mt-5 h-[210px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={attendanceData}>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                        stroke="var(--border)"
                                    />
                                    <XAxis
                                        dataKey="month"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12 }}
                                    />
                                    <YAxis
                                        domain={[0, 100]}
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12 }}
                                    />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Bar
                                        dataKey="presence"
                                        name="Présence (%)"
                                        fill="#16a34a"
                                        radius={[5, 5, 0, 0]}
                                        barSize={25}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Dernières vagues */}
                    <div className="rounded-xl border bg-card p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <SectionTitle
                                title="Dernières vagues"
                                description="Aperçu des formations récentes."
                            />

                            <Waves className="size-5 text-muted-foreground" />
                        </div>

                        <div className="mt-5 space-y-4">
                            {recentWaves.map((wave) => (
                                <div
                                    key={wave.name}
                                    className="flex items-center justify-between gap-3 border-b pb-4 last:border-0 last:pb-0"
                                >
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold">
                                            {wave.name}
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Formateur : {wave.trainer}
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            {wave.students} étudiants
                                        </p>
                                    </div>

                                    <span
                                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${wave.color}`}
                                    >
                                        {wave.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Résumé */}
                <div className="rounded-xl border bg-card p-5 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-green-500/10 p-2">
                            <CheckCircle2 className="size-5 text-green-600" />
                        </div>
                        <div>
                            <h3 className="font-semibold">
                                Activité de WaveTrack
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Les statistiques sont actuellement des données
                                de démonstration.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
