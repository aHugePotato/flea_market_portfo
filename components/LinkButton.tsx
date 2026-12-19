import ButtonBase, { ButtonBaseProps } from "@mui/material/ButtonBase";
import { useRouter } from "next/navigation";
import { NothingButtonBase } from "./CustomMuiComponents";


export default function linkButton({ href, ...otherProps }: ButtonBaseProps & { href: string }) {
    const router = useRouter()
    return <NothingButtonBase {...otherProps} onClick={(e) => {
        if (e.ctrlKey || e.metaKey)
            window.open(href, "_blank", "noopener,noreferrer")
        else router.push(href)
    }} />
}