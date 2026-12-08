
import { useMemo, useRef, useState } from "react";
import {
    Search,
    Plus,
    Send,
    Paperclip,
    Smile,
    MoreHorizontal,
    Phone,
    Video,
    Info,
    Users,
    UserRound,
    MessageCircle,
    MessagesSquare,
    Pin,
    Reply,
    Trash2,
    Check,
    CheckCheck,
    Image,
    FileText,
    X,
    ArrowLeft,
    UserPlus,
    Bell,
    BellOff,
    Settings,
    Hash,
    Circle,
    Download,
} from "lucide-react";

import { format } from "date-fns";
import { fr } from "date-fns/locale";

import ContainerScrollbar from "@/components/ui/container-scrollbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

// -----------------------------------------------------
// TYPES
// -----------------------------------------------------

type ConversationType = "private" | "group";

type MessageType = "text" | "file" | "image";

type Member = {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    role: "formateur" | "etudiant";
    online: boolean;
};

type Message = {
    id: number;
    senderId: number;
    content: string;
    type: MessageType;
    fileName?: string;
    createdAt: string;
    read: boolean;
    pinned: boolean;
    replyTo?: number;
    reactions: Record<string, number[]>;
};

type Conversation = {
    id: number;
    type: ConversationType;
    title: string;
    description?: string;
    memberIds: number[];
    messages: Message[];
    unreadCount: number;
    muted: boolean;
    lastActivity: string;
};

// -----------------------------------------------------
// MOCK DATA
// -----------------------------------------------------

const CURRENT_USER_ID = 100;

const currentUser: Member = {
    id: CURRENT_USER_ID,
    firstname: "Tsiry",
    lastname: "Rakoto",
    email: "tsiry@example.com",
    role: "formateur",
    online: true,
};

const members: Member[] = [
    currentUser,
    {
        id: 1,
        firstname: "Jean",
        lastname: "Rakoto",
        email: "jean@example.com",
        role: "etudiant",
        online: true,
    },
    {
        id: 2,
        firstname: "Marie",
        lastname: "Andria",
        email: "marie@example.com",
        role: "etudiant",
        online: true,
    },
    {
        id: 3,
        firstname: "Paul",
        lastname: "Rabe",
        email: "paul@example.com",
        role: "etudiant",
        online: false,
    },
    {
        id: 4,
        firstname: "Sarah",
        lastname: "Ranaivo",
        email: "sarah@example.com",
        role: "etudiant",
        online: false,
    },
    {
        id: 5,
        firstname: "David",
        lastname: "Rakoto",
        email: "david@example.com",
        role: "etudiant",
        online: true,
    },
    {
        id: 101,
        firstname: "Hery",
        lastname: "Andria",
        email: "hery@example.com",
        role: "formateur",
        online: true,
    },
];

const initialConversations: Conversation[] = [
    {
        id: 1,
        type: "group",
        title: "Groupe Laravel",
        description: "Discussions autour du projet Laravel.",
        memberIds: [CURRENT_USER_ID, 1, 2, 3],
        unreadCount: 2,
        muted: false,
        lastActivity: "2026-12-03T18:30:00",
        messages: [
            {
                id: 1,
                senderId: 1,
                content: "Bonjour tout le monde !",
                type: "text",
                createdAt: "2026-12-03T17:30:00",
                read: true,
                pinned: false,
                reactions: {},
            },
            {
                id: 2,
                senderId: 2,
                content: "J'ai terminé la partie authentification.",
                type: "text",
                createdAt: "2026-12-03T18:00:00",
                read: true,
                pinned: true,
                reactions: {
                    "👍": [1, 100],
                },
            },
            {
                id: 3,
                senderId: 3,
                content: "Est-ce qu'on peut revoir ensemble les relations Eloquent ?",
                type: "text",
                createdAt: "2026-12-03T18:30:00",
                read: false,
                pinned: false,
                reactions: {},
            },
        ],
    },
    {
        id: 2,
        type: "private",
        title: "Marie Andria",
        memberIds: [CURRENT_USER_ID, 2],
        unreadCount: 1,
        muted: false,
        lastActivity: "2026-12-03T16:20:00",
        messages: [
            {
                id: 4,
                senderId: 2,
                content: "Bonjour formateur, j'ai une question concernant mon projet.",
                type: "text",
                createdAt: "2026-12-03T16:20:00",
                read: false,
                pinned: false,
                reactions: {},
            },
        ],
    },
    {
        id: 3,
        type: "group",
        title: "Projet E-commerce",
        description: "Équipe du projet e-commerce.",
        memberIds: [CURRENT_USER_ID, 3, 4, 5],
        unreadCount: 0,
        muted: false,
        lastActivity: "2026-12-02T14:15:00",
        messages: [
            {
                id: 5,
                senderId: CURRENT_USER_ID,
                content: "N'oubliez pas de déposer vos livrables.",
                type: "text",
                createdAt: "2026-12-02T14:15:00",
                read: true,
                pinned: false,
                reactions: {},
            },
        ],
    },
    {
        id: 4,
        type: "private",
        title: "Jean Rakoto",
        memberIds: [CURRENT_USER_ID, 1],
        unreadCount: 0,
        muted: false,
        lastActivity: "2026-12-01T10:00:00",
        messages: [
            {
                id: 6,
                senderId: CURRENT_USER_ID,
                content: "Pense à envoyer ton travail avant vendredi.",
                type: "text",
                createdAt: "2026-12-01T10:00:00",
                read: true,
                pinned: false,
                reactions: {},
            },
        ],
    },
];

// -----------------------------------------------------
// HELPERS
// -----------------------------------------------------

function getMember(id: number) {
    return members.find((member) => member.id === id);
}

