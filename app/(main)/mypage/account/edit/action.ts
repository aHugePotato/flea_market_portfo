"use server";

import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { getValidUserOrRedirect } from "@/utils/helpers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const accountSchema = z.object({
    name: z.string().trim().min(1).max(64),
    description: z.preprocess(
        (value) => typeof value === "string" && value.trim() === "" ? null : value,
        z.string().trim().max(256).nullable(),
    ),
    profilePictureObjectId: z.preprocess(
        (value) => value === "" ? null : value,
        z.string().max(1024).nullable(),
    ),
});

type UpdateAccountState = { error: string } | null;

export default async function updateAccountAction(
    _previousState: UpdateAccountState,
    formData: FormData,
): Promise<UpdateAccountState> {
    const user = await getValidUserOrRedirect(await auth());
    const parsed = accountSchema.safeParse({
        name: formData.get("name"),
        description: formData.get("description"),
        profilePictureObjectId: formData.get("profilePictureObjectId"),
    });
    if (!parsed.success) return { error: "入力内容を確認してください。" }

    await prisma.user.update({
        where: { id: user.id },
        data: {
            name: parsed.data.name,
            description: parsed.data.description,
            prof_pic_oid: parsed.data.profilePictureObjectId,
        },
    });

    revalidatePath("/mypage/account","layout");
    revalidatePath(`/user/${user.id}`);
    redirect("/mypage/account");
}
