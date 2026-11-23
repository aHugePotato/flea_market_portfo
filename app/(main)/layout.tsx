import Navbar from "./Navbar";
import Box from "@mui/material/Box";
import { auth } from "@/auth";
import { connection } from "next/server";

export const instant = false

export default async function ({ children }: LayoutProps<"/">) {
 
  await connection()
  const session = await auth()
  const thisUser = session?.user ?? null

  return (
    <Box sx={{
      margin: 0,
      minHeight: "100vh",
      display: "grid",
      gridTemplateRows: "auto 1fr auto",
    }}>
        <Navbar user={thisUser} objectBaseUrl={process.env.R2_URL}/>
        {children}
      <Box component="footer" sx={{ backgroundColor: "#F4F4F4", minHeight: "100px" }}></Box>
    </Box>
  );
}

