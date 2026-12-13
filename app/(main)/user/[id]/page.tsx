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
import FolUnfolButton from "./FolUnfolButton";
import type { Metadata } from "next";
import { RoundedRating } from "@/components/CustomMuiComponents";
import { item_status } from "@/generated/prisma/enums";
import { getValidUser } from "@/utils/helpers";

export const instant = false

export const metadata: Metadata = {
  title: "ユーザー",
  description: "ユーザーページ",
}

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
  await connection()
  const thisUser = await getValidUser(await auth())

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
    where: { user_id: string, status: item_status }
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
    where: { user_id: pageUserId, status: item_status.listed }
  }
  if (thisUser)
    query.select.item_like = { where: { user_id: thisUser!.id! }, take: 1 }
  const [itemCount, items, pageUser] = await Promise.all([
    prisma.item.count({ where: { user_id: pageUserId } }),
    prisma.item.findMany(query),
    prisma.user.findUnique({
      where: { id: pageUserId },
      include: {
        _count: {
          select: { follow_follow_followingTouser: true }
        }
      }
    }),
  ])
  if (!pageUser)
    notFound()
  const pageCount = Math.ceil(itemCount / 24)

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
        gridTemplateAreas: { xs: "'a' 'c' 'd' 'b'", md: "'a b' 'c c' 'd d'" }, gridTemplateColumns: "auto 1fr",
        columnGap: { md: "50px" }, pb: "40px", pr: { md: "50px" }
      }}>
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
        <Box component="form" sx={{
          gridArea: "b", height: { md: "100px" }, mt: { xs: "15px", md: 0 },
          display: pageUserId === thisUser?.id ? "none" : "flex", alignItems: "center"
        }} action={userFollowAction}>
          <FolUnfolButton following={!!userFollowId} IsUserSelf={pageUserId === thisUser?.id} />
          <input type="hidden" name="target_user_id" value={pageUserId ?? ""} />
          <input type="hidden" name="follow_id" value={userFollowId ?? ""} />
        </Box>
        <Box sx={{ gridArea: "c", mt: "15px", display: "flex", alignItems: "center", gap: "20px" }}>
          <Typography sx={{ color: grey[700], display: "flex", alignItems: "center" }}>
            <RoundedRating value={pageUser.review_sum / (pageUser.review_count || 1)} readOnly sx={{ mt: "0.1em", fontSize: "1.3em" }} />
            &nbsp;{`(${pageUser.review_count})`}
          </Typography>
          <Typography sx={{ color: grey[700] }}>
            フォロワー&nbsp;&nbsp;
            <Typography component="span" sx={{ fontWeight: "500", color: "black" }}>
              {pageUser!._count.follow_follow_followingTouser}
            </Typography>
          </Typography>
        </Box>
        <Typography sx={{ gridArea: "d", mt: "10px", display: pageUser.description && pageUser.description !== "" ? "block" : "none" }}>
          {pageUser.description}</Typography>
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
          <Typography component="h2"
            sx={{ mt: "10px", mb: "0.5em", fontSize: "1.1em", gridArea: "1 / 1 / 2 / -1" }}>
            出品中の商品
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
              <Typography sx={{ color: "grey", pt: "100px", pb: "50px" }}>商品がありません。</Typography>
            </Box>
          }
        </Box>

        <Box sx={{ pt: "30px", pb: "50px", display: "flex", justifyContent: "center" }}>
          <Pagination sx={{ display: pageCount ? null : "none" }}
            color="primary" count={pageCount} page={curPage} basePath={`/user/${pageUserId}`} />
        </Box>
      </Box>
    </Box >
  )
}
