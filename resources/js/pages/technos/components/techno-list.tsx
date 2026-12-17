import { useState } from "react";
import { Search, Code2 } from "lucide-react";

import { Input } from "@/components/ui/input";

import { Techno } from "../types/type";
import TechnoEdit from "./techno-edit";
import TechnoItem from "./techno-item";

interface Props {
    technos: Techno[];
}

export default function TechnoList({ technos = [] }: Props) {
    const [search, setSearch] = useState("");
    const [editingTechno, setEditingTechno] = useState<Techno | null>(null);

    const filteredTechnos = technos.filter((techno) =>
        techno.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-5">
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                    placeholder="Rechercher une technologie..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                />
            </div>

            {filteredTechnos.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredTechnos.map((techno) => (
                        <TechnoItem
                            key={techno.id}
                            techno={techno}
                            setEditingTechno={setEditingTechno}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
                    <Code2 className="mb-3 size-10 text-muted-foreground" />

                    <h3 className="font-semibold">
                        Aucune technologie trouvée
                    </h3>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Aucune technologie ne correspond à votre recherche.
                    </p>
                </div>
            )}

            <TechnoEdit
                techno={editingTechno}
                onClose={() => setEditingTechno(null)}
            />
        </div>
    );
}