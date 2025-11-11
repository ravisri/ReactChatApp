import { useAuth } from '@/hooks/useAuth'
import { isUserOnline } from '@/lib/helper'
import Logo from './logo'
import { PROTECTED_ROUTES } from '@/routes/routes'
import { Button } from './ui/button'
import { icons, Moon, Sun } from 'lucide-react'
import { useTheme } from './theme-provider'
import {} from "@/components/ui/dropdown-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import AvatarWithBadge from './avatar-with-badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'


const AsideBar = () => {
    const {user, logout} = useAuth() 
    const {theme, setTheme} = useTheme()
    console.log(theme)

    const isOnline = isUserOnline(user?._id)
  return (
    <aside className=' top-0 fixed inset-y-0 w-11 left-0 z-99 h-svh bg-primary/85 shadow-sm'>
        <div className='w-full h-full py-3 px-1 flex flex-col items-center justify-between'>
                <Logo url={PROTECTED_ROUTES.CHAT} imgClass='size-7' showText={false} textClass='text-white' />


                <div className='flex flex-col items-center gap-2.5'>
                    <Button 
                    variant={"outline"} 
                    size={"icon"} 
                    className="border-0 rounded-full" 
                    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                      <Sun className="w-['1.25rem'] h-['1.25rem'] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                      <Moon className="absolute w-['1.25rem'] h-['1.25rem'] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"/>
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <div role='button'>
                          <AvatarWithBadge name={user?.name || ""} src={user?.avatar} isOnline={isOnline} />
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className='w-56 z-999'>
                        <DropdownMenuLabel className='flex items-center gap-2'>
                          <Avatar>
                            <Button variant='ghost' size="icon" className='bg-primary/10 text-primary tracking-[.5px]'>
                            {user?.name.split(" ").map(word => word[0]).join("").toUpperCase()}
                            </Button>
                            {/* <AvatarFallback className='text-xs'></AvatarFallback> */}
                          </Avatar>
                          <div className='flex flex-1 flex-col'>
                            <span className='text-popover-foreground'>{user?.name}</span>
                            <span className='text-muted-foreground text-xs'>{user?.email}</span>
                          </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Profile</DropdownMenuItem>
                          <DropdownMenuItem>Settings</DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                  </DropdownMenu>
                </div>
        </div>
    </aside>
  )
}

export default AsideBar