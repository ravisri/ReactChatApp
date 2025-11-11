import Chat from "@/pages/chats/index"
import SingleChat from "@/pages/chats/chatId"
import SignIn from "@/pages/auth/SignIn"
import SignUp from "@/pages/auth/SignUp"

export const AUTH_ROUTES ={
    SIGN_IN:'/',
    SIGN_UP:'/sign-up'
}
export const PROTECTED_ROUTES ={
    CHAT:'/chat',
    CHAT_BY_ID:'/chat/:chatId'
}

export const authRoutePaths =[
    {
        path:AUTH_ROUTES.SIGN_IN,
        element:<SignIn />
    },
    {
        path:AUTH_ROUTES.SIGN_UP,
        element:<SignUp />
    },
]
export const protectedRoutePaths =[
    {
        path:PROTECTED_ROUTES.CHAT,
        element:<Chat />
    },
    {
        path:PROTECTED_ROUTES.CHAT_BY_ID,
        element:<SingleChat />
    },
]

export const isAuthRoute = (pathname:string) => {
    return Object.values(AUTH_ROUTES).includes(pathname)
}