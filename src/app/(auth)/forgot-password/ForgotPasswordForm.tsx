'use client';

import { generateResetPasswordEmail } from '@/app/actions/authActions';
import CardWrapper from '@/components/CardWrapper';
import ResultMessage from '@/components/ResultMessage';
import { ActionResult } from '@/types';
import { Button, Input } from '@nextui-org/react';
import { useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form'
import { HiOutlineLockClosed } from 'react-icons/hi2';

export default function ForgotPasswordForm() {
    const [result, setResult] = useState<ActionResult<string> | null>(null);
    const { register, handleSubmit, reset, formState: { errors, isSubmitting, isValid } } = useForm();

    const onSubmit = async (data: FieldValues) => {
        setResult(await generateResetPasswordEmail(data.email));
        reset();
    }

    return (
        <CardWrapper 
            headerIcon={HiOutlineLockClosed}
            headerText='Forgot your password?'
            subHeaderText='Enter your email and we will send you a link to choose a new one.'
            body={
                <form onSubmit={handleSubmit(onSubmit)} className='nm-form' noValidate>
                    <Input 
                        type='email'
                        label='Email address'
                        autoComplete='email'
                        variant='bordered'
                        defaultValue=''
                        {...register('email', {required: true})}
                    />
                    <Button type='submit' 
                        color='primary'
                        size='lg'
                        isLoading={isSubmitting}
                        isDisabled={!isValid}
                    >
                        Send reset email
                    </Button>
                </form>
            }
            footer={
                <ResultMessage result={result} />
            }
        />
    )
}