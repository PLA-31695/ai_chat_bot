import Form from 'next/form'
import React from 'react'

import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button';

export function AuthForm({ action ,children }: {action:NonNullable<
  string | ((formData: FormData) =>void | Promise<void> | undefined)>,
   children: React.ReactNode }) {
  return (
    <div>
      <Form action={action} className='flex flex-col gap-4 px-4 sm:px-16'>
        <div className='gap-2'>
          <Label htmlFor='email' className='font-normal text-zinc-600'>Email Address</Label>
          <Input name="email" type="email" />
        </div>

        <div className='gap-2'>
          <Label htmlFor='password' className='font-normal text-zinc-600'>Password</Label>
          <Input name="password" type="password" />
        </div>

        <Button type="submit">Sign Up</Button>
      </Form>

      {children}
    </div>
  );
}