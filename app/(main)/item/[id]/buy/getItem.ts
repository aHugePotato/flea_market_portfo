import prisma from "@/lib/prisma"

export default async function getItem(id:string){
    return await prisma.item.findUnique({
        where: { id: id },
        include: {
            item_img: { orderBy: { order: "asc" } },
            user: {
                select: {
                    name: true,
                    id: true,
                    prof_pic_oid: true
                }
            },
            category: true,
            item_condition: true,
            _count: {
                select: {
                    item_like: true
                },
            }
        }
    })
}

export type itemQueryResultType = Awaited<ReturnType<typeof getItem>>