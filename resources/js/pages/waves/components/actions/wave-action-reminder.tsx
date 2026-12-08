
import { useMemo, useState } from "react";
import {
    Bell, BellRing, Plus, Search, CalendarDays,
    Clock, Users, User, BookOpen, FileText,
    ClipboardCheck, Pencil, Trash2, Check,
    X, MoreHorizontal, AlarmClock, Repeat,
    ChevronDown, Filter, CalendarClock,
    CircleAlert, CheckCircle2, CircleDashed,
    Send, History, Eye, RotateCcw,
} from "lucide-react";
import ContainerScrollbar from "@/components/ui/container-scrollbar";

// import { ContainerScrollbar } from "@/components/ui/container-scrollbar";

type ReminderStatus = "pending" | "completed" | "overdue" | "cancelled";
type ReminderPriority = "low" | "medium" | "high" | "urgent";
type ReminderTarget = "all" | "student" | "trainer" | "selected";
type ReminderCategory =
    | "general"
    | "exam"
    | "project"
    | "presence"
    | "assignment"
    | "meeting";

type Reminder = {
    id: number;
    title: string;
    description: string;
    category: ReminderCategory;
    priority: ReminderPriority;
    status: ReminderStatus;
    target: ReminderTarget;
    recipients: string[];
    date: string;
    time: string;
    repeat: string;
    notifyBefore: number;
    notification: boolean;
    createdAt: string;
};

const initialReminders: Reminder[] = [
    {
        id: 1,
        title: "Examen JavaScript",
        description: "Préparer les étudiants pour l'examen final JavaScript.",
        category: "exam",
        priority: "urgent",
        status: "pending",
        target: "all",
        recipients: [],
        date: "2026-12-05",
        time: "09:00",
        repeat: "none",
        notifyBefore: 30,
        notification: true,
        createdAt: "2026-12-03",
    },
    {
        id: 2,
        title: "Rendu du projet Laravel",
        description: "Vérifier les dépôts GitHub et la qualité du code.",
        category: "project",
        priority: "high",
        status: "pending",
        target: "selected",
        recipients: ["Jean", "Marie", "Paul"],
        date: "2026-12-06",
        time: "16:00",
        repeat: "none",
        notifyBefore: 60,
        notification: true,
        createdAt: "2026-12-03",
    },
    {
        id: 3,
        title: "Vérification des présences",
        description: "Contrôler les feuilles de présence de la semaine.",
        category: "presence",
        priority: "medium",
        status: "completed",
        target: "trainer",
        recipients: [],
        date: "2026-12-03",
        time: "14:00",
        repeat: "weekly",
        notifyBefore: 15,
        notification: true,
        createdAt: "2026-12-01",
    },
];

const categoryLabels: Record<ReminderCategory, string> = {
    general: "Général",
    exam: "Examen",
    project: "Projet",
    presence: "Présence",
    assignment: "Devoir",
    meeting: "Réunion",
};

const priorityStyles: Record<ReminderPriority, string> = {
    low: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
    medium: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    high: "bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
    urgent: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
};

const emptyReminder: Omit<Reminder, "id" | "createdAt"> = {
    title: "",
    description: "",
    category: "general",
    priority: "medium",
    status: "pending",
    target: "all",
    recipients: [],
    date: "",
    time: "09:00",
    repeat: "none",
    notifyBefore: 30,
    notification: true,
};

