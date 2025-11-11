import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'
import { useForm } from 'react-hook-form'
import {z} from "zod"
import {zodResolver} from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Spinner } from '@/components/ui/spinner'
import { Link } from 'react-router-dom'

const SignIn = () => {
  const {login, isLoggingIn} = useAuth()

  const formSchema = z.object({
    email:z.string().email("Invalid email").min(1, "Email is required"),
    password:z.string().min(6, "Password must be at least 6 characters"),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver:zodResolver(formSchema),
    defaultValues:{ email:"", password:""}
  })

  const onSubmit = (values:z.infer<typeof formSchema>) =>{
    if(isLoggingIn) return
    login(values)
  }

  return (
    <Form {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)}>
    <Card className='max-w-md w-sm'>
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>Enter your email below to Login to your account</CardDescription>
      </CardHeader>
      <CardContent>
        
          <div className='flex flex-col gap-6'>
            <div className='grid gap-2'>
              <FormField control={form.control} name="email" render={({field}) => (
                <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                        <Input type='email' placeholder='m@example.com' {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
              )}/>
            </div>
            <div className='grid gap-2'>
              <FormField control={form.control} name="password" render={({field}) => (
                <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                    <Input type='password' placeholder='*****' {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
              )}/>
            </div>
          </div>
        
      </CardContent>
      <CardFooter className='flex-col gap-2'>
        <Button 
        disabled={isLoggingIn}
        type='submit' className='w-full'>
          {isLoggingIn && <Spinner />}
          Sign In
        </Button>
        <div className='mt-4 text-center text-sm'>
          Don't you have an account?{' '}
          <Link to={'/sign-up'} className='underline underline-offset-4'>
            Sign Up
          </Link>
        </div>
      </CardFooter>
    </Card>
    </form>
    </Form>
  )
}

export default SignIn
