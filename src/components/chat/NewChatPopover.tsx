import { useChat } from "@/hooks/useChat"
import { memo, useEffect, useState } from "react"
import { Popover } from "../ui/popover"
import { PopoverContent, PopoverTrigger } from "../ui/popover"
import { Button } from "../ui/button"
import { ArrowLeftIcon, BadgePlus, Search, UserIcon, UsersIcon } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"
import { Spinner } from "../ui/spinner"
import type { UserType } from "@/types/auth.type"
import AvatarWithBadge from "../avatar-with-badge"
import { boolean } from "zod"
import { Checkbox } from "../ui/checkbox"

export const NewChatPopover = memo(() => {
    const {fetchAllUsers, users, isUsersLoading, isCreatingChat, createChat} = useChat()

    const [isOpen, setIsOpen] = useState(false)
    const [isGroupMode, setIsGroupMode] = useState(false)
    const [groupName, setGroupName] = useState("")
    const [selectedUsers, setSelectedUsers] = useState<string[]>([])

    const [loadingUserId, setLoadingUserId] = useState<string | null>(null)

    useEffect(() => {
        fetchAllUsers()
    }, [])

    const toggleUserSelection = (id:string) => {
        setSelectedUsers(prev => prev.includes(id) ? prev.filter(userId => userId !== id) : [...prev, id])
    }

    const handleBack = () => {
        resetState()
    }

    const resetState = () => {
        setIsGroupMode(false)
        setGroupName("")
        setSelectedUsers([])
    }
    const handleOpenChange = (open:boolean) => {
        setIsOpen(open)
        resetState()
    }
    const handleCreateGroup = async () => {
        if(!groupName.trim() || selectedUsers.length === 0) return
        await createChat({
            isGroup:true,
            participants:selectedUsers,
            groupName:groupName
        })
        setIsOpen(false)
        resetState()
    }
    const handleCreateChat = async (userId:string) => {
        setLoadingUserId(userId)
        try {
            await createChat({
            isGroup:false,
            participantId:userId
        })
        setIsOpen(false)
        resetState()
        }finally{
            setLoadingUserId(null)
           setIsOpen(false)
            resetState() 
        }
    }
  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
            <Button className="text-muted-foreground hover:text-primary" onClick={() => setIsOpen(true)} variant="ghost" size="icon" >
                <BadgePlus className="h-6! w-6! stroke-1.5!"  />
            </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-80 z-9999 rounded-xl min-h-[400px] max-h-[80vh] flex flex-col">
            <div className="border-b pb-2 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    {isGroupMode && (
                        <Button onClick={handleBack} variant="ghost" size="icon">
                            <ArrowLeftIcon size={16} />
                        </Button>
                    )}
                    <h3 className="text-lg font-semibold">
                        {isGroupMode ? "New Group" : "New Chat"}
                    </h3>
                </div>
                <InputGroup>
                        <InputGroupInput 
                        value={isGroupMode ? groupName : ""} 
                        onChange={isGroupMode ? (e) => setGroupName(e.target.value) : undefined}
                        placeholder={isGroupMode ? "Enter group name" : "Search name"}
                         />
                        <InputGroupAddon>
                        {isGroupMode ? <UserIcon /> : <Search />}
                        </InputGroupAddon>
                    </InputGroup>
            </div>

            <div className="flex-1 justify-center overflow-y-auto py-1 space-y-1">
                {isUsersLoading  ? (
                    <Spinner className="w-6 h-6" />
                ) : users && users.length === 0 ? (
                    <div className="text-center text-muted-foreground">
                        No users found
                    </div>   
                ) : !isGroupMode ? (
                    <>
                        <NewGroupItem disabled={isCreatingChat} onClick={() => setIsGroupMode(true)} />
                        {users.map(user => (
                        <ChatUserItem 
                        key={user._id} 
                        user={user} 
                        isLoading={loadingUserId === user._id} 
                        disabled={loadingUserId !== null}
                        onClick={handleCreateChat} />
                        ))}
                    </>
                ) : users.map(user => (
                        <GroupUserItem 
                        key={user._id} 
                        user={user} 
                        isSelected={selectedUsers.includes(user._id)}
                        onToggle={toggleUserSelection} />
                        ))
            }
            </div>
            {isGroupMode && (
                <div className="border-t p-3">
                    <Button className="w-full" disabled={isCreatingChat || !groupName.trim() || selectedUsers.length === 0} onClick={handleCreateGroup}>
                    {isCreatingChat && <Spinner className="w-4 h-4" />} Create Group
                    </Button>
                </div>
            )}
        </PopoverContent>
    </Popover>
  )
})

NewChatPopover.displayName = "NewChatPopover";

const UserAatar = memo(({user}: {user:UserType}) => (
    <>
    <AvatarWithBadge name={user.name} src={user.avatar ?? ""} />
    <div className="flex-1 min-w-0">
        <h5 className="text-[13.5px] font-medium truncate">{user.name}</h5>
        <p className="text-xs text-muted-foreground">Hey there I'm using whop</p>
    </div>
    </>
))

UserAatar.displayName = "UserAatar"


const NewGroupItem = memo(({disabled, onClick}:{disabled:boolean; onClick:() =>void}) => {
    return (
        <button onClick={onClick} disabled={disabled} 
        className="w-full flex items-center gap-2 p-2 rounded-sm hover:bg-accent transition-colors text-left disabled:opacity-50">
            <div className="bg-primary/10 px-4 py-2 rounded-full flex gap-1.5 items-center">
                <UsersIcon className="size-4 text-primary" />
                <span className="text-sm leading-tight">New Group</span>
            </div>
        </button>
    )
})

NewGroupItem.displayName = "NewGroupItem"



const ChatUserItem = memo(({ user,  isLoading, disabled, onClick}:{user: UserType; isLoading: boolean; disabled: boolean; onClick: (id: string) => void}) => (

        <button 
    disabled={isLoading || disabled}
    onClick={() => onClick(user._id)}
    className="relative w-full flex items-center gap-2 p-2 rounded-sm hover:bg-accent transition-colors text-left disabled:opacity-50">
        <UserAatar user={user} />
        {isLoading && (
            <Spinner className="absolute right-2 w-4 h-4 ml-auto" />
        )}
    </button>
    ))

ChatUserItem.displayName = "ChatUserItem"

const GroupUserItem = memo(({user, isSelected, onToggle}:{user:UserType; isSelected:boolean; onToggle:(id:string) => void}) => (
    <label role="button" className="w-full flex items-center gap-2 p-2 rounded-sm hover:bg-accent transition-colors text-left disabled:opacity-50">
        <UserAatar user={user} />
        <Checkbox checked={isSelected} onCheckedChange={() => onToggle(user._id)} />
    </label>
))

GroupUserItem.displayName = "GroupUserItem"