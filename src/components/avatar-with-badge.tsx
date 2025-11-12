
import groupImg from '@/assets/group.jpg'
import { Avatar, AvatarFallback } from './ui/avatar'
import { AvatarImage } from '@radix-ui/react-avatar'

interface Props{
    name:string | "",
    src?:string | null,
    size?:string
    isOnline?:boolean,
    isGroup?:boolean;
    className?:string;
}

const AvatarWithBadge = ({name, src, isOnline, isGroup = false, size="w-9 h-9", className}:Props) => {
    const avatar = isGroup ? groupImg : src ?? undefined
  return (
    <div className='relative shrink-0 '>
        <Avatar className={size}>
            {src ? <AvatarImage src={avatar} /> : <AvatarFallback className={`bg-white text-primary font-semibold , ${className}` }>
            {name?.charAt(0)}
            </AvatarFallback>}
            
            
        </Avatar>

        {isOnline && !isGroup &&(
            <span className='absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 bg-green-500'></span>
        )}
    </div>
  )
}

export default AvatarWithBadge