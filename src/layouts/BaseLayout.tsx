import { Outlet } from "react-router-dom"

const BaseLayout = () => {
  return (
    <div className="flex flex-col w-full min-h-screen">
        <div className="w-full h-full flex items-center justify-center flex-1">
           <Outlet />
        </div>
    </div>
  )
}

export default BaseLayout