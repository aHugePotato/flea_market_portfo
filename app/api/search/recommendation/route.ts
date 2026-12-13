import prisma from "@/lib/prisma"

export async function GET(request: Request) {
    const keyword = new URL(request.url).searchParams.get("keyword")?.trim()

    if (!keyword) {
        return Response.json({ results: [] })
    }

    const categories = await prisma.category.findMany({
        where: {
            name: {
                contains: keyword,
                mode: "insensitive",
            },
        },
        orderBy: { id: "asc" },
        select: { id: true, name: true },
    })

    return Response.json({
        results: categories.splice(0,8).map(({ id, name }) => ({
            category: {
                id,
                name
            },
        })),
    })
}
