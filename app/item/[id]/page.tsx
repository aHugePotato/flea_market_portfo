import Box from "@mui/material/Box";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function ({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    let awaitedParams = await params
    if (!awaitedParams.id)
        notFound()
    let thisItem = await prisma.item.findUnique({
        where: { id: awaitedParams.id },
        include: { item_img: true }
    })
    if (!thisItem)
        notFound()
    thisItem?.item_img.sort((a, b) => a.order - b.order)

    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            py: "50px", px: { xs: "10px", sm: "50px" }
        }}>
            <Box sx={{
                width: "1000px", display: "grid", height: "fit-content",
                gridTemplateAreas: { xs: '"a a" "b b" "c c"', md: '"a b" "c b"', },
                gridTemplateColumns: "1fr 400px",
            }}>
                <Box sx={{ gridArea: "a" }}>

                </Box>
                <Box sx={{ gridArea: "b" }}>b</Box>
                <Box sx={{ gridArea: "c" }}>c</Box>
            </Box>
        </Box>
    )
}