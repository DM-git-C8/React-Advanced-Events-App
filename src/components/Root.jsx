import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";
import { Box } from "@chakra-ui/react";

export default function Root() {
  return (
    <Box>
      <Navigation />
      <Outlet />
    </Box>
  );
}
