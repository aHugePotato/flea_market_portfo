import prisma from "@/lib/prisma";
import Box from "@mui/material/Box";
import Image from 'next/image'
import NLink from "@/components/NLink"
import Pagination from "@/components/Pagination";
import Typography from "@mui/material/Typography";
import ItemCardWithFav from "@/components/ItemCardWithFav";
import { connection } from "next/server";
import { auth } from "@/auth";
import { item_status } from "@/generated/prisma/enums";
import { getValidUser } from "@/utils/helpers";

export const instant = false

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const awaitedSearchParams = await searchParams
  const curPage: number = Number(awaitedSearchParams.page || 1), perPage = 24
  await connection()
  const thisUser = await getValidUser(await auth())

  let query: {
    skip: number,
    take: number,
    orderBy: { createdAt: "desc" | "asc" },
    where: { status: item_status },
    select: {
      id: boolean,
      name: boolean,
      price: boolean,
      item_img: {
        orderBy: { order: "desc" | "asc" },
        take: number
      },
      item_like?: { where: { user_id: string }, take: number }
    }
  }
  query = {
    skip: (curPage - 1) * perPage,
    take: perPage,
    orderBy: { createdAt: "desc" },
    where: { status: item_status.listed },
    select: {
      id: true,
      name: true,
      price: true,
      item_img: {
        orderBy: { order: "asc" },
        take: 1
      },
    }
  }
  if (thisUser)
    query.select.item_like = { where: { user_id: thisUser!.id! }, take: 1 }
  const [itemCount, items] = await Promise.all([
    prisma.item.count({ where: { status: item_status.listed } }),
    prisma.item.findMany(query),
  ])
  const pageCount = Math.ceil(itemCount / perPage)

  return (
    <>
      <Box sx={{
        minHeight: "100%", pt: "30px", pb: "50px", px: { xs: "10px", sm: "50px" },
        display: "flex", justifyContent: "center", minWidth: 0,
      }}>
        <Box sx={{
          minHeight: "100%", display: "grid", gridTemplateRows: "auto 1fr auto", "--item-size": "210px",
          width: { xs: "100%", md: "960px" },
        }}>
          <Typography component="h1" variant="h6"
            sx={{ mt: 0, mb: "0.5em", gridArea: "1 / 1 / 2 / -1" }}>
            おすすめ
          </Typography>
          <Box sx={{
            mt:"10px", display: "grid", gridTemplateColumns: !items.length ? null : {
              xs: "repeat(2,1fr)", sm: "repeat(3,1fr)", md: "repeat(auto-fill,minmax(var(--item-size), 1fr))"
            },
            height: "fit-content", gap: { xs: "10px", md: "18px" }, justifyContent: items.length ? "center" : null,
          }}>
            {items.length ?
              items.map((a) => {
                let imgUrl = a.item_img.length ? process.env.R2_URL! + a.item_img[0].object_id : "/img/no_image.jpg"
                return (<ItemCardWithFav title={a.name} price={a.price} imgUrl={imgUrl} linkUrlPath={`/item/${a.id}`}
                  imageSizes="(min-width: 600px) 210px, 50vw"
                  itemId={a.id} userLikeId={a.item_like?.length ? a.item_like[0].id : ""}
                  sx={{ width: { xs: "100%" } }} key={a.id} />
                )
              })
              :
              <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gridArea: "1/1/2/-1" }}>
                <Typography sx={{ color: "grey", py: "200px" }}>商品がありません。</Typography>
              </Box>
            }
          </Box>

          <Box sx={{ pt: "30px", pb: "50px", display: "flex", justifyContent: "center" }}>
            <Pagination color="primary" count={pageCount} page={curPage} basePath={"/"} />
          </Box>
        </Box>
      </Box>
    </>

  )
}
