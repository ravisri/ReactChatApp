import AppWrapper from "@/components/AppWrapper"
import ChatList from "@/components/chat/ChatList"
import { Outlet } from "react-router-dom"

const AppLayout = () => {
  return (
    <AppWrapper>
      <div className="block">
          <ChatList />
      </div>
      <div>
        <Outlet />
      </div>
        
    </AppWrapper>
  )
}

export default AppLayout