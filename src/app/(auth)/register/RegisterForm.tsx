'use client';

import { registerUser } from '@/app/actions/authActions';
import { RegisterSchema, profileSchema, registerSchema } from '@/lib/schemas/registerSchema';
import { handleFormServerErrors } from '@/lib/util';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@nextui-org/react';
import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form';
import { HiOutlineUserPlus } from 'react-icons/hi2';
import UserDetailsForm from './UserDetailsForm';
import ProfileForm from './ProfileForm';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const stepSchemas = [registerSchema, profileSchema];
const stepLabels = ['Your account', 'About you'];

export default function RegisterForm() {
    const router = useRouter();
    const [activeStep, setActiveStep] = useState(0);
    const currentValidationSchema = stepSchemas[activeStep];

    const methods = useForm<RegisterSchema>({
        resolver: zodResolver(currentValidationSchema),
        mode: 'onTouched'
    });

    const { handleSubmit, setError, getValues, formState: { errors, isValid, isSubmitting } } = methods;

    const onSubmit = async () => {
        const result = await registerUser(getValues());

        if (result.status === 'success') {
            router.push('/register/success');
        } else {
            handleFormServerErrors(result, setError);
        }
    }

    const getStepContent = (step: number) => {
        switch (step) {
            case 0:
                return <UserDetailsForm />
            case 1:
                return <ProfileForm />
            default:
                return 'Unknown step';
        }
    }

    const onBack = () => {
        setActiveStep(prev => prev - 1);
    }

    const onNext = async () => {
        if (activeStep === stepSchemas.length - 1) {
            await onSubmit();
        } else {
            setActiveStep(prev => prev + 1);
        }
    }

    return (
        <section className='nm-auth-card'>
            <header className='nm-auth-card__head'>
                <span className='nm-auth-card__icon'>
                    <HiOutlineUserPlus size={26} aria-hidden='true' />
                </span>
                <h1 className='nm-auth-card__title'>Create your account</h1>
                <p className='nm-auth-card__sub'>Two quick steps and you are ready to meet people.</p>
            </header>
            <div className='nm-auth-card__body'>
                <ol className='nm-steps' aria-label='Registration progress'>
                    {stepLabels.map((label, index) => (
                        <li
                            key={label}
                            className='nm-steps__item'
                            data-state={index < activeStep ? 'done' : index === activeStep ? 'current' : 'todo'}
                            aria-current={index === activeStep ? 'step' : undefined}
                        >
                            <span className='nm-steps__dot'>{index + 1}</span>
                            {label}
                        </li>
                    ))}
                </ol>
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit(onNext)} className='nm-form' noValidate>
                        {getStepContent(activeStep)}
                        {errors.root?.serverError && (
                            <p className='nm-form__error' role='alert'>{errors.root.serverError.message}</p>
                        )}
                        <div className='nm-form__actions'>
                            {activeStep !== 0 && (
                                <Button onClick={onBack} fullWidth size='lg' variant='flat'>
                                    Back
                                </Button>
                            )}
                            <Button
                                isLoading={isSubmitting}
                                isDisabled={!isValid}
                                fullWidth
                                size='lg'
                                color='primary'
                                type='submit'
                            >
                                {activeStep === stepSchemas.length - 1 ? 'Create account' : 'Continue'}
                            </Button>
                        </div>
                    </form>
                </FormProvider>
            </div>
            <footer className='nm-auth-card__foot nm-auth-card__foot--row'>
                <span>Already a member?</span>
                <Link href='/login' className='nm-link'>Log in</Link>
            </footer>
        </section>
    )
}
