
import { useMemo, useState } from "react";
import {
    Award, GraduationCap, Globe, Search, Plus, Download,
    Eye, Pencil, Trash2, MoreHorizontal, Check, X,
    CalendarDays, Clock, ShieldCheck, ShieldAlert,
    FileCheck, FileText, Users, QrCode, Signature,
    Printer, Copy, Ban, RefreshCcw, ChevronDown,
    Filter, ExternalLink, Languages, Medal, BookOpen,
    BadgeCheck, CircleCheck, CircleAlert, History,
    UserRound, Sparkles, Send, Settings2,
} from "lucide-react";
import ContainerScrollbar from "@/components/ui/container-scrollbar";

// import { ContainerScrollbar } from "@/components/ui/container-scrollbar";

type CertificateType = "professional" | "international";
type CertificateStatus =
    | "draft"
    | "pending"
    | "issued"
    | "revoked"
    | "expired";

type Certificate = {
    id: number;
    number: string;
    student: string;
    email: string;
    type: CertificateType;
    title: string;
    wave: string;
    level: string;
    mention: string;
    skills: string[];
    issueDate: string;
    expiryDate: string;
    status: CertificateStatus;
    language: string;
    trainer: string;
    grade: number;
    institution: string;
    signed: boolean;
};

const initialCertificates: Certificate[] = [
    {
        id: 1,
        number: "WT-PRO-2026-0001",
        student: "Jean Rakoto",
        email: "jean@example.com",
        type: "professional",
        title: "Développement Web Fullstack",
        wave: "Wave Laravel 2026",
        level: "Professionnel",
        mention: "Très bien",
        skills: ["Laravel", "React", "MySQL", "API REST"],
        issueDate: "2026-12-01",
        expiryDate: "",
        status: "issued",
        language: "Français",
        trainer: "Tsiry",
        grade: 17,
        institution: "WaveTrack Academy",
        signed: true,
    },
    {
        id: 2,
        number: "WT-INT-2026-0002",
        student: "Marie Andria",
        email: "marie@example.com",
        type: "international",
        title: "Fullstack Web Development",
        wave: "Wave Laravel 2026",
        level: "Advanced",
        mention: "Excellent",
        skills: ["Laravel", "React", "Docker", "REST API"],
        issueDate: "2026-12-02",
        expiryDate: "2029-12-02",
        status: "issued",
        language: "English",
        trainer: "Tsiry",
        grade: 19,
        institution: "WaveTrack Academy",
        signed: true,
    },
    {
        id: 3,
        number: "WT-PRO-2026-0003",
        student: "Paul Randria",
        email: "paul@example.com",
        type: "professional",
        title: "Backend Laravel",
        wave: "Wave Laravel 2026",
        level: "Professionnel",
        mention: "Bien",
        skills: ["PHP", "Laravel", "MySQL"],
        issueDate: "2026-12-04",
        expiryDate: "",
        status: "pending",
        language: "Français",
        trainer: "Tsiry",
        grade: 15,
        institution: "WaveTrack Academy",
        signed: false,
    },
];

const statusLabels: Record<CertificateStatus, string> = {
    draft: "Brouillon",
    pending: "En attente",
    issued: "Délivré",
    revoked: "Révoqué",
    expired: "Expiré",
};

const statusStyles: Record<CertificateStatus, string> = {
    draft: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
    pending: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    issued: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
    revoked: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
    expired: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
};

const emptyForm = {
    student: "",
    email: "",
    type: "professional" as CertificateType,
    title: "",
    level: "Professionnel",
    mention: "Bien",
    skills: "",
    issueDate: new Date().toISOString().slice(0, 10),
    expiryDate: "",
    language: "Français",
    trainer: "",
    grade: 0,
    institution: "WaveTrack Academy",
};

