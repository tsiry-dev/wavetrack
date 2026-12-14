import { StatusType } from "../types/student";

export const filters = [
    { label: "Tous", value: "all" },
    { label: "Actifs", value: StatusType.ACTIF },
    { label: "En difficulté", value: StatusType.EN_DIFFICULTE },
    { label: "Abandonnés", value: StatusType.ABANDONNE },
];

