import prisma from "@/lib/prisma";
import Box from "@mui/material/Box";
import Pagination from "@mui/material/Pagination";
import Image from 'next/image'
import NLink from "@/components/NLink"
import { relative } from "path";

export default function Home() {
  let mockitems: number[] = []
  for (let i = 0; i < 10; i++)
    mockitems.push(i)

  return (
    <>
      <Box sx={{ py: "50px", px: { xs: "10px", sm: "50px" }, display: "flex", justifyContent: "center" }}>
        <Box sx={{
          "--item-size": "225px",
          width: { xs: "100%,", sm: "calc( (var(--item-size) + 2px) * 4 + 10px * (4 - 1)    + 10px)" },
        }}>
          <p style={{ fontSize: "1.5em", fontWeight: "bold", marginTop: "0px" }}>新着商品</p>
          <Box sx={{
            display: "flex", flexWrap: "wrap", justifyContent: "flex-start", gap: "10px"
          }}>
            {mockitems.map((i) => (
              <Box
                sx={{ width: { xs: "calc((100% - 10px) / 2 )", sm: "var(--item-size)" }, position: "relative" }}
                key={i}>
                <Box sx={{
                  position: "absolute", width: "100%", height: "100%", zIndex: 1,
                  borderRadius: "8px", "&:hover": { backgroundColor: "rgb(0 0 0 / 0.05)" }
                }}>
                  <NLink href={"/item/"} aria-label="商品"
                    style={{ display: "block", width: "100%", height: "100%" }} />
                </Box>
                <Box sx={{
                  width: "100%", aspectRatio: "1 / 1", position: "relative",
                  border: "1px solid", borderColor: "borderGray.main", borderRadius: "8px", overflow: "hidden"
                }} >
                  <Image
                    src={"/img/no_image.jpg"} alt="アイテム写真" fill loading="eager"
                    style={{ objectFit: 'cover' }}
                    sizes="(50vw, (min-width: 600px) 225px"></Image>
                </Box>
                <p style={{ marginLeft: "0.5em", marginRight: "0.5em", }}>出品アイテム</p>
              </Box>
            ))}
          </Box>
          <Box sx={{ mt: "20ppx", display: "flex", justifyContent: "center" }}>
            <Pagination count={10} color="primary" />
          </Box>
        </Box>
      </Box>
      <Box component="footer" sx={{ backgroundColor: "#F4F4F4", minHeight: "100px" }}></Box>
    </>

  )
}
