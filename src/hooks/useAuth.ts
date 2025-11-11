import { API } from '@/lib/axios-client';
import type { LoginType, RegisterType, UserType } from '@/types/auth.type'
import { toast } from 'sonner';
import {create} from 'zustand'
import {persist} from 'zustand/middleware'
import { useSocket } from './useSocket';

interface AuthState{
    user:UserType | null;
    isLoggingIn:boolean;
    isSigningUp:boolean;
    isAuthStatusLoading:boolean;

    register:(data:RegisterType) => void;
    login:(data:LoginType) => void;
    logout:() => void;
    isAuthStatus:() => void
}


export const useAuth = create<AuthState>()(
    persist(
        (set) => ({
            user:null,
            isLoggingIn:false,
            isSigningUp:false,
            isAuthStatusLoading:false,

            // Register
            register: async (data:RegisterType) => {
                set({isSigningUp:true})
                try {
                    const response = await API.post('/auth/register', data)
                    set({user:response.data.user})
                    useSocket.getState().connectSocket()
                    toast.success("Register successfully")
                } catch (err:any) {
                    toast.error(err.response.data.message || "Register failed")
                }finally{
                    set({isSigningUp:false})
                }
            },
            // Login
            login:async (data:LoginType) => {
                set({isLoggingIn:true})
                try {
                    const response = await API.post('/auth/login', data)
                    set({user:response.data.user})
                    useSocket.getState().connectSocket()
                    toast.success("Login successfully")
                } catch (err:any) {
                    toast.error(err.response.data.message || "Login failed")
                }finally{
                    set({isLoggingIn:false})
                }
            },

            logout:async () => {
                try {
                    await API.post('/auth/logout')
                    set({user:null})
                    useSocket.getState().disconnectSocket()
                    toast.success("Logout successfully")
                } catch (err:any) {
                    toast.error(err.response.data.message || "Logout failed")
                }
            },
            isAuthStatus:async () => {
                set({isAuthStatusLoading:true})
                try {
                    const response = await API.get('/auth/status') 
                    set({user:response.data.user})
                    useSocket.getState().connectSocket()
                } catch (err:any) {
                    toast.error(err.response.data.message || "Authentication failed")
                    
                }finally{
                    set({isAuthStatusLoading:false})
                }
            }
        }),
        {name:"whop:root"}
    )
)

