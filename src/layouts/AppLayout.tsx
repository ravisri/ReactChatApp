import AppWrapper from "@/components/AppWrapper"
import { Outlet } from "react-router-dom"

const AppLayout = () => {
  return (
    <AppWrapper>
        <Outlet />
    </AppWrapper>
  )
}

export default AppLayout