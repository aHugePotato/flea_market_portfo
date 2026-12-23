"use server"

import { auth } from "@/auth"
import prisma from "@/lib/prisma"
import { getValidUserOrRedirect } from "@/utils/helpers"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

const itemSchema = z.object({
    name: z.string().trim().min(1).max(256),
    description: z.preprocess(
        (value) => value === "" ? null : value,
        z.string().trim().max(2048).nullable(),
    ),
    category: z.coerce.number().int(),
    condition: z.coerce.number().int(),
    price: z.coerce.number().int().min(0).max(99999999),
    shipping_fee: z.coerce.number().int().min(0).max(99999999).default(0),
    images: z.array(z.string().min(1).max(64)).max(10).optional(),
})

type CreateItemState = { error: string } | null

export default async function createItemAction(
    _previousState: CreateItemState,
    formData: FormData,
): Promise<CreateItemState> {
    const userId = (await getValidUserOrRedirect(await auth())).id
    const fields = Object.fromEntries(
        [...formData.entries()].filter(([key]) => key !== "image"),
    )
    const parsed = itemSchema.safeParse({
        ...fields,
        images: formData.getAll("image"),
    })

    if (!parsed.success)
        return { error: "入力内容を確認してください。" }

    const { name, description, category, condition, price, shipping_fee, images } = parsed.data
    const [itemCondition, itemCategory] = await Promise.all([
        prisma.item_condition.findUnique({ where: { id: condition }, select: { id: true } }),
        prisma.category.findUnique({ where: { id: category }, select: { id: true } }),
    ])

    if (!itemCondition || !itemCategory)
        return { error: "カテゴリーまたは商品の状態が無効です。" }

    await prisma.item.create({
        data: {
            id: crypto.randomUUID(),
            name,
            description,
            conditon_id: condition,
            category_id: category,
            price,
            shipping_fee,
            user_id: userId,
            ...(images ? {
                item_img: {
                    create: images.map((object_id, order) => ({ object_id, order })),
                }
            } : {}),
        }
    }
    )

    revalidatePath("/mypage/published", "layout")
    revalidatePath("/", "page")
    redirect("/mypage/published/add/success")
}
