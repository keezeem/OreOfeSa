import React from 'react'
import LoginForm from './LoginForm'

export const metadata = {
  title: 'Log in',
};

export default function LoginPage() {
  return (
    <div className='nm-auth-card-wrap'>
      <LoginForm />
    </div>
  )
}
