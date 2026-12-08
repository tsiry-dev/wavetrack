
import { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/utils";

type ScrollContainerProps = {
    children: ReactNode;
    className?: string;

    // Dimensions
    height?: string;
    maxHeight?: string;
    minHeight?: string;

    // Scroll
    direction?: "vertical" | "horizontal" | "both";
    scrollbarSize?: number;
    scrollbarThumb?: string;
    scrollbarTrack?: string;

    // Espacement
    gap?: number;
};

export default function ContainerScrollbar({
    children,
    className,
    height,
    maxHeight = "calc(100vh - 7rem)",
    minHeight,
    direction = "vertical",
    scrollbarSize = 6,
    scrollbarThumb = "#cbd5e1",
    scrollbarTrack = "transparent",
    gap = 5,
}: ScrollContainerProps) {
    const styles: CSSProperties = {
        height,
        maxHeight,
        minHeight,
        gap: `${gap * 0.25}rem`,
        scrollbarWidth: "thin",
        scrollbarColor: `${scrollbarThumb} ${scrollbarTrack}`,
        "--scrollbar-size": `${scrollbarSize}px`,
        "--scrollbar-thumb": scrollbarThumb,
        "--scrollbar-track": scrollbarTrack,
    } as CSSProperties;

    return (
        <div
            style={styles}
            className={cn(
                "flex flex-col overflow-auto pr-2",
                direction === "vertical" && "overflow-x-hidden",
                direction === "horizontal" && "flex-row overflow-y-hidden",
                className
            )}
        >
            <style>
                {`
                    .custom-scrollbar::-webkit-scrollbar {
                        width: var(--scrollbar-size);
                        height: var(--scrollbar-size);
                    }

                    .custom-scrollbar::-webkit-scrollbar-track {
                        background: var(--scrollbar-track);
                    }

                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: var(--scrollbar-thumb);
                        border-radius: 9999px;
                    }

                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        filter: brightness(0.85);
                    }
                `}
            </style>

            {children}
        </div>
    );
}
