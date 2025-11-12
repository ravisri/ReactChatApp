import { useChat } from "@/hooks/useChat"
import { useEffect, useState } from "react"
import { Spinner } from "../ui/spinner"
import ChatListItem from "./ChatListItem"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "../ui/empty"
import { MessageCircleCodeIcon } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth";
import ChatListHeader from "./ChatListHeader"

const ChatList = () => {
    const navigate = useNavigate()
    const {fetchChats, chats, isChatsLoading} = useChat()

    const {user} = useAuth()
    const currentUserId = user?._id || null

    const [searchQuery, setSearchQuery] = useState("")

    const filteredChats = chats?.filter(
        (chat) => chat.groupName?.toLowerCase().includes(searchQuery.toLowerCase()) || 
        chat.participants.some(
            (p) => p._id !== currentUserId && 
            p.name?.toLowerCase().includes(searchQuery.toLowerCase())
        )
    )

    useEffect(() => {
        fetchChats()
    },[fetchChats])

    const onRoute = (id:string) => {
        navigate(`/chat/${id}`)
    }
  return (
    <div className="fixed inset-y-0 pb-20 lg:pb-0 lg:max-w-[300px] flex flex-col border border-border bg-sidebar max-w-[calc(100%-40px)] w-full left-10 z-98">
        <div className="flex flex-col flex-1">
            
            <ChatListHeader onSearch={setSearchQuery}  />

            <div className="flex flex-1 h-[calc(100%-100px)] overflow-y-auto">
                <div className="px-2 pb-10 pt-1 space-y-1 flex flex-col flex-1">
                    {isChatsLoading ? (
                       <div className="flex items-center justify-center flex-1">
                        <Spinner className="w-7 h-7" />
                       </div> 
                    ) : filteredChats.length === 0 ? (
                        <div className="flex items-center justify-center flex-1">
                            {searchQuery ? <Empty className="md:p-4">
                                <EmptyHeader>
                                    <EmptyMedia variant="icon">
                                    <MessageCircleCodeIcon />
                                    </EmptyMedia>
                                    <EmptyTitle>No Chats Found</EmptyTitle>
                                </EmptyHeader>
                                </Empty> : 
                                <Empty className="md:p-4">
                                <EmptyHeader>
                                    <EmptyMedia variant="icon">
                                    <MessageCircleCodeIcon />
                                    </EmptyMedia>
                                    <EmptyTitle>No Chats created Yet</EmptyTitle>
                                    <EmptyDescription>
                                    You haven&apos;t created any chats yet. Get started by creating
                                    your first chat.
                                    </EmptyDescription>
                                </EmptyHeader>
                                </Empty>
                            }
                           
                        </div>
                    ) : (
                        filteredChats.map((chat) => (
                            <ChatListItem  
                            key={chat._id} 
                            chat={chat} 
                            currentUserId={currentUserId}
                            onClick={() => onRoute(chat._id)}/>
                        ))
                    )}
                </div>
            </div>
        </div>
    </div>
  )
}

export default ChatList