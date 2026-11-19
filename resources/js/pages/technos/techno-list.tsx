import AppContainer from "@/components/app-container";
import { Head } from "@inertiajs/react";

export default function TechnoList() {
    return <AppContainer>
        <Head title="Technologies"/>

        TECHNO ...
    </AppContainer>
}

TechnoList.layout = {
    breadcrumbs: [
        {
            title: 'Technologies',
            href: '',
        },
    ],
};