function getFullName(member?: Member) {
    if (!member) return "Utilisateur inconnu";

    return `${member.firstname} ${member.lastname}`;
}

function getInitials(member?: Member) {
    if (!member) return "?";

    return `${member.firstname[0]}${member.lastname[0]}`.toUpperCase();
}

function getConversationTime(date: string) {
    return format(new Date(date), "HH:mm", { locale: fr });
}

function getConversationPreview(conversation: Conversation) {
    const lastMessage = conversation.messages.at(-1);

    if (!lastMessage) return "Aucun message";

    if (lastMessage.type === "file") {
        return `📎 ${lastMessage.fileName}`;
    }

    if (lastMessage.type === "image") {
        return "🖼️ Image";
    }

    return lastMessage.content;
}

function getConversationName(conversation: Conversation) {
    if (conversation.type === "private") {
        const otherMember = conversation.memberIds.find(
            (id) => id !== CURRENT_USER_ID,
        );

        return getFullName(getMember(otherMember ?? 0));
    }

    return conversation.title;
}

// -----------------------------------------------------
// AVATAR
// -----------------------------------------------------

function UserAvatar({
    member,
    size = "md",
    showStatus = false,
}: {
    member?: Member;
    size?: "sm" | "md" | "lg";
    showStatus?: boolean;
}) {
    const sizeClass = {
        sm: "h-8 w-8 text-[10px]",
        md: "h-10 w-10 text-xs",
        lg: "h-12 w-12 text-sm",
    };

    return (
        <div className="relative shrink-0">
            <div
                className={`flex items-center justify-center rounded-full bg-primary/10 font-semibold text-primary ${sizeClass[size]}`}
            >
                {getInitials(member)}
            </div>

            {showStatus && member?.online && (
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-green-500" />
            )}
        </div>
    );
}

// -----------------------------------------------------
// MAIN COMPONENT
// -----------------------------------------------------

