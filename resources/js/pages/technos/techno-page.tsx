
import AppContainer from "@/components/app-container";
import { Head } from "@inertiajs/react";
import TechnoCreate from "./components/techno-create";
import TechnoList from "./components/techno-list";
import { Student, Techno } from "./types/type";



interface Props {
    technos: Techno[];
    students: Student[];
    isAdmin: boolean;
}

export default function TechnoPage({
    technos,
    students,
    isAdmin,
}: Props) {

    return (
        <AppContainer>
            <Head title="Technologies" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Technologies
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Gérez les technologies et outils utilisés dans vos projets.
                        </p>
                    </div>

                    <TechnoCreate
                        students={students}
                        isAdmin={isAdmin}
                    />
                </div>

                <TechnoList technos={technos} />
            </div>
        </AppContainer>
    );
}

TechnoPage.layout = {
    breadcrumbs: [
        {
            title: "Technologies",
            href: "",
        },
    ],
};
