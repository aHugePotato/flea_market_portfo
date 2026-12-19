"use server"

import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { getValidUserOrRedirect } from "@/utils/helpers";

export async function deleteAccountAction(): Promise<void> {
    const user = await getValidUserOrRedirect(await auth());
    await prisma.user.delete({ where: { id: user.id } });
}
