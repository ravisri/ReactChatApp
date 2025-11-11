import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/hooks/useAuth'
import { useForm } from 'react-hook-form'
import {z} from "zod"
import {zodResolver} from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Spinner } from '@/components/ui/spinner'
import { Link } from 'react-router-dom'

const SignIn = () => {
  const {register, isSigningUp} = useAuth()

  const formSchema = z.object({
    name:z.string().min(1, "Name is required"),
    email:z.string().email("Invalid email").min(1, "Email is required"),
    password:z.string().min(6, "Password must be at least 6 characters"),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver:zodResolver(formSchema),
    defaultValues:{name:"", email:"", password:""}
  })

  const onSubmit = (values:z.infer<typeof formSchema>) =>{
    if(isSigningUp) return
    register(values)
  }

  return (
    <Form {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)}>
    <Card className='max-w-md w-sm'>
      <CardHeader>
        <CardTitle>Register to your account</CardTitle>
        <CardDescription>Enter your email below to Register to your account</CardDescription>
      </CardHeader>
      <CardContent>
        
          <div className='flex flex-col gap-6'>
            <div className='grid gap-2'>
              <FormField control={form.control} name="name" render={({field}) => (
                <FormItem>
                    <Label htmlFor='name'>Name</Label>
                    <FormControl>
                      <Input type='text' placeholder='Ravi Gugulothu' {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
              )}/>
            </div>
            <div className='grid gap-2'>
              <FormField control={form.control} name="email" render={({field}) => (
                <FormItem>
                    <Label htmlFor='email'>Email</Label>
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
                    <Label htmlFor='password'>Password</Label>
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
        disabled={isSigningUp}
        type='submit' className='w-full'>
          {isSigningUp && <Spinner />}
          Sign Up
        </Button>
        <div className='mt-4 text-center text-sm'>
          Do you have an account?{' '}
          <Link to="/" className='underline underline-offset-4'>
            Sign In
          </Link>
        </div>
      </CardFooter>
    </Card>
    </form>
    </Form>
  )
}

export default SignIn
