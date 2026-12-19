import { auth } from "@/auth";
import { getValidUserOrRedirect } from "@/utils/helpers";
import { connection } from "next/server";
import DeleteClient from "./DeleteClient";

export const instant = false;

export default async function DeleteAccountPage() {
    await connection();
    await getValidUserOrRedirect(await auth());

    return <DeleteClient />;
}
