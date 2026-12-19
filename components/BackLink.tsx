"use client";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import Link from "next/link";
import { ComponentProps, MouseEvent, ReactNode } from "react";
import { useRouter } from "next/navigation";
import canGoBackTo from "@/lib/canGoBackTo";

type BackLinkProps = Omit<ComponentProps<typeof Link>, "onClick"> & {
    children?: ReactNode;
    onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
    hideLabel?: boolean;
};

export default function BackLink({ href, children = "戻る", hideLabel = false, onClick, style, ...props }: BackLinkProps) {
    const router = useRouter();

    function handleClick(event: MouseEvent<HTMLAnchorElement>) {
        onClick?.(event);
        if (event.defaultPrevented) return;

        if (typeof href === "string" && canGoBackTo(href)) {
            event.preventDefault();
            router.back();
        }
    }

    return (
        <Link
            href={href}
            onClick={handleClick}
            {...props}
            style={{ display: "inline-flex", alignItems: "center", ...style }}
        >
            <ChevronLeftIcon sx={{ fontSize: "1.5em", flexShrink: 0}} />
            {!hideLabel && children}
        </Link>
    );
}
