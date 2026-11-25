import prisma from "@/lib/prisma";
import Box from "@mui/material/Box";
import Image from 'next/image'
import NLink from "@/components/NLink"
import Pagination from "@/components/Pagination";
import Typography from "@mui/material/Typography";
import ItemCardWithFav from "@/components/ItemCardWithFav";
import { connection } from "next/server";
import { auth } from "@/auth";
import z from "zod"
import { notFound } from "next/navigation";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import { grey, red } from "@mui/material/colors";
import userFollowAction from "@/lib/userFollowAction";

export const instant = false

export default async function ({
  searchParams,
  params,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
  params: Promise<{ id: string }>
}) {
  const paramsSchema = z.object({ id: z.uuid() })
  const awaitedParams = await params
  if (!paramsSchema.validate(awaitedParams))
    notFound()
  const awaitedSearchParams = await searchParams
  const pageUserId = awaitedParams.id
  const curPage: number = Number(awaitedSearchParams.page || 1)
  let pageCount = await prisma.item.count({ where: { user_id: pageUserId } })
  pageCount = Math.ceil(pageCount / 24)
  await connection()
  const session = await auth()
  const thisUser = session?.user ?? null

  const pageUser = await prisma.user.findUnique({
    where: { id: pageUserId },
    include: {
      _count: {
        select: { follow_follow_followingTouser: true }
      }
    }
  })
  if (!pageUser)
    notFound()

  let query: {
    skip: number,
    take: number,
    orderBy: { createdAt: "desc" | "asc" },
    select: {
      id: boolean,
      name: boolean,
      item_img: {
        orderBy: { order: "desc" | "asc" },
        take: number
      },
      item_like?: { where: { user_id: string }, take: number }
    },
    where: { user_id: string }
  }
  query = {
    skip: (curPage - 1) * 24,
    take: 24,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      item_img: {
        orderBy: { order: "asc" },
        take: 1
      },
    },
    where: { user_id: pageUserId }
  }
  if (thisUser)
    query.select.item_like = { where: { user_id: thisUser!.id! }, take: 1 }
  const items = await prisma.item.findMany(query)

  let userFollowId: string | null | undefined
  if (thisUser?.id) {
    let userFol = await prisma.follow.findUnique({
      select: { id: true },
      where: {
        following_follower: {
          following: pageUserId,
          follower: thisUser.id
        }
      }
    })
    userFollowId = userFol?.id
  }

  return (
    <Box sx={{
      minHeight: "100%", py: "50px", px: { xs: "10px", sm: "50px" },
      minWidth: 0, "--item-size": "210px",
      "&>*": { minWidth: 0, width: "100%", mx: "auto" }
    }}>
      <Box sx={{
        display: "grid", justifyContent: "space-between", maxWidth: "calc( (var(--item-size) + 2px) * 4 + 10px * (4 - 1))",
        alignItems: "center",
        gridTemplateAreas: { xs: "'a' 'b'", md: "'a b'" }, rowGap: "25px", pb: "50px", px: { xs: "10px", }
      }}>
        <Box>
          <Box sx={{ gridArea: "a", display: "flex", alignItems: "center", gap: "10px" }}>
            <Box sx={{ position: "relative", borderRadius: "50%", overflow: "hidden", width: "100px", height: "100px" }}>
              <Image
                src={pageUser!.prof_pic_oid ? process.env.R2_URL + pageUser!.prof_pic_oid : "/img/no_profile_pic.jpg"}
                alt="プロフィール写真" fill loading="eager" style={{ objectFit: 'cover' }}
                sizes="100px">
              </Image>
            </Box>
            <Typography component="h1" variant="h6"
              sx={{ maxWidth: "200px", maxHeight: "1lh", overflow: "hidden", wordBreak: "break-all" }}>
              {pageUser!.name}
            </Typography>
          </Box>
          <Box>
            <Typography sx={{ mt: "5px", ml: "5px", color: grey[700] }}>
              フォロワー&nbsp;&nbsp;
              <Typography component="span" sx={{ fontWeight: "500", color: "black" }}>
                {pageUser!._count.follow_follow_followingTouser}
              </Typography>
            </Typography>
          </Box>
        </Box>
        <Box component="form" sx={{ gridArea: "b", }} action={userFollowAction}>
          <Button type="submit" variant={userFollowId ? "outlined" : "contained"} disableElevation sx={{
            height: "2.5em", display: pageUserId === thisUser?.id ? "none" : null,
            color: userFollowId ? red[500] : null,
            borderColor: userFollowId ? red[500] : null,
            "&:hover": { backgroundColor: userFollowId ? red[500] + "10" : null }
          }}>{userFollowId ? "アンフォロワー" : "+ フォロワー"}</Button>
          <input type="hidden" name="target_user_id" value={pageUserId ?? ""} />
          <input type="hidden" name="follow_id" value={userFollowId ?? ""} />
        </Box>
      </Box>
      <Divider />
      <Box sx={{
        display: "grid", gridTemplateRows: "1fr auto",
        maxWidth: { xs: "100%", md: "calc( (var(--item-size) + 2px) * 4 + 10px * (4 - 1))" },
      }}>
        <Box sx={{
          display: "grid", gridTemplateColumns: { xs: "repeat(2,1fr)", md: "repeat(auto-fill,var(--item-size))" },
          height: "fit-content", gap: "10px",
        }}>
          <Typography component="h1"
            sx={{ mt: "10px", fontWeight: "500", mb: "0.5em", gridArea: "1 / 1 / 2 / -1" }}>
            {pageUser!.name}さんの商品
          </Typography>
          {items.length ?
            items.map((a) => {
              let imgUrl = a.item_img.length ? process.env.R2_URL! + a.item_img[0].object_id : "/img/no_image.jpg"
              return (<ItemCardWithFav title={a.name} imgUrl={imgUrl} linkUrlPath={`/item/${a.id}`}
                imageSizes="(min-width: 600px) 225px, 50vw"
                itemId={a.id} userLikeId={a.item_like?.length ? a.item_like[0].id : ""}
                sx={{ width: { xs: "100%", md: "var(--item-size)" } }} key={a.id} />)
            })
            :
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gridArea: "2/1/3/-1" }}>
              <Typography sx={{ color: "grey", py: "50px" }}>商品がありません。</Typography>
            </Box>
          }
        </Box>

        <Box sx={{ mt: "20px", display: "flex", justifyContent: "center" }}>
          <Pagination sx={{ display: items.length ? null : "none" }}
           color="primary" count={pageCount} page={curPage} basePath={`/user/${pageUserId}`} />
        </Box>
      </Box>
    </Box>
  )
}
