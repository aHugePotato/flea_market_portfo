"use server"

import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { getValidUserOrRedirect } from "@/utils/helpers";
import * as bcrypt from "bcrypt-ts";
import { redirect } from "next/navigation";
import { z } from "zod";

const passwordResetSchema = z.object({
    currentPassword: z.string().max(512),
    newPassword: z.string().min(6).max(512),
})

export default async function passwordResetAction(
    _previousState: string | null,
    formData: FormData,
): Promise<string | null> {
    const user = await getValidUserOrRedirect(await auth());
    const parsed = passwordResetSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return "入力内容を確認してください。"

    if (user.pwd_hash && !(await bcrypt.compare(parsed.data.currentPassword, user.pwd_hash))) {
        return "現在のパスワードが正しくありません。"
    }

    const pwd_hash = await bcrypt.hash(parsed.data.newPassword, 10);
    await prisma.user.update({
        where: { id: user.id },
        data: { pwd_hash },
    });

    redirect("/mypage/account/password-reset/success");
}
