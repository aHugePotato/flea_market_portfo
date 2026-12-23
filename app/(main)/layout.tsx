import Navbar from "./Navbar";
import Box from "@mui/material/Box";
import { auth } from "@/auth";
import { connection } from "next/server";
import { getValidUser } from "@/utils/helpers";

export const instant = false

export default async function MainLayout({ children }: LayoutProps<"/">) {
 
  await connection()
  const thisUser = await getValidUser(await auth())

  return (
    <Box sx={{
      margin: 0,
      minHeight: "100vh",
      display: "grid",
      gridTemplateRows: "auto 1fr auto",
    }}>
        <Navbar
          user={thisUser ? { id: thisUser.id, name: thisUser.name, image: thisUser.prof_pic_oid } : null}
          objectBaseUrl={process.env.R2_URL}
        />
        {children}
      <Box component="footer" sx={{ backgroundColor: "#F4F4F4", minHeight: "100px" }}></Box>
    </Box>
  );
}

