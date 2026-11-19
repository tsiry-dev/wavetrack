import { ReactNode } from "react"

type HeadActionProps = {
    children: ReactNode;
}

export default function HeadActions({ children }: HeadActionProps) {
    return <div className="mb-5 flex items-center justify-between">
      { children }
    </div>
}