export default function WaveActionCertificate() {
    const [certificates, setCertificates] = useState(initialCertificates);
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");

    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState<Certificate | null>(null);
    const [preview, setPreview] = useState<Certificate | null>(null);
    const [menuId, setMenuId] = useState<number | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [revokeId, setRevokeId] = useState<number | null>(null);
    const [form, setForm] = useState(emptyForm);

    const stats = useMemo(() => ({
        total: certificates.length,
        professional: certificates.filter(c => c.type === "professional").length,
        international: certificates.filter(c => c.type === "international").length,
        issued: certificates.filter(c => c.status === "issued").length,
        pending: certificates.filter(c => c.status === "pending").length,
        revoked: certificates.filter(c => c.status === "revoked").length,
    }), [certificates]);

    const filtered = useMemo(() => certificates.filter(c => {
        const matchesSearch =
            c.student.toLowerCase().includes(search.toLowerCase()) ||
            c.number.toLowerCase().includes(search.toLowerCase()) ||
            c.title.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = filter === "all" || c.status === filter;
        const matchesType = typeFilter === "all" || c.type === typeFilter;

        return matchesSearch && matchesStatus && matchesType;
    }), [certificates, search, filter, typeFilter]);

    const openCreate = () => {
        setEditing(null);
        setForm({ ...emptyForm });
        setShowForm(true);
    };

    const openEdit = (certificate: Certificate) => {
        setEditing(certificate);
        setForm({
            student: certificate.student,
            email: certificate.email,
            type: certificate.type,
            title: certificate.title,
            level: certificate.level,
            mention: certificate.mention,
            skills: certificate.skills.join(", "),
            issueDate: certificate.issueDate,
            expiryDate: certificate.expiryDate,
            language: certificate.language,
            trainer: certificate.trainer,
            grade: certificate.grade,
            institution: certificate.institution,
        });
        setShowForm(true);
        setMenuId(null);
    };

    const saveCertificate = () => {
        if (!form.student.trim() || !form.title.trim()) return;

        const skills = form.skills.split(",").map(s => s.trim()).filter(Boolean);

        if (editing) {
            setCertificates(prev => prev.map(c =>
                c.id === editing.id
                    ? { ...c, ...form, skills }
                    : c
            ));
        } else {
            const id = Date.now();
            const year = new Date(form.issueDate).getFullYear();
            const prefix = form.type === "professional" ? "PRO" : "INT";

            setCertificates(prev => [{
                id,
                number: `WT-${prefix}-${year}-${String(prev.length + 1).padStart(4, "0")}`,
                ...form,
                skills,
                wave: "Wave actuelle",
                status: "draft",
                signed: false,
            }, ...prev]);
        }

        setShowForm(false);
        setEditing(null);
    };

    const updateStatus = (id: number, status: CertificateStatus) => {
        setCertificates(prev => prev.map(c =>
            c.id === id ? { ...c, status } : c
        ));
        setRevokeId(null);
        setPreview(null);
        setMenuId(null);
    };

    const deleteCertificate = () => {
        if (deleteId === null) return;
        setCertificates(prev => prev.filter(c => c.id !== deleteId));
        setDeleteId(null);
    };

    const issueCertificate = (certificate: Certificate) => {
        setCertificates(prev => prev.map(c =>
            c.id === certificate.id
                ? { ...c, status: "issued", signed: true }
                : c
        ));
    };

    const copyNumber = async (number: string) => {
        await navigator.clipboard.writeText(number);
    };

    const inputClass =
        "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10";

    const filters = [
        { id: "all", label: "Tous" },
        { id: "draft", label: "Brouillons" },
        { id: "pending", label: "En attente" },
        { id: "issued", label: "Délivrés" },
        { id: "revoked", label: "Révoqués" },
        { id: "expired", label: "Expirés" },
    ];

    const updateField = (key: keyof typeof emptyForm, value: string | number) => {
        setForm(prev => ({ ...prev, [key]: value }));
    };

    return (
        <ContainerScrollbar height="75vh">
            <div className="space-y-5 pb-5">

                {/* HEADER */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-amber-100 p-3 text-amber-700 dark:bg-amber-950">
                            <Award size={23} />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold">Certificats</h2>
                            <p className="text-sm text-muted-foreground">
                                Gérez les certifications et les diplômes de cette Wave.
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={openCreate}
                        className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                        <Plus size={17} /> Nouveau certificat
                    </button>
                </div>

                {/* STATISTICS */}
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {[
                        { label: "Total certificats", value: stats.total, icon: Award, color: "text-primary", bg: "bg-primary/10" },
                        { label: "Professionnels", value: stats.professional, icon: GraduationCap, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-950" },
                        { label: "Internationaux", value: stats.international, icon: Globe, color: "text-purple-600", bg: "bg-purple-100 dark:bg-purple-950" },
                        { label: "Délivrés", value: stats.issued, icon: ShieldCheck, color: "text-green-600", bg: "bg-green-100 dark:bg-green-950" },
                    ].map(item => (
                        <div key={item.label} className="rounded-xl border border-border bg-card p-4">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground">{item.label}</span>
                                <div className={`rounded-lg p-2 ${item.bg} ${item.color}`}>
                                    <item.icon size={18} />
                                </div>
                            </div>
                            <p className="mt-2 text-2xl font-bold">{item.value}</p>
                        </div>
                    ))}
                </div>

                {/* SECONDARY INFO */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-border bg-card p-4">
                        <div className="flex items-center gap-2 text-amber-600">
                            <Clock size={17} />
                            <span className="text-xs font-medium">En attente</span>
                        </div>
                        <p className="mt-2 text-xl font-bold">{stats.pending}</p>
                    </div>
                    <div className="rounded-xl border border-border bg-card p-4">
                        <div className="flex items-center gap-2 text-red-600">
                            <ShieldAlert size={17} />
                            <span className="text-xs font-medium">Révoqués</span>
                        </div>
                        <p className="mt-2 text-xl font-bold">{stats.revoked}</p>
                    </div>
                </div>

                {/* CERTIFICATE TYPES */}
                <div className="grid gap-3 sm:grid-cols-2">
                    <button
                        onClick={() => setTypeFilter(typeFilter === "professional" ? "all" : "professional")}
                        className={`rounded-xl border p-4 text-left transition ${
                            typeFilter === "professional"
                                ? "border-blue-500 bg-blue-50 dark:bg-blue-950/30"
                                : "border-border bg-card hover:border-blue-400"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <GraduationCap size={25} className="text-blue-600" />
                            <span className="text-xs text-muted-foreground">{stats.professional} certificats</span>
                        </div>
                        <h3 className="mt-3 font-semibold">Certificat professionnel</h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Validation des compétences et de la formation.
                        </p>
                    </button>

                    <button
                        onClick={() => setTypeFilter(typeFilter === "international" ? "all" : "international")}
                        className={`rounded-xl border p-4 text-left transition ${
                            typeFilter === "international"
                                ? "border-purple-500 bg-purple-50 dark:bg-purple-950/30"
                                : "border-border bg-card hover:border-purple-400"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <Globe size={25} className="text-purple-600" />
                            <span className="text-xs text-muted-foreground">{stats.international} certificats</span>
                        </div>
                        <h3 className="mt-3 font-semibold">Certificat international</h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Version multilingue et vérification numérique.
                        </p>
                    </button>
                </div>

                {/* SEARCH */}
                <div className="relative">
                    <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Rechercher par étudiant, numéro ou formation..."
                        className={`${inputClass} pl-10`}
                    />
                </div>

                {/* STATUS FILTERS */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {filters.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setFilter(item.id)}
                            className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium ${
                                filter === item.id
                                    ? "bg-primary text-primary-foreground"
                                    : "border border-border text-muted-foreground hover:bg-muted"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* CERTIFICATE LIST */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold">Liste des certificats</h3>
                        <span className="text-xs text-muted-foreground">
                            {filtered.length} résultat(s)
                        </span>
                    </div>

                    {filtered.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-border py-12 text-center">
                            <Award size={30} className="mx-auto mb-3 text-muted-foreground" />
                            <p className="text-sm font-medium">Aucun certificat trouvé</p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Modifiez vos filtres ou créez un certificat.
                            </p>
                        </div>
                    ) : filtered.map(certificate => (
                        <div key={certificate.id} className="rounded-xl border border-border bg-card p-4">
                            <div className="flex items-start gap-3">
                                <div className={`rounded-xl p-3 ${
                                    certificate.type === "international"
                                        ? "bg-purple-100 text-purple-600 dark:bg-purple-950"
                                        : "bg-blue-100 text-blue-600 dark:bg-blue-950"
                                }`}>
                                    {certificate.type === "international"
                                        ? <Globe size={21} />
                                        : <GraduationCap size={21} />
                                    }
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h4 className="text-sm font-semibold">{certificate.student}</h4>
                                        <span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${statusStyles[certificate.status]}`}>
                                            {statusLabels[certificate.status]}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-xs text-muted-foreground">{certificate.title}</p>

                                    <button
                                        onClick={() => copyNumber(certificate.number)}
                                        className="mt-2 flex items-center gap-1 text-[11px] text-primary"
                                    >
                                        {certificate.number} <Copy size={11} />
                                    </button>

                                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <CalendarDays size={13} /> {certificate.issueDate}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Award size={13} /> {certificate.type === "professional" ? "Professionnel" : "International"}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <BookOpen size={13} /> {certificate.wave}
                                        </span>
                                    </div>

                                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex items-center gap-1 text-xs">
                                            {certificate.signed
                                                ? <span className="flex items-center gap-1 text-green-600"><ShieldCheck size={14} /> Signé</span>
                                                : <span className="flex items-center gap-1 text-amber-600"><Clock size={14} /> Non signé</span>
                                            }
                                        </div>

                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => setPreview(certificate)}
                                                title="Prévisualiser"
                                                className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                                            >
                                                <Eye size={16} />
                                            </button>
                                            <button
                                                onClick={() => openEdit(certificate)}
                                                title="Modifier"
                                                className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                                            >
                                                <Pencil size={16} />
                                            </button>
                                            {certificate.status === "draft" || certificate.status === "pending" ? (
                                                <button
                                                    onClick={() => issueCertificate(certificate)}
                                                    title="Délivrer"
                                                    className="rounded-lg p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-950"
                                                >
                                                    <Check size={17} />
                                                </button>
                                            ) : null}

                                            <div className="relative">
                                                <button
                                                    onClick={() => setMenuId(menuId === certificate.id ? null : certificate.id)}
                                                    className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                                                >
                                                    <MoreHorizontal size={17} />
                                                </button>
                                                {menuId === certificate.id && (
                                                    <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-border bg-popover p-1 shadow-xl">
                                                        <button onClick={() => { setPreview(certificate); setMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-muted">
                                                            <Eye size={14} /> Voir le certificat
                                                        </button>
                                                        <button onClick={() => { copyNumber(certificate.number); setMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-muted">
                                                            <Copy size={14} /> Copier le numéro
                                                        </button>
                                                        {certificate.status === "issued" && (
                                                            <button onClick={() => { setRevokeId(certificate.id); setMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-600 hover:bg-red-50">
                                                                <Ban size={14} /> Révoquer
                                                            </button>
                                                        )}
                                                        <div className="my-1 border-t border-border" />
                                                        <button onClick={() => { setDeleteId(certificate.id); setMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-600 hover:bg-red-50">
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
                    ))}
                </div>

                {/* CREATE / EDIT MODAL */}
                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm">
                        <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-background shadow-2xl">
                            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background p-5">
                                <div>
                                    <h3 className="font-semibold">{editing ? "Modifier le certificat" : "Créer un certificat"}</h3>
                                    <p className="mt-1 text-xs text-muted-foreground">Renseignez les informations de certification.</p>
                                </div>
                                <button onClick={() => setShowForm(false)} className="rounded-lg p-2 hover:bg-muted"><X size={18} /></button>
                            </div>

                            <div className="space-y-5 p-5">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium">Type de certificat</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            onClick={() => updateField("type", "professional")}
                                            className={`rounded-xl border p-3 text-left ${form.type === "professional" ? "border-blue-500 bg-blue-50 dark:bg-blue-950/30" : "border-border"}`}
                                        >
                                            <GraduationCap className="mb-2 text-blue-600" />
                                            <p className="text-sm font-semibold">Professionnel</p>
                                            <p className="mt-1 text-[11px] text-muted-foreground">Formation professionnelle</p>
                                        </button>
                                        <button
                                            onClick={() => updateField("type", "international")}
                                            className={`rounded-xl border p-3 text-left ${form.type === "international" ? "border-purple-500 bg-purple-50 dark:bg-purple-950/30" : "border-border"}`}
                                        >
                                            <Globe className="mb-2 text-purple-600" />
                                            <p className="text-sm font-semibold">International</p>
                                            <p className="mt-1 text-[11px] text-muted-foreground">Format multilingue</p>
                                        </button>
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Nom de l'étudiant *</label>
                                        <input className={inputClass} value={form.student} onChange={e => updateField("student", e.target.value)} placeholder="Nom complet" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Email</label>
                                        <input type="email" className={inputClass} value={form.email} onChange={e => updateField("email", e.target.value)} placeholder="email@example.com" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-medium">Intitulé de la certification *</label>
                                    <input className={inputClass} value={form.title} onChange={e => updateField("title", e.target.value)} placeholder="Ex : Développement Web Fullstack" />
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Niveau</label>
                                        <select className={inputClass} value={form.level} onChange={e => updateField("level", e.target.value)}>
                                            <option>Débutant</option>
                                            <option>Intermédiaire</option>
                                            <option>Avancé</option>
                                            <option>Professionnel</option>
                                            <option>Expert</option>
                                            <option>Advanced</option>
                                            <option>Professional</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Mention</label>
                                        <select className={inputClass} value={form.mention} onChange={e => updateField("mention", e.target.value)}>
                                            <option>Passable</option>
                                            <option>Assez bien</option>
                                            <option>Bien</option>
                                            <option>Très bien</option>
                                            <option>Excellent</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Date de délivrance</label>
                                        <input type="date" className={inputClass} value={form.issueDate} onChange={e => updateField("issueDate", e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Date d'expiration</label>
                                        <input type="date" className={inputClass} value={form.expiryDate} onChange={e => updateField("expiryDate", e.target.value)} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-medium">Compétences validées</label>
                                    <textarea className={`${inputClass} min-h-20`} value={form.skills} onChange={e => updateField("skills", e.target.value)} placeholder="Laravel, React, MySQL, Docker..." />
                                    <p className="text-[11px] text-muted-foreground">Séparez les compétences par des virgules.</p>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Note finale /20</label>
                                        <input type="number" min={0} max={20} className={inputClass} value={form.grade} onChange={e => updateField("grade", Number(e.target.value))} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Formateur responsable</label>
                                        <input className={inputClass} value={form.trainer} onChange={e => updateField("trainer", e.target.value)} placeholder="Nom du formateur" />
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Langue</label>
                                        <select className={inputClass} value={form.language} onChange={e => updateField("language", e.target.value)}>
                                            <option>Français</option>
                                            <option>English</option>
                                            <option>Español</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium">Organisme émetteur</label>
                                        <input className={inputClass} value={form.institution} onChange={e => updateField("institution", e.target.value)} />
                                    </div>
                                </div>

                                {form.type === "international" && (
                                    <div className="rounded-xl border border-purple-200 bg-purple-50 p-4 dark:border-purple-900 dark:bg-purple-950/30">
                                        <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
                                            <Globe size={18} />
                                            <span className="text-sm font-semibold">Options internationales</span>
                                        </div>
                                        <p className="mt-2 text-xs text-muted-foreground">
                                            Le certificat pourra comporter une version anglaise, un QR Code de vérification et un identifiant unique.
                                        </p>
                                        <div className="mt-3 flex items-center gap-2 text-xs">
                                            <QrCode size={16} /> Vérification numérique prévue
                                        </div>
                                        <div className="mt-2 flex items-center gap-2 text-xs">
                                            <Languages size={16} /> Version multilingue prévue
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end gap-2 border-t border-border p-5">
                                <button onClick={() => setShowForm(false)} className="rounded-lg border border-border px-4 py-2 text-sm">Annuler</button>
                                <button onClick={saveCertificate} disabled={!form.student.trim() || !form.title.trim()} className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50">
                                    {editing ? "Enregistrer" : "Créer le certificat"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* CERTIFICATE PREVIEW */}
                {preview && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm">
                        <div className="w-full max-w-3xl rounded-2xl border border-border bg-background shadow-2xl">
                            <div className="flex items-center justify-between border-b border-border p-4">
                                <div>
                                    <h3 className="font-semibold">Prévisualisation du certificat</h3>
                                    <p className="text-xs text-muted-foreground">Aperçu du document</p>
                                </div>
                                <button onClick={() => setPreview(null)} className="rounded-lg p-2 hover:bg-muted"><X size={18} /></button>
                            </div>

                            <div className="p-5">
                                <div className="relative overflow-hidden border-[5px] border-double border-amber-600 bg-white p-6 text-center text-slate-900 sm:p-10">
                                    <div className="absolute left-0 top-0 h-24 w-24 rounded-br-full bg-amber-100/70" />
                                    <div className="relative">
                                        <div className="mx-auto flex size-16 items-center justify-center rounded-full border-2 border-amber-500 text-amber-600">
                                            <Award size={34} />
                                        </div>
                                        <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em]">{preview.institution}</p>
                                        <h2 className="mt-6 font-serif text-2xl font-bold tracking-wide sm:text-4xl">
                                            CERTIFICATE
                                        </h2>
                                        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500">
                                            {preview.type === "international" ? "International Certification" : "Certificat professionnel"}
                                        </p>
                                        <p className="mt-8 text-sm italic text-slate-500">Ce certificat est décerné à</p>
                                        <h3 className="mt-3 border-b border-amber-400 pb-3 font-serif text-2xl font-bold sm:text-3xl">
                                            {preview.student}
                                        </h3>
                                        <p className="mt-6 text-sm text-slate-600">Pour avoir suivi et validé avec succès la formation</p>
                                        <h4 className="mt-2 text-xl font-bold text-amber-700">{preview.title}</h4>
                                        <div className="mt-6 flex flex-wrap justify-center gap-2">
                                            {preview.skills.map(skill => (
                                                <span key={skill} className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-800">{skill}</span>
                                            ))}
                                        </div>
                                        <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <p className="text-xs text-slate-500">Mention</p>
                                                <p className="mt-1 font-semibold">{preview.mention}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-500">Note finale</p>
                                                <p className="mt-1 font-semibold">{preview.grade}/20</p>
                                            </div>
                                        </div>
                                        <div className="mt-10 flex items-end justify-between gap-4 text-xs">
                                            <div className="text-left">
                                                <div className="mb-2 h-8 w-32 border-b border-slate-400" />
                                                <p>Formateur : {preview.trainer}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="mb-2 h-8 w-32 border-b border-slate-400" />
                                                <p>Direction</p>
                                            </div>
                                        </div>
                                        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-amber-200 pt-4 text-left">
                                            <div>
                                                <p className="text-[10px] text-slate-500">CERTIFICATE ID</p>
                                                <p className="font-mono text-xs font-bold">{preview.number}</p>
                                                <p className="mt-1 text-[10px] text-slate-500">Date : {preview.issueDate}</p>
                                            </div>
                                            <div className="flex size-16 items-center justify-center border border-slate-300 text-slate-500">
                                                <QrCode size={38} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap justify-end gap-2 border-t border-border p-4">
                                <button onClick={() => openEdit(preview)} className="rounded-lg border border-border px-3 py-2 text-xs">
                                    <Pencil className="mr-1 inline" size={13} /> Modifier
                                </button>
                                <button onClick={() => window.print()} className="rounded-lg border border-border px-3 py-2 text-xs">
                                    <Printer className="mr-1 inline" size={13} /> Imprimer
                                </button>
                                <button onClick={() => issueCertificate(preview)} disabled={preview.status === "issued"} className="rounded-lg bg-primary px-3 py-2 text-xs text-primary-foreground disabled:opacity-50">
                                    <Check className="mr-1 inline" size={13} /> Délivrer
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* DELETE CONFIRMATION */}
                {deleteId !== null && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-3">
                        <div className="w-full max-w-sm rounded-2xl border border-border bg-background p-5 shadow-xl">
                            <Trash2 size={25} className="mb-3 text-red-600" />
                            <h3 className="font-semibold">Supprimer ce certificat ?</h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Cette action supprimera le certificat de la liste.
                            </p>
                            <div className="mt-5 flex justify-end gap-2">
                                <button onClick={() => setDeleteId(null)} className="rounded-lg border border-border px-4 py-2 text-sm">Annuler</button>
                                <button onClick={deleteCertificate} className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white">Supprimer</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* REVOCATION CONFIRMATION */}
                {revokeId !== null && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-3">
                        <div className="w-full max-w-sm rounded-2xl border border-border bg-background p-5 shadow-xl">
                            <ShieldAlert size={26} className="mb-3 text-red-600" />
                            <h3 className="font-semibold">Révoquer ce certificat ?</h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Le certificat sera marqué comme révoqué et ne devra plus être considéré comme valide.
                            </p>
                            <div className="mt-5 flex justify-end gap-2">
                                <button onClick={() => setRevokeId(null)} className="rounded-lg border border-border px-4 py-2 text-sm">Annuler</button>
                                <button onClick={() => updateStatus(revokeId, "revoked")} className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white">Confirmer la révocation</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </ContainerScrollbar>
    );
}
