import React from 'react'
import RegisterForm from './RegisterForm'

export const metadata = {
  title: 'Join NextMatch',
};

export default function RegisterPage() {
  return (
    <div className='nm-auth-card-wrap'>
      <RegisterForm />
    </div>
  )
}
