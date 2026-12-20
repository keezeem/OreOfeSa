'use client';

import { Button, Input } from '@nextui-org/react'
import React from 'react'
import { HiOutlineLockClosed } from 'react-icons/hi2'
import {useForm} from 'react-hook-form';
import { LoginSchema, loginSchema } from '@/lib/schemas/loginSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { signInUser } from '@/app/actions/authActions';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import Link from 'next/link';
import SocialLogin from './SocialLogin';
import PasswordInput from '@/components/PasswordInput';

export default function LoginForm() {
    const router = useRouter();
    const {register, handleSubmit, formState: {errors, isValid, isSubmitting}} = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
        mode: 'onTouched'
    });

    const onSubmit = async (data: LoginSchema) => {
        const result = await signInUser(data);
        if (result.status === 'success') {
            router.push('/members');
            router.refresh();
        } else {
            toast.error(result.error as string);
        }
    }

    return (
        <section className='nm-auth-card'>
            <header className='nm-auth-card__head'>
                <span className='nm-auth-card__icon'>
                    <HiOutlineLockClosed size={26} aria-hidden='true' />
                </span>
                <h1 className='nm-auth-card__title'>Welcome back</h1>
                <p className='nm-auth-card__sub'>Log in to pick up where your conversations left off.</p>
            </header>
            <div className='nm-auth-card__body'>
                <form onSubmit={handleSubmit(onSubmit)} className='nm-form' noValidate>
                    <Input 
                        defaultValue=''
                        label='Email'
                        type='email'
                        autoComplete='email'
                        variant='bordered'
                        {...register('email')}
                        isInvalid={!!errors.email}
                        errorMessage={errors.email?.message as string}
                    />
                    <PasswordInput 
                        defaultValue=''
                        label='Password'
                        autoComplete='current-password'
                        variant='bordered'
                        {...register('password')}
                        isInvalid={!!errors.password}
                        errorMessage={errors.password?.message as string}
                    />
                    <Button 
                        isLoading={isSubmitting} 
                        isDisabled={!isValid} 
                        fullWidth 
                        size='lg'
                        color='primary' 
                        type='submit'
                    >
                        Log in
                    </Button>
                    <div className='nm-auth-links'>
                        <Link href='/forgot-password'>Forgot password?</Link>
                    </div>
                    <SocialLogin />
                </form>
            </div>
            <footer className='nm-auth-card__foot nm-auth-card__foot--row'>
                <span>New here?</span>
                <Link href='/register' className='nm-link'>Create an account</Link>
            </footer>
        </section>
    )
}