export default function WaveActionChat() {
    const [conversations, setConversations] =
        useState<Conversation[]>(initialConversations);

    const [selectedId, setSelectedId] = useState<number>(1);

    const [search, setSearch] = useState("");
    const [messageSearch, setMessageSearch] = useState("");
    const [message, setMessage] = useState("");

    const [filter, setFilter] = useState<
        "all" | "private" | "group" | "unread"
    >("all");

    const [groupDialogOpen, setGroupDialogOpen] = useState(false);
    const [privateDialogOpen, setPrivateDialogOpen] = useState(false);
    const [membersDialogOpen, setMembersDialogOpen] = useState(false);
    const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);

    const [groupName, setGroupName] = useState("");
    const [groupDescription, setGroupDescription] = useState("");
    const [selectedMembers, setSelectedMembers] = useState<number[]>([]);

    const [selectedPrivateMember, setSelectedPrivateMember] =
        useState<string>("");

    const [replyMessage, setReplyMessage] = useState<Message | null>(null);
    const [showSearchMessages, setShowSearchMessages] = useState(false);

    const [attachment, setAttachment] = useState<File | null>(null);

    const [mobileConversationOpen, setMobileConversationOpen] =
        useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const messageEndRef = useRef<HTMLDivElement>(null);

    const selectedConversation = conversations.find(
        (conversation) => conversation.id === selectedId,
    );

    // -------------------------------------------------
    // CONVERSATION FILTERS
    // -------------------------------------------------

    const filteredConversations = useMemo(() => {
        return conversations
            .filter((conversation) => {
                const name = getConversationName(conversation).toLowerCase();

                const matchesSearch = name.includes(search.toLowerCase());

                const matchesFilter =
                    filter === "all" ||
                    (filter === "private" &&
                        conversation.type === "private") ||
                    (filter === "group" &&
                        conversation.type === "group") ||
                    (filter === "unread" && conversation.unreadCount > 0);

                return matchesSearch && matchesFilter;
            })
            .sort(
                (a, b) =>
                    new Date(b.lastActivity).getTime() -
                    new Date(a.lastActivity).getTime(),
            );
    }, [conversations, search, filter]);

    // -------------------------------------------------
    // STATISTICS
    // -------------------------------------------------

    const totalUnread = conversations.reduce(
        (total, conversation) => total + conversation.unreadCount,
        0,
    );

    const totalGroups = conversations.filter(
        (conversation) => conversation.type === "group",
    ).length;

    const totalPrivate = conversations.filter(
        (conversation) => conversation.type === "private",
    ).length;

    // -------------------------------------------------
    // UPDATE CONVERSATION
    // -------------------------------------------------

    function updateConversation(
        conversationId: number,
        updater: (conversation: Conversation) => Conversation,
    ) {
        setConversations((prev) =>
            prev.map((conversation) =>
                conversation.id === conversationId
                    ? updater(conversation)
                    : conversation,
            ),
        );
    }

    function selectConversation(conversation: Conversation) {
        setSelectedId(conversation.id);
        setMobileConversationOpen(true);
        setReplyMessage(null);

        updateConversation(conversation.id, (item) => ({
            ...item,
            unreadCount: 0,
        }));
    }

    // -------------------------------------------------
    // SEND MESSAGE
    // -------------------------------------------------

    function sendMessage() {
        if (!selectedConversation) return;

        const content = message.trim();

        if (!content && !attachment) return;

        const newMessage: Message = {
            id: Date.now(),
            senderId: CURRENT_USER_ID,
            content,
            type: attachment
                ? attachment.type.startsWith("image/")
                    ? "image"
                    : "file"
                : "text",
            fileName: attachment?.name,
            createdAt: new Date().toISOString(),
            read: true,
            pinned: false,
            replyTo: replyMessage?.id,
            reactions: {},
        };

        updateConversation(selectedConversation.id, (conversation) => ({
            ...conversation,
            messages: [...conversation.messages, newMessage],
            lastActivity: newMessage.createdAt,
        }));

        setMessage("");
        setAttachment(null);
        setReplyMessage(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }

        requestAnimationFrame(() => {
            messageEndRef.current?.scrollIntoView({
                behavior: "smooth",
            });
        });
    }

    // -------------------------------------------------
    // MESSAGE ACTIONS
    // -------------------------------------------------

    function toggleReaction(messageId: number, emoji: string) {
        if (!selectedConversation) return;

        updateConversation(selectedConversation.id, (conversation) => ({
            ...conversation,
            messages: conversation.messages.map((item) => {
                if (item.id !== messageId) return item;

                const currentUsers = item.reactions[emoji] ?? [];

                const alreadyReacted = currentUsers.includes(
                    CURRENT_USER_ID,
                );

                return {
                    ...item,
                    reactions: {
                        ...item.reactions,
                        [emoji]: alreadyReacted
                            ? currentUsers.filter(
                                  (id) => id !== CURRENT_USER_ID,
                              )
                            : [...currentUsers, CURRENT_USER_ID],
                    },
                };
            }),
        }));
    }

    function togglePin(messageId: number) {
        if (!selectedConversation) return;

        updateConversation(selectedConversation.id, (conversation) => ({
            ...conversation,
            messages: conversation.messages.map((item) =>
                item.id === messageId
                    ? { ...item, pinned: !item.pinned }
                    : item,
            ),
        }));
    }

    function deleteMessage(messageId: number) {
        if (!selectedConversation) return;

        updateConversation(selectedConversation.id, (conversation) => ({
            ...conversation,
            messages: conversation.messages.filter(
                (item) => item.id !== messageId,
            ),
        }));
    }

    function replyToMessage(item: Message) {
        setReplyMessage(item);

        requestAnimationFrame(() => {
            document.getElementById("chat-message-input")?.focus();
        });
    }

    // -------------------------------------------------
    // CREATE GROUP
    // -------------------------------------------------

    function toggleGroupMember(memberId: number) {
        setSelectedMembers((prev) =>
            prev.includes(memberId)
                ? prev.filter((id) => id !== memberId)
                : [...prev, memberId],
        );
    }

    function createGroup() {
        if (!groupName.trim() || selectedMembers.length === 0) return;

        const now = new Date().toISOString();

        const newConversation: Conversation = {
            id: Date.now(),
            type: "group",
            title: groupName.trim(),
            description: groupDescription.trim(),
            memberIds: [CURRENT_USER_ID, ...selectedMembers],
            messages: [],
            unreadCount: 0,
            muted: false,
            lastActivity: now,
        };

        setConversations((prev) => [newConversation, ...prev]);
        setSelectedId(newConversation.id);

        setGroupName("");
        setGroupDescription("");
        setSelectedMembers([]);
        setGroupDialogOpen(false);
        setMobileConversationOpen(true);
    }

    // -------------------------------------------------
    // CREATE PRIVATE CHAT
    // -------------------------------------------------

    function createPrivateConversation() {
        if (!selectedPrivateMember) return;

        const memberId = Number(selectedPrivateMember);

        const existing = conversations.find(
            (conversation) =>
                conversation.type === "private" &&
                conversation.memberIds.includes(memberId),
        );

        if (existing) {
            setSelectedId(existing.id);
        } else {
            const member = getMember(memberId);

            if (!member) return;

            const newConversation: Conversation = {
                id: Date.now(),
                type: "private",
                title: getFullName(member),
                memberIds: [CURRENT_USER_ID, memberId],
                messages: [],
                unreadCount: 0,
                muted: false,
                lastActivity: new Date().toISOString(),
            };

            setConversations((prev) => [newConversation, ...prev]);
            setSelectedId(newConversation.id);
        }

        setPrivateDialogOpen(false);
        setSelectedPrivateMember("");
        setMobileConversationOpen(true);
    }

    // -------------------------------------------------
    // ADD MEMBER TO GROUP
    // -------------------------------------------------

    function addGroupMember(memberId: number) {
        if (!selectedConversation) return;

        updateConversation(selectedConversation.id, (conversation) => ({
            ...conversation,
            memberIds: conversation.memberIds.includes(memberId)
                ? conversation.memberIds
                : [...conversation.memberIds, memberId],
        }));
    }

    // -------------------------------------------------
    // MUTE CONVERSATION
    // -------------------------------------------------

    function toggleMute() {
        if (!selectedConversation) return;

        updateConversation(selectedConversation.id, (conversation) => ({
            ...conversation,
            muted: !conversation.muted,
        }));
    }

    // -------------------------------------------------
    // EXPORT CONVERSATION
    // -------------------------------------------------

    function exportConversation() {
        if (!selectedConversation) return;

        const lines = selectedConversation.messages.map((item) => {
            const sender = getFullName(getMember(item.senderId));

            return `[${format(
                new Date(item.createdAt),
                "dd/MM/yyyy HH:mm",
            )}] ${sender}: ${item.content || item.fileName || "Pièce jointe"}`;
        });

        const blob = new Blob([lines.join("\n")], {
            type: "text/plain;charset=utf-8",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `conversation-${selectedConversation.id}.txt`;
        link.click();

        URL.revokeObjectURL(url);
    }

    // -------------------------------------------------
    // RENDER
    // -------------------------------------------------

    return (
        <ContainerScrollbar height="75vh">
            <div className="flex h-[72vh] min-h-[520px] flex-col gap-4 pr-2">

                {/* HEADER */}

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <MessagesSquare className="h-5 w-5 text-primary" />
                            <h2 className="text-xl font-semibold">
                                Messagerie de la vague
                            </h2>
                        </div>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Échangez avec les étudiants et les formateurs.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPrivateDialogOpen(true)}
                        >
                            <UserRound className="mr-2 h-4 w-4" />
                            Message privé
                        </Button>

                        <Button
                            size="sm"
                            onClick={() => setGroupDialogOpen(true)}
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Nouveau groupe
                        </Button>
                    </div>
                </div>

                {/* STATISTICS */}

                <div className="grid grid-cols-3 gap-2">
                    <MiniStat
                        icon={<MessageCircle className="h-4 w-4" />}
                        label="Conversations"
                        value={conversations.length}
                    />

                    <MiniStat
                        icon={<Users className="h-4 w-4" />}
                        label="Groupes"
                        value={totalGroups}
                    />

                    <MiniStat
                        icon={<Bell className="h-4 w-4" />}
                        label="Non lus"
                        value={totalUnread}
                    />
                </div>

                {/* CHAT LAYOUT */}

                <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden rounded-xl border lg:grid-cols-[300px_minmax(0,1fr)]">

                    {/* SIDEBAR */}

                    <aside
                        className={`min-h-0 flex-col border-r ${
                            mobileConversationOpen ? "hidden lg:flex" : "flex"
                        }`}
                    >
                        <div className="space-y-3 p-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                <Input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Rechercher..."
                                    className="pl-9"
                                />
                            </div>

                            <div className="flex flex-wrap gap-1">
                                {[
                                    { value: "all", label: "Tout" },
                                    { value: "private", label: "Privés" },
                                    { value: "group", label: "Groupes" },
                                    { value: "unread", label: "Non lus" },
                                ].map((item) => (
                                    <Button
                                        key={item.value}
                                        size="sm"
                                        variant={
                                            filter === item.value
                                                ? "default"
                                                : "ghost"
                                        }
                                        className="h-7 px-2 text-xs"
                                        onClick={() =>
                                            setFilter(item.value as typeof filter)
                                        }
                                    >
                                        {item.label}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        <Separator />

                        <div className="min-h-0 flex-1 overflow-y-auto">
                            {filteredConversations.length === 0 ? (
                                <div className="px-4 py-10 text-center">
                                    <MessageCircle className="mx-auto h-8 w-8 text-muted-foreground" />

                                    <p className="mt-2 text-sm font-medium">
                                        Aucune conversation
                                    </p>

                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Essayez une autre recherche.
                                    </p>
                                </div>
                            ) : (
                                filteredConversations.map((conversation) => {
                                    const isSelected =
                                        conversation.id === selectedId;

                                    const privateMember =
                                        conversation.type === "private"
                                            ? getMember(
                                                  conversation.memberIds.find(
                                                      (id) =>
                                                          id !== CURRENT_USER_ID,
                                                  ) ?? 0,
                                              )
                                            : undefined;

                                    return (
                                        <button
                                            key={conversation.id}
                                            type="button"
                                            onClick={() =>
                                                selectConversation(conversation)
                                            }
                                            className={`flex w-full items-start gap-3 border-b p-3 text-left transition-colors hover:bg-muted/50 ${
                                                isSelected ? "bg-muted" : ""
                                            }`}
                                        >
                                            <div className="relative">
                                                {conversation.type === "group" ? (
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                        <Users className="h-5 w-5" />
                                                    </div>
                                                ) : (
                                                    <UserAvatar
                                                        member={privateMember}
                                                        showStatus
                                                    />
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center justify-between gap-2">
                                                    <p className="truncate text-sm font-semibold">
                                                        {getConversationName(
                                                            conversation,
                                                        )}
                                                    </p>

                                                    <span className="shrink-0 text-[10px] text-muted-foreground">
                                                        {conversation.messages.length
                                                            ? getConversationTime(
                                                                  conversation.lastActivity,
                                                              )
                                                            : ""}
                                                    </span>
                                                </div>

                                                <div className="mt-1 flex items-center justify-between gap-2">
                                                    <p className="truncate text-xs text-muted-foreground">
                                                        {getConversationPreview(
                                                            conversation,
                                                        )}
                                                    </p>

                                                    {conversation.unreadCount > 0 && (
                                                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                                                            {conversation.unreadCount}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mt-1 flex items-center gap-1">
                                                    {conversation.type === "group" ? (
                                                        <span className="text-[10px] text-muted-foreground">
                                                            <Users className="mr-1 inline h-3 w-3" />
                                                            {conversation.memberIds.length} membres
                                                        </span>
                                                    ) : (
                                                        <span className="text-[10px] text-muted-foreground">
                                                            Privé
                                                        </span>
                                                    )}

                                                    {conversation.muted && (
                                                        <BellOff className="h-3 w-3 text-muted-foreground" />
                                                    )}
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </aside>

                    {/* CHAT CONTENT */}

                    <section
                        className={`min-h-0 flex-col ${
                            mobileConversationOpen ? "flex" : "hidden lg:flex"
                        }`}
                    >
                        {!selectedConversation ? (
                            <div className="flex flex-1 flex-col items-center justify-center text-center">
                                <MessagesSquare className="h-12 w-12 text-muted-foreground" />

                                <p className="mt-3 font-medium">
                                    Sélectionnez une conversation
                                </p>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    Vos messages apparaîtront ici.
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* CHAT HEADER */}

                                <div className="flex items-center justify-between gap-2 border-b p-3">
                                    <div className="flex min-w-0 items-center gap-2">
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className="lg:hidden"
                                            onClick={() =>
                                                setMobileConversationOpen(false)
                                            }
                                        >
                                            <ArrowLeft className="h-4 w-4" />
                                        </Button>

                                        {selectedConversation.type === "group" ? (
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                <Users className="h-5 w-5" />
                                            </div>
                                        ) : (
                                            <UserAvatar
                                                member={getMember(
                                                    selectedConversation.memberIds.find(
                                                        (id) =>
                                                            id !== CURRENT_USER_ID,
                                                    ) ?? 0,
                                                )}
                                                showStatus
                                            />
                                        )}

                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold">
                                                {getConversationName(
                                                    selectedConversation,
                                                )}
                                            </p>

                                            <p className="text-xs text-muted-foreground">
                                                {selectedConversation.type === "group"
                                                    ? `${selectedConversation.memberIds.length} membres`
                                                    : getMember(
                                                          selectedConversation.memberIds.find(
                                                              (id) =>
                                                                  id !== CURRENT_USER_ID,
                                                          ) ?? 0,
                                                      )?.online
                                                      ? "En ligne"
                                                      : "Hors ligne"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-1">
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            onClick={() =>
                                                setShowSearchMessages(
                                                    !showSearchMessages,
                                                )
                                            }
                                            title="Rechercher dans les messages"
                                        >
                                            <Search className="h-4 w-4" />
                                        </Button>

                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            onClick={() =>
                                                setDetailsDialogOpen(true)
                                            }
                                            title="Informations"
                                        >
                                            <Info className="h-4 w-4" />
                                        </Button>

                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                >
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>

                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem
                                                    onClick={toggleMute}
                                                >
                                                    {selectedConversation.muted ? (
                                                        <>
                                                            <Bell className="mr-2 h-4 w-4" />
                                                            Activer notifications
                                                        </>
                                                    ) : (
                                                        <>
                                                            <BellOff className="mr-2 h-4 w-4" />
                                                            Mettre en sourdine
                                                        </>
                                                    )}
                                                </DropdownMenuItem>

                                                {selectedConversation.type === "group" && (
                                                    <DropdownMenuItem
                                                        onClick={() =>
                                                            setMembersDialogOpen(true)
                                                        }
                                                    >
                                                        <UserPlus className="mr-2 h-4 w-4" />
                                                        Ajouter un membre
                                                    </DropdownMenuItem>
                                                )}

                                                <DropdownMenuSeparator />

                                                <DropdownMenuItem
                                                    onClick={exportConversation}
                                                >
                                                    <Download className="mr-2 h-4 w-4" />
                                                    Exporter la conversation
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </div>

                                {/* MESSAGE SEARCH */}

                                {showSearchMessages && (
                                    <div className="border-b p-3">
                                        <div className="relative">
                                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                            <Input
                                                value={messageSearch}
                                                onChange={(e) =>
                                                    setMessageSearch(
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Rechercher dans cette conversation..."
                                                className="pl-9"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* PINNED MESSAGES */}

                                {selectedConversation.messages.some(
                                    (item) => item.pinned,
                                ) && (
                                    <div className="border-b bg-muted/30 px-4 py-2">
                                        {selectedConversation.messages
                                            .filter((item) => item.pinned)
                                            .slice(-1)
                                            .map((item) => (
                                                <div
                                                    key={item.id}
                                                    className="flex items-center gap-2 text-xs"
                                                >
                                                    <Pin className="h-3.5 w-3.5 shrink-0 text-primary" />

                                                    <span className="font-medium">
                                                        Message épinglé :
                                                    </span>

                                                    <span className="truncate text-muted-foreground">
                                                        {item.content}
                                                    </span>
                                                </div>
                                            ))}
                                    </div>
                                )}

                                {/* MESSAGES */}

                                <div className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-muted/10 p-4">
                                    {selectedConversation.messages
                                        .filter((item) =>
                                            item.content
                                                .toLowerCase()
                                                .includes(
                                                    messageSearch.toLowerCase(),
                                                ),
                                        )
                                        .map((item) => {
                                            const isMine =
                                                item.senderId === CURRENT_USER_ID;

                                            const sender = getMember(
                                                item.senderId,
                                            );

                                            const repliedMessage =
                                                selectedConversation.messages.find(
                                                    (m) =>
                                                        m.id === item.replyTo,
                                                );

                                            return (
                                                <div
                                                    key={item.id}
                                                    className={`group flex items-end gap-2 ${
                                                        isMine
                                                            ? "justify-end"
                                                            : "justify-start"
                                                    }`}
                                                >
                                                    {!isMine && (
                                                        <UserAvatar
                                                            member={sender}
                                                            size="sm"
                                                        />
                                                    )}

                                                    <div
                                                        className={`max-w-[85%] space-y-1 sm:max-w-[75%] ${
                                                            isMine
                                                                ? "items-end"
                                                                : "items-start"
                                                        }`}
                                                    >
                                                        {!isMine &&
                                                            selectedConversation.type ===
                                                                "group" && (
                                                                <p className="px-2 text-[11px] font-medium text-muted-foreground">
                                                                    {getFullName(
                                                                        sender,
                                                                    )}
                                                                </p>
                                                            )}

                                                        <div
                                                            className={`relative rounded-2xl px-3 py-2 ${
                                                                isMine
                                                                    ? "rounded-br-sm bg-primary text-primary-foreground"
                                                                    : "rounded-bl-sm border bg-card"
                                                            }`}
                                                        >
                                                            {repliedMessage && (
                                                                <div
                                                                    className={`mb-2 rounded-md border-l-2 p-2 text-xs ${
                                                                        isMine
                                                                            ? "border-primary-foreground/50 bg-primary-foreground/10"
                                                                            : "border-primary bg-muted"
                                                                    }`}
                                                                >
                                                                    <p className="font-semibold">
                                                                        Réponse à{" "}
                                                                        {getFullName(
                                                                            getMember(
                                                                                repliedMessage.senderId,
                                                                            ),
                                                                        )}
                                                                    </p>

                                                                    <p className="mt-1 line-clamp-2 opacity-80">
                                                                        {repliedMessage.content}
                                                                    </p>
                                                                </div>
                                                            )}

                                                            {item.type === "file" ? (
                                                                <div className="flex items-center gap-2">
                                                                    <FileText className="h-8 w-8 shrink-0" />

                                                                    <div className="min-w-0">
                                                                        <p className="break-all text-sm font-medium">
                                                                            {item.fileName}
                                                                        </p>

                                                                        <p className="text-[10px] opacity-70">
                                                                            Fichier joint
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            ) : item.type === "image" ? (
                                                                <div className="space-y-1">
                                                                    <div className="flex items-center gap-2">
                                                                        <Image className="h-5 w-5" />
                                                                        <span className="text-sm">
                                                                            {item.fileName}
                                                                        </span>
                                                                    </div>
                                                                    <p className="text-xs opacity-70">
                                                                        Aperçu d'image non disponible dans cette démonstration.
                                                                    </p>
                                                                </div>
                                                            ) : (
                                                                <p className="whitespace-pre-wrap break-words text-sm leading-6">
                                                                    {item.content}
                                                                </p>
                                                            )}

                                                            {item.pinned && (
                                                                <div className="mt-2 flex items-center gap-1 text-[10px] opacity-70">
                                                                    <Pin className="h-3 w-3" />
                                                                    Épinglé
                                                                </div>
                                                            )}
                                                        </div>

                                                        {/* REACTIONS */}

                                                        {Object.entries(
                                                            item.reactions,
                                                        ).some(
                                                            ([, ids]) =>
                                                                ids.length > 0,
                                                        ) && (
                                                            <div className="flex flex-wrap gap-1 px-1">
                                                                {Object.entries(
                                                                    item.reactions,
                                                                )
                                                                    .filter(
                                                                        ([, ids]) =>
                                                                            ids.length > 0,
                                                                    )
                                                                    .map(
                                                                        ([emoji, ids]) => (
                                                                            <button
                                                                                key={emoji}
                                                                                type="button"
                                                                                onClick={() =>
                                                                                    toggleReaction(
                                                                                        item.id,
                                                                                        emoji,
                                                                                    )
                                                                                }
                                                                                className={`rounded-full border px-2 py-0.5 text-xs ${
                                                                                    ids.includes(
                                                                                        CURRENT_USER_ID,
                                                                                    )
                                                                                        ? "border-primary bg-primary/10"
                                                                                        : "bg-background"
                                                                                }`}
                                                                            >
                                                                                {emoji}{" "}
                                                                                {ids.length}
                                                                            </button>
                                                                        ),
                                                                    )}
                                                            </div>
                                                        )}

                                                        <div
                                                            className={`flex items-center gap-2 px-1 text-[10px] text-muted-foreground ${
                                                                isMine
                                                                    ? "justify-end"
                                                                    : "justify-start"
                                                            }`}
                                                        >
                                                            {getConversationTime(
                                                                item.createdAt,
                                                            )}

                                                            {isMine &&
                                                                (item.read ? (
                                                                    <CheckCheck className="h-3 w-3 text-primary" />
                                                                ) : (
                                                                    <Check className="h-3 w-3" />
                                                                ))}
                                                        </div>
                                                    </div>

                                                    {/* MESSAGE ACTIONS */}

                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-7 w-7 shrink-0 opacity-0 group-hover:opacity-100"
                                                            >
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>

                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuItem
                                                                onClick={() =>
                                                                    replyToMessage(
                                                                        item,
                                                                    )
                                                                }
                                                            >
                                                                <Reply className="mr-2 h-4 w-4" />
                                                                Répondre
                                                            </DropdownMenuItem>

                                                            <DropdownMenuItem
                                                                onClick={() =>
                                                                    togglePin(
                                                                        item.id,
                                                                    )
                                                                }
                                                            >
                                                                <Pin className="mr-2 h-4 w-4" />
                                                                {item.pinned
                                                                    ? "Désépingler"
                                                                    : "Épingler"}
                                                            </DropdownMenuItem>

                                                            <DropdownMenuSeparator />

                                                            {["👍", "❤️", "😂", "👏"].map(
                                                                (emoji) => (
                                                                    <DropdownMenuItem
                                                                        key={emoji}
                                                                        onClick={() =>
                                                                            toggleReaction(
                                                                                item.id,
                                                                                emoji,
                                                                            )
                                                                        }
                                                                    >
                                                                        {emoji} Réagir
                                                                    </DropdownMenuItem>
                                                                ),
                                                            )}

                                                            {isMine && (
                                                                <>
                                                                    <DropdownMenuSeparator />

                                                                    <DropdownMenuItem
                                                                        className="text-destructive focus:text-destructive"
                                                                        onClick={() =>
                                                                            deleteMessage(
                                                                                item.id,
                                                                            )
                                                                        }
                                                                    >
                                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                                        Supprimer
                                                                    </DropdownMenuItem>
                                                                </>
                                                            )}
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </div>
                                            );
                                        })}

                                    {selectedConversation.messages.length === 0 && (
                                        <div className="flex h-full flex-col items-center justify-center text-center">
                                            <MessageCircle className="h-10 w-10 text-muted-foreground" />

                                            <p className="mt-3 text-sm font-medium">
                                                Aucun message pour le moment
                                            </p>

                                            <p className="mt-1 text-xs text-muted-foreground">
                                                Envoyez le premier message.
                                            </p>
                                        </div>
                                    )}

                                    <div ref={messageEndRef} />
                                </div>

                                {/* MESSAGE COMPOSER */}

                                <div className="border-t bg-background p-3">
                                    {replyMessage && (
                                        <div className="mb-2 flex items-center justify-between rounded-lg border-l-2 border-primary bg-muted/50 p-2">
                                            <div className="min-w-0">
                                                <p className="text-xs font-semibold">
                                                    Réponse à{" "}
                                                    {getFullName(
                                                        getMember(
                                                            replyMessage.senderId,
                                                        ),
                                                    )}
                                                </p>

                                                <p className="truncate text-xs text-muted-foreground">
                                                    {replyMessage.content}
                                                </p>
                                            </div>

                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    setReplyMessage(null)
                                                }
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    )}

                                    {attachment && (
                                        <div className="mb-2 flex items-center justify-between rounded-lg border bg-muted/40 p-2">
                                            <div className="flex min-w-0 items-center gap-2">
                                                <Paperclip className="h-4 w-4 shrink-0" />

                                                <span className="truncate text-xs">
                                                    {attachment.name}
                                                </span>
                                            </div>

                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                onClick={() =>
                                                    setAttachment(null)
                                                }
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    )}

                                    <div className="flex items-end gap-2">
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            className="hidden"
                                            onChange={(e) =>
                                                setAttachment(
                                                    e.target.files?.[0] ?? null,
                                                )
                                            }
                                        />

                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            title="Joindre un fichier"
                                        >
                                            <Paperclip className="h-5 w-5" />
                                        </Button>

                                        <div className="flex-1">
                                            <Textarea
                                                id="chat-message-input"
                                                value={message}
                                                onChange={(e) =>
                                                    setMessage(e.target.value)
                                                }
                                                onKeyDown={(e) => {
                                                    if (
                                                        e.key === "Enter" &&
                                                        !e.shiftKey
                                                    ) {
                                                        e.preventDefault();
                                                        sendMessage();
                                                    }
                                                }}
                                                placeholder="Écrire un message..."
                                                rows={1}
                                                className="max-h-28 min-h-10 resize-none"
                                            />

                                            <p className="mt-1 text-[10px] text-muted-foreground">
                                                Entrée pour envoyer · Maj + Entrée pour une nouvelle ligne
                                            </p>
                                        </div>

                                        <Button
                                            size="icon"
                                            onClick={sendMessage}
                                            disabled={
                                                !message.trim() && !attachment
                                            }
                                            title="Envoyer"
                                        >
                                            <Send className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </>
                        )}
                    </section>
                </div>

                {/* CREATE GROUP DIALOG */}

                <Dialog
                    open={groupDialogOpen}
                    onOpenChange={setGroupDialogOpen}
                >
                    <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                            <DialogTitle>Créer un groupe</DialogTitle>

                            <DialogDescription>
                                Créez un espace de discussion pour plusieurs membres de la vague.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Nom du groupe *
                                </label>

                                <Input
                                    value={groupName}
                                    onChange={(e) =>
                                        setGroupName(e.target.value)
                                    }
                                    placeholder="Ex : Équipe projet Laravel"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Description
                                </label>

                                <Textarea
                                    value={groupDescription}
                                    onChange={(e) =>
                                        setGroupDescription(e.target.value)
                                    }
                                    placeholder="Objectif de ce groupe..."
                                    rows={2}
                                />
                            </div>

                            <Separator />

                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label className="text-sm font-medium">
                                        Ajouter des membres *
                                    </label>

                                    <Badge variant="secondary">
                                        {selectedMembers.length} sélectionné(s)
                                    </Badge>
                                </div>

                                <div className="max-h-64 space-y-1 overflow-y-auto rounded-lg border p-2">
                                    {members
                                        .filter(
                                            (member) =>
                                                member.id !== CURRENT_USER_ID,
                                        )
                                        .map((member) => (
                                            <label
                                                key={member.id}
                                                className="flex cursor-pointer items-center gap-3 rounded-md p-2 hover:bg-muted/50"
                                            >
                                                <Checkbox
                                                    checked={selectedMembers.includes(
                                                        member.id,
                                                    )}
                                                    onCheckedChange={() =>
                                                        toggleGroupMember(
                                                            member.id,
                                                        )
                                                    }
                                                />

                                                <UserAvatar
                                                    member={member}
                                                    size="sm"
                                                    showStatus
                                                />

                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-medium">
                                                        {getFullName(member)}
                                                    </p>

                                                    <p className="text-xs text-muted-foreground">
                                                        {member.role === "formateur"
                                                            ? "Formateur"
                                                            : "Étudiant"}
                                                    </p>
                                                </div>
                                            </label>
                                        ))}
                                </div>
                            </div>
                        </div>

                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => setGroupDialogOpen(false)}
                            >
                                Annuler
                            </Button>

                            <Button
                                onClick={createGroup}
                                disabled={
                                    !groupName.trim() ||
                                    selectedMembers.length === 0
                                }
                            >
                                <Users className="mr-2 h-4 w-4" />
                                Créer le groupe
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* PRIVATE CHAT DIALOG */}

                <Dialog
                    open={privateDialogOpen}
                    onOpenChange={setPrivateDialogOpen}
                >
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Nouveau message privé</DialogTitle>

                            <DialogDescription>
                                Sélectionnez un étudiant ou un formateur pour démarrer une conversation.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-3">
                            <label className="text-sm font-medium">
                                Destinataire
                            </label>

                            <Select
                                value={selectedPrivateMember}
                                onValueChange={setSelectedPrivateMember}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Choisir un membre" />
                                </SelectTrigger>

                                <SelectContent>
                                    {members
                                        .filter(
                                            (member) =>
                                                member.id !== CURRENT_USER_ID,
                                        )
                                        .map((member) => (
                                            <SelectItem
                                                key={member.id}
                                                value={String(member.id)}
                                            >
                                                {getFullName(member)} —{" "}
                                                {member.role === "formateur"
                                                    ? "Formateur"
                                                    : "Étudiant"}
                                            </SelectItem>
                                        ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() =>
                                    setPrivateDialogOpen(false)
                                }
                            >
                                Annuler
                            </Button>

                            <Button
                                onClick={createPrivateConversation}
                                disabled={!selectedPrivateMember}
                            >
                                <MessageCircle className="mr-2 h-4 w-4" />
                                Démarrer
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* GROUP MEMBERS DIALOG */}

                <Dialog
                    open={membersDialogOpen}
                    onOpenChange={setMembersDialogOpen}
                >
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Membres du groupe</DialogTitle>

                            <DialogDescription>
                                Consultez les membres et ajoutez des participants.
                            </DialogDescription>
                        </DialogHeader>

                        {selectedConversation && (
                            <div className="space-y-3">
                                <div className="max-h-64 space-y-2 overflow-y-auto">
                                    {selectedConversation.memberIds.map(
                                        (id) => {
                                            const member = getMember(id);

                                            return (
                                                <div
                                                    key={id}
                                                    className="flex items-center gap-3 rounded-lg border p-2"
                                                >
                                                    <UserAvatar
                                                        member={member}
                                                        size="sm"
                                                        showStatus
                                                    />

                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-sm font-medium">
                                                            {getFullName(member)}
                                                        </p>

                                                        <p className="text-xs text-muted-foreground">
                                                            {member?.role === "formateur"
                                                                ? "Formateur"
                                                                : "Étudiant"}
                                                        </p>
                                                    </div>

                                                    {id === CURRENT_USER_ID && (
                                                        <Badge variant="secondary">
                                                            Vous
                                                        </Badge>
                                                    )}
                                                </div>
                                            );
                                        },
                                    )}
                                </div>

                                <Separator />

                                <p className="text-sm font-medium">
                                    Ajouter un participant
                                </p>

                                {members
                                    .filter(
                                        (member) =>
                                            !selectedConversation.memberIds.includes(
                                                member.id,
                                            ),
                                    )
                                    .map((member) => (
                                        <div
                                            key={member.id}
                                            className="flex items-center gap-3"
                                        >
                                            <UserAvatar
                                                member={member}
                                                size="sm"
                                            />

                                            <p className="flex-1 text-sm">
                                                {getFullName(member)}
                                            </p>

                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() =>
                                                    addGroupMember(member.id)
                                                }
                                            >
                                                <Plus className="mr-1 h-3 w-3" />
                                                Ajouter
                                            </Button>
                                        </div>
                                    ))}
                            </div>
                        )}

                        <DialogFooter>
                            <Button
                                onClick={() =>
                                    setMembersDialogOpen(false)
                                }
                            >
                                Fermer
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* CONVERSATION DETAILS */}

                <Dialog
                    open={detailsDialogOpen}
                    onOpenChange={setDetailsDialogOpen}
                >
                    <DialogContent className="sm:max-w-md">
                        {selectedConversation && (
                            <>
                                <DialogHeader>
                                    <DialogTitle>
                                        Informations de conversation
                                    </DialogTitle>

                                    <DialogDescription>
                                        Détails et paramètres de cet espace de discussion.
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            {selectedConversation.type === "group" ? (
                                                <Users className="h-6 w-6" />
                                            ) : (
                                                <UserRound className="h-6 w-6" />
                                            )}
                                        </div>

                                        <div>
                                            <p className="font-semibold">
                                                {getConversationName(
                                                    selectedConversation,
                                                )}
                                            </p>

                                            <p className="text-xs text-muted-foreground">
                                                {selectedConversation.type === "group"
                                                    ? "Conversation de groupe"
                                                    : "Conversation privée"}
                                            </p>
                                        </div>
                                    </div>

                                    {selectedConversation.description && (
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground">
                                                DESCRIPTION
                                            </p>

                                            <p className="mt-1 text-sm">
                                                {selectedConversation.description}
                                            </p>
                                        </div>
                                    )}

                                    <Separator />

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="rounded-lg border p-3">
                                            <p className="text-xs text-muted-foreground">
                                                Membres
                                            </p>

                                            <p className="mt-1 text-xl font-bold">
                                                {selectedConversation.memberIds.length}
                                            </p>
                                        </div>

                                        <div className="rounded-lg border p-3">
                                            <p className="text-xs text-muted-foreground">
                                                Messages
                                            </p>

                                            <p className="mt-1 text-xl font-bold">
                                                {selectedConversation.messages.length}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium">
                                                Notifications
                                            </p>

                                            <p className="text-xs text-muted-foreground">
                                                {selectedConversation.muted
                                                    ? "Désactivées"
                                                    : "Activées"}
                                            </p>
                                        </div>

                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={toggleMute}
                                        >
                                            {selectedConversation.muted ? (
                                                <>
                                                    <Bell className="mr-2 h-4 w-4" />
                                                    Activer
                                                </>
                                            ) : (
                                                <>
                                                    <BellOff className="mr-2 h-4 w-4" />
                                                    Désactiver
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </div>

                                <DialogFooter>
                                    <Button
                                        onClick={() =>
                                            setDetailsDialogOpen(false)
                                        }
                                    >
                                        Fermer
                                    </Button>
                                </DialogFooter>
                            </>
                        )}
                    </DialogContent>
                </Dialog>
            </div>
        </ContainerScrollbar>
    );
}

// -----------------------------------------------------
// MINI STAT
// -----------------------------------------------------

function MiniStat({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    value: number;
}) {
    return (
        <div className="flex items-center gap-3 rounded-lg border bg-card p-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                {icon}
            </div>

            <div className="min-w-0">
                <p className="text-lg font-bold tabular-nums">{value}</p>
                <p className="truncate text-[11px] text-muted-foreground">
                    {label}
                </p>
            </div>
        </div>
    );
}
