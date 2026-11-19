import AppContainer from "@/components/app-container";
import { Head } from "@inertiajs/react";

export default function PresentationList() {
    return <AppContainer>
         <Head title="Présentation"/>
         PRESENTATION...
    </AppContainer>
}

PresentationList.layout = {
    breadcrumbs: [
        {
            title: 'Présentations',
            href: '',
        },
    ],
};