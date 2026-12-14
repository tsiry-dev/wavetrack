export type StudentStatus = "actif" | "en_difficulte" | "abandonne";

export const StatusType = {
    ACTIF: 'actif',
    EN_DIFFICULTE: 'en_difficulte',
    ABANDONNE: 'abandonne'
} as const;


export type Student = {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    image: string;
    status: StudentStatus;
    average: number;
    attendance: number;
    projects: number;
};


// const initialStudents: Student[] = [
//     {
//         id: 1,
//         firstname: "Jean",
//         lastname: "Rakoto",
//         email: "jean@example.com",
//         phone: "+261 34 12 345 67",
//         avatar: "JR",
//         status: "actif",
//         average: 18.5,
//         attendance: 98,
//         projects: 5,
//     }
// ];