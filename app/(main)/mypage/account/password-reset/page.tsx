import { auth } from "@/auth";
import { getValidUserOrRedirect } from "@/utils/helpers";
import { connection } from "next/server";
import PasswordResetForm from "./Form";

export const instant = false;

export default async function PasswordResetPage() {
    await connection();
    await getValidUserOrRedirect(await auth());

    return <PasswordResetForm />;
}
