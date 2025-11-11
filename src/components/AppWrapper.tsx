import type React from "react"
import AsideBar from "./AsideBar"

interface Props{
    children:React.ReactNode
}

const AppWrapper = ({children}:Props) => {
  return (
    <div className="w-full min-h-screen flex flex-col">
        {/* toolbar */}
        <AsideBar />
        <main className="lg:pl-10 h-full flex-1 flex flex-col">{children}</main>
    </div>
  )
}

export default AppWrapper