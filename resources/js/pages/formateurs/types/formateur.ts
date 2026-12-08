import { PaginationLink } from "@/pages/waves/wave-page";

export interface Formateur {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    phone: string | null;
    created_at: string;
}

export type FormateurWithPagination = {
    data: Formateur[];
    links: {
        first: string | null;
        last: string | null;
        prev: string | null;
        next: string | null;
    };
    meta: {
        current_page: number;
        from: number | null;
        last_page: number;
        links: PaginationLink[];
        path: string;
        per_page: number;
        to: number | null;
        total: number;
    };
};