export default function WaveActionReminder() {
    const [reminders, setReminders] = useState(initialReminders);
    const [activeFilter, setActiveFilter] = useState("all");
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState<Reminder | null>(null);
    const [selected, setSelected] = useState<Reminder | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [menuId, setMenuId] = useState<number | null>(null);
    const [form, setForm] = useState(emptyReminder);

    const today = new Date().toISOString().slice(0, 10);

    const stats = useMemo(() => ({
        total: reminders.length,
        pending: reminders.filter(r => r.status === "pending").length,
        overdue: reminders.filter(r =>
            r.status === "pending" && r.date < today
        ).length,
        completed: reminders.filter(r => r.status === "completed").length,
    }), [reminders, today]);

    const filteredReminders = useMemo(() => {
        return reminders.filter(reminder => {
            const matchesSearch =
                reminder.title.toLowerCase().includes(search.toLowerCase()) ||
                reminder.description.toLowerCase().includes(search.toLowerCase());

            const matchesFilter =
                activeFilter === "all" ||
                (activeFilter === "overdue"
                    ? reminder.status === "pending" && reminder.date < today
                    : reminder.status === activeFilter);

            return matchesSearch && matchesFilter;
        }).sort((a, b) => a.date.localeCompare(b.date));
    }, [reminders, search, activeFilter, today]);

    const openCreate = () => {
        setEditing(null);
        setForm({ ...emptyReminder });
        setShowForm(true);
    };

    const openEdit = (reminder: Reminder) => {
        setEditing(reminder);
        setForm({
            title: reminder.title,
            description: reminder.description,
            category: reminder.category,
            priority: reminder.priority,
            status: reminder.status,
            target: reminder.target,
            recipients: reminder.recipients,
            date: reminder.date,
            time: reminder.time,
            repeat: reminder.repeat,
            notifyBefore: reminder.notifyBefore,
            notification: reminder.notification,
        });
        setShowForm(true);
        setMenuId(null);
    };

    const saveReminder = () => {
        if (!form.title.trim() || !form.date || !form.time) return;

        if (editing) {
            setReminders(prev => prev.map(r =>
                r.id === editing.id ? { ...r, ...form } : r
            ));
        } else {
            setReminders(prev => [{
                ...form,
                id: Date.now(),
                createdAt: today,
            }, ...prev]);
        }

        setShowForm(false);
        setEditing(null);
    };

    const updateStatus = (id: number, status: ReminderStatus) => {
        setReminders(prev => prev.map(r =>
            r.id === id ? { ...r, status } : r
        ));
        setSelected(null);
        setMenuId(null);
    };

    const deleteReminder = () => {
        if (deleteId === null) return;
        setReminders(prev => prev.filter(r => r.id !== deleteId));
        setDeleteId(null);
        setSelected(null);
    };

    const postpone = (reminder: Reminder) => {
        const date = new Date(`${reminder.date}T${reminder.time}`);
        date.setDate(date.getDate() + 1);

        setReminders(prev => prev.map(r =>
            r.id === reminder.id
                ? {
                    ...r,
                    date: date.toISOString().slice(0, 10),
                    status: "pending",
                }
                : r
        ));
        setMenuId(null);
    };

    const getEffectiveStatus = (reminder: Reminder) => {
        if (reminder.status === "pending" && reminder.date < today) {
            return "overdue";
        }
        return reminder.status;
    };

    const updateField = <K extends keyof typeof emptyReminder>(
        key: K,
        value: (typeof emptyReminder)[K]
    ) => {
        setForm(prev => ({ ...prev, [key]: value }));
    };

    const filters = [
        { id: "all", label: "Tous", count: stats.total },
        { id: "pending", label: "À venir", count: stats.pending },
        { id: "overdue", label: "En retard", count: stats.overdue },
        { id: "completed", label: "Terminés", count: stats.completed },
        { id: "cancelled", label: "Annulés" },
    ];

    const inputClass =
        "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10";

    return (
        <ContainerScrollbar height="75vh">
            <div className="space-y-5 pb-5">

                {/* HEADER */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-950">
                            <BellRing size={22} />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold">Rappels</h2>
                            <p className="text-sm text-muted-foreground">
                                Gérez les rappels et les échéances de cette Wave.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={openCreate}
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                        <Plus size={17} />
                        Nouveau rappel
                    </button>
                </div>

                {/* STATISTICS */}
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {[
                        { label: "Total", value: stats.total, icon: Bell, color: "text-primary", bg: "bg-primary/10" },
                        { label: "À venir", value: stats.pending, icon: Clock, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-950" },
                        { label: "En retard", value: stats.overdue, icon: CircleAlert, color: "text-red-600", bg: "bg-red-100 dark:bg-red-950" },
                        { label: "Terminés", value: stats.completed, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-100 dark:bg-green-950" },
                    ].map(item => (
                        <div key={item.label} className="rounded-xl border border-border bg-card p-4">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground">{item.label}</span>
                                <div className={`rounded-lg p-2 ${item.bg} ${item.color}`}>
                                    <item.icon size={17} />
                                </div>
                            </div>
                            <p className="mt-2 text-2xl font-bold">{item.value}</p>
                        </div>
                    ))}
                </div>

                {/* SEARCH */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={17} />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Rechercher un rappel..."
                        className={`${inputClass} pl-10`}
                    />
                </div>

                {/* FILTERS */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {filters.map(filter => (
                        <button
                            key={filter.id}
                            onClick={() => setActiveFilter(filter.id)}
                            className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition ${
                                activeFilter === filter.id
                                    ? "bg-primary text-primary-foreground"
                                    : "border border-border bg-card text-muted-foreground hover:bg-muted"
                            }`}
                        >
                            {filter.label}
                            {filter.count !== undefined && (
                                <span className="rounded-md bg-black/10 px-1.5 py-0.5 dark:bg-white/10">
                                    {filter.count}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* REMINDER LIST */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold">
                            Liste des rappels
                        </h3>
                        <span className="text-xs text-muted-foreground">
                            {filteredReminders.length} résultat(s)
                        </span>
                    </div>

                    {filteredReminders.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-border py-12 text-center">
                            <Bell className="mx-auto mb-3 text-muted-foreground" size={30} />
                            <p className="font-medium">Aucun rappel trouvé</p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Créez un rappel ou modifiez vos filtres.
                            </p>
                            <button onClick={openCreate} className="mt-4 text-sm font-medium text-primary">
                                + Créer un rappel
                            </button>
                        </div>
                    ) : (
                        filteredReminders.map(reminder => {
                            const status = getEffectiveStatus(reminder);

                            return (
                                <div
                                    key={reminder.id}
                                    className="group rounded-xl border border-border bg-card p-4 transition hover:border-primary/40"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className={`mt-1 rounded-lg p-2 ${
                                            status === "completed"
                                                ? "bg-green-100 text-green-600 dark:bg-green-950"
                                                : status === "overdue"
                                                ? "bg-red-100 text-red-600 dark:bg-red-950"
                                                : "bg-primary/10 text-primary"
                                        }`}>
                                            {status === "completed"
                                                ? <CheckCircle2 size={19} />
                                                : status === "overdue"
                                                ? <CircleAlert size={19} />
                                                : <Bell size={19} />
                                            }
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h4 className="text-sm font-semibold">
                                                    {reminder.title}
                                                </h4>

                                                <span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                                                    priorityStyles[reminder.priority]
                                                }`}>
                                                    {reminder.priority.toUpperCase()}
                                                </span>
                                            </div>

                                            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                                                {reminder.description}
                                            </p>

                                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <CalendarDays size={13} />
                                                    {reminder.date}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock size={13} />
                                                    {reminder.time}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Users size={13} />
                                                    {reminder.target === "all"
                                                        ? "Toute la Wave"
                                                        : reminder.target === "trainer"
                                                        ? "Formateurs"
                                                        : reminder.target === "student"
                                                        ? "Étudiants"
                                                        : `${reminder.recipients.length} destinataire(s)`}
                                                </span>
                                                <span>{categoryLabels[reminder.category]}</span>
                                            </div>

                                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                                                <span className={`text-xs font-medium ${
                                                    status === "completed"
                                                        ? "text-green-600"
                                                        : status === "overdue"
                                                        ? "text-red-600"
                                                        : status === "cancelled"
                                                        ? "text-muted-foreground"
                                                        : "text-blue-600"
                                                }`}>
                                                    {status === "completed"
                                                        ? "Terminé"
                                                        : status === "overdue"
                                                        ? "En retard"
                                                        : status === "cancelled"
                                                        ? "Annulé"
                                                        : "En attente"}
                                                </span>

                                                <div className="flex items-center gap-1">
                                                    {status !== "completed" && status !== "cancelled" && (
                                                        <button
                                                            onClick={() => updateStatus(reminder.id, "completed")}
                                                            title="Marquer comme terminé"
                                                            className="rounded-lg p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-950"
                                                        >
                                                            <Check size={16} />
                                                        </button>
                                                    )}

                                                    <button
                                                        onClick={() => setSelected(reminder)}
                                                        title="Détails"
                                                        className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                                                    >
                                                        <Eye size={16} />
                                                    </button>

                                                    <div className="relative">
                                                        <button
                                                            onClick={() => setMenuId(menuId === reminder.id ? null : reminder.id)}
                                                            className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                                                        >
                                                            <MoreHorizontal size={17} />
                                                        </button>

                                                        {menuId === reminder.id && (
                                                            <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-border bg-popover p-1 shadow-xl">
                                                                <button onClick={() => openEdit(reminder)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-muted">
                                                                    <Pencil size={14} /> Modifier
                                                                </button>
                                                                <button onClick={() => postpone(reminder)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-muted">
                                                                    <RotateCcw size={14} /> Reporter à demain
                                                                </button>
                                                                {status === "completed" ? (
                                                                    <button onClick={() => updateStatus(reminder.id, "pending")} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-muted">
                                                                        <RotateCcw size={14} /> Réactiver
                                                                    </button>
                                                                ) : (
                                                                    <button onClick={() => updateStatus(reminder.id, "cancelled")} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-muted">
                                                                        <X size={14} /> Annuler
                                                                    </button>
                                                                )}
                                                                <div className="my-1 border-t border-border" />
                                                                <button onClick={() => { setDeleteId(reminder.id); setMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-950">
                                                                    <Trash2 size={14} /> Supprimer
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* CREATE / EDIT MODAL */}
                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm">
                        <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-background shadow-2xl">
                            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background p-5">
                                <div>
                                    <h3 className="font-semibold">
                                        {editing ? "Modifier le rappel" : "Créer un rappel"}
                                    </h3>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Configurez les informations et les notifications.
                                    </p>
                                </div>
                                <button onClick={() => setShowForm(false)} className="rounded-lg p-2 hover:bg-muted">
                                    <X size={19} />
                                </button>
                            </div>

                            <div className="space-y-5 p-5">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium">Titre *</label>
                                    <input
                                        className={inputClass}
                                        placeholder="Ex : Examen final Laravel"
                                        value={form.title}
                                        onChange={e => updateField("title", e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-medium">Description</label>
                                    <textarea
                                        className={`${inputClass} min-h-20 resize-y`}
                                        placeholder="Décrivez le rappel..."
                                        value={form.description}
                                        onChange={e => updateField("description", e.target.value)}
                                    />
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Catégorie</label>
                                        <select className={inputClass} value={form.category} onChange={e => updateField("category", e.target.value as ReminderCategory)}>
                                            {Object.entries(categoryLabels).map(([key, label]) => (
                                                <option key={key} value={key}>{label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Priorité</label>
                                        <select className={inputClass} value={form.priority} onChange={e => updateField("priority", e.target.value as ReminderPriority)}>
                                            <option value="low">Basse</option>
                                            <option value="medium">Moyenne</option>
                                            <option value="high">Haute</option>
                                            <option value="urgent">Urgente</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Date *</label>
                                        <input type="date" min={today} className={inputClass} value={form.date} onChange={e => updateField("date", e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Heure *</label>
                                        <input type="time" className={inputClass} value={form.time} onChange={e => updateField("time", e.target.value)} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-medium">Destinataires</label>
                                    <select className={inputClass} value={form.target} onChange={e => updateField("target", e.target.value as ReminderTarget)}>
                                        <option value="all">Toute la Wave</option>
                                        <option value="student">Tous les étudiants</option>
                                        <option value="trainer">Tous les formateurs</option>
                                        <option value="selected">Étudiants sélectionnés</option>
                                    </select>
                                    {form.target === "selected" && (
                                        <div className="rounded-lg border border-dashed border-border p-3 text-xs text-muted-foreground">
                                            La sélection réelle des étudiants sera connectée à la liste des étudiants de la Wave.
                                            <p className="mt-1">Destinataires de démonstration : Jean, Marie et Paul.</p>
                                        </div>
                                    )}
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Répétition</label>
                                        <select className={inputClass} value={form.repeat} onChange={e => updateField("repeat", e.target.value)}>
                                            <option value="none">Aucune</option>
                                            <option value="daily">Chaque jour</option>
                                            <option value="weekly">Chaque semaine</option>
                                            <option value="monthly">Chaque mois</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Rappel anticipé</label>
                                        <select className={inputClass} value={form.notifyBefore} onChange={e => updateField("notifyBefore", Number(e.target.value))}>
                                            <option value={0}>À l'heure exacte</option>
                                            <option value={15}>15 minutes avant</option>
                                            <option value={30}>30 minutes avant</option>
                                            <option value={60}>1 heure avant</option>
                                            <option value={1440}>1 jour avant</option>
                                        </select>
                                    </div>
                                </div>

                                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border p-3">
                                    <div className="flex items-center gap-3">
                                        <BellRing size={19} className="text-primary" />
                                        <div>
                                            <p className="text-sm font-medium">Activer la notification</p>
                                            <p className="text-xs text-muted-foreground">Notifier les destinataires du rappel.</p>
                                        </div>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={form.notification}
                                        onChange={e => updateField("notification", e.target.checked)}
                                        className="size-4 accent-primary"
                                    />
                                </label>
                            </div>

                            <div className="flex justify-end gap-2 border-t border-border p-5">
                                <button onClick={() => setShowForm(false)} className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted">
                                    Annuler
                                </button>
                                <button onClick={saveReminder} disabled={!form.title.trim() || !form.date || !form.time} className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50">
                                    {editing ? "Enregistrer" : "Créer le rappel"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* DETAILS MODAL */}
                {selected && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
                        <div className="w-full max-w-lg rounded-2xl border border-border bg-background p-5 shadow-2xl">
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold">Détails du rappel</h3>
                                <button onClick={() => setSelected(null)} className="rounded-lg p-2 hover:bg-muted">
                                    <X size={18} />
                                </button>
                            </div>
                            <h4 className="mt-5 text-lg font-semibold">{selected.title}</h4>
                            <p className="mt-2 text-sm text-muted-foreground">{selected.description}</p>

                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="rounded-lg bg-muted p-3">
                                    <CalendarDays size={17} className="mb-2 text-primary" />
                                    <p className="text-xs text-muted-foreground">Date</p>
                                    <p className="mt-1 text-sm font-medium">{selected.date}</p>
                                </div>
                                <div className="rounded-lg bg-muted p-3">
                                    <Clock size={17} className="mb-2 text-primary" />
                                    <p className="text-xs text-muted-foreground">Heure</p>
                                    <p className="mt-1 text-sm font-medium">{selected.time}</p>
                                </div>
                                <div className="rounded-lg bg-muted p-3">
                                    <Users size={17} className="mb-2 text-primary" />
                                    <p className="text-xs text-muted-foreground">Destinataires</p>
                                    <p className="mt-1 text-sm font-medium">{selected.target}</p>
                                </div>
                                <div className="rounded-lg bg-muted p-3">
                                    <Repeat size={17} className="mb-2 text-primary" />
                                    <p className="text-xs text-muted-foreground">Répétition</p>
                                    <p className="mt-1 text-sm font-medium">{selected.repeat}</p>
                                </div>
                            </div>

                            <div className="mt-5 flex flex-wrap justify-end gap-2">
                                <button onClick={() => openEdit(selected)} className="rounded-lg border border-border px-3 py-2 text-xs">
                                    <Pencil className="mr-1 inline" size={13} /> Modifier
                                </button>
                                <button onClick={() => updateStatus(selected.id, "completed")} className="rounded-lg bg-green-600 px-3 py-2 text-xs text-white">
                                    <Check className="mr-1 inline" size={13} /> Terminer
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* DELETE CONFIRMATION */}
                {deleteId !== null && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-3">
                        <div className="w-full max-w-sm rounded-2xl border border-border bg-background p-5 shadow-2xl">
                            <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950">
                                <Trash2 size={20} />
                            </div>
                            <h3 className="font-semibold">Supprimer ce rappel ?</h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Cette action supprimera définitivement le rappel de cette liste.
                            </p>
                            <div className="mt-5 flex justify-end gap-2">
                                <button onClick={() => setDeleteId(null)} className="rounded-lg border border-border px-4 py-2 text-sm">
                                    Annuler
                                </button>
                                <button onClick={deleteReminder} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white">
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </ContainerScrollbar>
    );
}
