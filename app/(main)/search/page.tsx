import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { connection } from "next/server";
import { item_status } from "@/generated/prisma/enums";
import type { Prisma } from "@/generated/prisma/client";
import z from "zod";
import SearchClient from "./SearchClient";
import { getValidUser } from "@/utils/helpers";

export const instant = false

const integerString = z.string().trim().min(1).regex(/^-?\d+$/).transform(Number)
const optionalInteger = integerString.optional()
const sortSchema = z.enum(["latest", "price_asc", "price_desc", "likes"])
const searchParamsSchema = z.object({
    page: optionalInteger,
    keyword: z.string().trim().optional(),
    category: optionalInteger,
    min_price: optionalInteger,
    max_price: optionalInteger,
    conditon: z.preprocess(
        (value) => value === undefined ? [] : Array.isArray(value) ? value : [value],
        z.array(integerString).catch([]),
    ).default([]),
    sort: sortSchema.default("latest"),
})

export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    await connection()
    const thisUser = await getValidUser(await auth())
    const parsedSearchParams = searchParamsSchema.parse(awaitedSearchParams)
    const curPage = Math.max(1, parsedSearchParams.page ?? 1)
    const { keyword, category, conditon: conditions, min_price: minPrice, max_price: maxPrice, sort } = parsedSearchParams

    const where: Prisma.itemWhereInput = {
        status: item_status.listed,
        ...(keyword ? {
            OR: [{ name: { contains: keyword, mode: "insensitive" } },
            { description: { contains: keyword, mode: "insensitive" } }
            ]
        } : {}),
        ...(category !== undefined ? { category_id: category } : {}),
        ...(conditions.length ? { conditon_id: { in: conditions } } : {}),
        ...((minPrice !== undefined || maxPrice !== undefined) ? {
            price: {
                ...(minPrice !== undefined ? { gte: minPrice } : {}),
                ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
            },
        } : {}),
    }

    const orderBy = sort === "price_asc"
        ? { price: "asc" as const }
        : sort === "price_desc"
            ? { price: "desc" as const }
            : sort === "likes"
                ? { item_like: { _count: "desc" as const } }
                : { createdAt: "desc" as const }
    const select = {
        id: true,
        name: true,
        price: true,
        item_img: {
            orderBy: { order: "asc" },
            take: 1,
        },
        ...(thisUser?.id
            ? { item_like: { where: { user_id: thisUser.id }, take: 1 } }
            : {}),
    } satisfies Prisma.itemFindManyArgs["select"]
    const query = {
        skip: (curPage - 1) * 24,
        take: 24,
        orderBy,
        where,
        select,
    } satisfies Prisma.itemFindManyArgs
    const [itemCount, items, categories, itemConditions] = await Promise.all([
        prisma.item.count({ where }),
        prisma.item.findMany(query),
        prisma.category.findMany({
            orderBy: { id: "asc" },
            select: { id: true, name: true },
        }),
        prisma.item_condition.findMany({
            orderBy: { order: "asc" },
            select: { id: true, name: true },
        }),
    ])
    const pageCount = Math.ceil(itemCount / 24)
    const searchItems = items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        imgUrl: item.item_img.length
            ? process.env.R2_URL! + item.item_img[0].object_id
            : "/img/no_image.jpg",
        userLikeId: item.item_like?.[0]?.id ?? "",
    }))

    return (
        <SearchClient
            items={searchItems}
            categories={categories}
            itemConditions={itemConditions}
            category={category}
            minPrice={minPrice}
            maxPrice={maxPrice}
            conditions={conditions}
            sort={sort}
            pageCount={pageCount}
            currentPage={curPage}
            query={awaitedSearchParams}
        />
    )
}
