export interface Student {
    id: number;
    firstname: string;
    lastname: string;
}

export interface Techno {
    id: number;
    student_id: number;
    title: string;
    description: string;
    logo: string;
    slug: string;
}