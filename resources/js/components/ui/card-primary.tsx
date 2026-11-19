import { ReactNode } from "react"

type CardPrimaryProps = {
    children: ReactNode;
}

export default function CardPrimary({ children }: CardPrimaryProps) {
    return <div className="flex flex-col gap-4 rounded-xl border hover:border-white bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
       { children }
    </div>
}