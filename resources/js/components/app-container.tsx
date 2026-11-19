import { ReactNode } from "react"

type AppContainerProps = {
    children: ReactNode;
}

export default function AppContainer({ children }: AppContainerProps) {
     return   <div className="relative flex h-[90vh] flex-col p-4">
       { children }
   </div>
}