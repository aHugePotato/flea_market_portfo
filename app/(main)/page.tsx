import prisma from "@/lib/prisma";
import Box from "@mui/material/Box";
import Image from 'next/image'
import NLink from "@/components/NLink"
import Pagination from "@/components/Pagination";
import Typography from "@mui/material/Typography";
import ItemCard from "@/components/ItemCard";

export const instant = false

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const awaitedSearchParams = await searchParams
  const curPage: number = Number(awaitedSearchParams.page || 1)
  let pageCount = await prisma.item.count()
  pageCount = pageCount % 24 ? pageCount / 24 + 1 : pageCount / 24

  let items = await prisma.item.findMany({
    skip: (curPage - 1) * 24,
    take: 24,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      item_img: {
        orderBy: { order: "asc" },
        take: 1
      }
    }
  })

  return (
    <>
      <Box sx={{
        minHeight: "100%", py: "50px", px: { xs: "10px", sm: "50px" },
        display: "flex", justifyContent: "center", minWidth: 0,
      }}>
        <Box sx={{
          minHeight: "100%", display: "grid", gridTemplateRows: "1fr auto", "--item-size": "225px",
          width: { xs: "100%", md: "calc( (var(--item-size) + 2px) * 4 + 10px * (4 - 1))" },
        }}>
          <Box sx={{

          }}>
            <Box sx={{
              display: "grid", gridTemplateColumns: { xs: "repeat(2,1fr)", md: "repeat(auto-fill,var(--item-size))" },
              gap: "10px", justifyContent: "center"
            }}>
              <Typography component="h1" variant="h5"
                sx={{ fontWeight: "bold", mt: 0, mb: "0.5em", gridArea: "1 / 1 / 2 / -1" }}>
                新着商品
              </Typography>
              {items.map((a) => {
                let imgUrl = a.item_img.length ? process.env.R2_URL! + a.item_img[0].object_id : "/img/no_image.jpg"
                return (<ItemCard title={a.name} imgUrl={imgUrl} linkUrlPath={`/item/${a.id}`}
                  imageSizes="(min-width: 600px) 225px, 50vw"
                  sx={{ width: { xs: "100%", md: "var(--item-size)" } }} key={a.id} />)
              })}
            </Box>
          </Box>
          <Box sx={{ mt: "20ppx", display: "flex", justifyContent: "center" }}>
            <Pagination color="primary" count={pageCount} page={curPage} basePath={"/"} />
          </Box>
        </Box>
      </Box>
    </>

  )
}
