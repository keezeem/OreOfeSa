'use client';

import { generateResetPasswordEmail, resetPassword } from '@/app/actions/authActions';
import CardWrapper from '@/components/CardWrapper';
import ResultMessage from '@/components/ResultMessage';
import { ResetPasswordSchema, resetPasswordSchema } from '@/lib/schemas/forgotPasswordSchema';
import { ActionResult } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@nextui-org/react';
import PasswordInput from '@/components/PasswordInput';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form'
import { HiOutlineLockClosed } from 'react-icons/hi2';

export default function ResetPasswordForm() {
    const searchParams = useSearchParams();
    const [result, setResult] = useState<ActionResult<string> | null>(null);
    const { register, handleSubmit, reset, formState: { errors, isSubmitting, isValid } }
        = useForm<ResetPasswordSchema>({
            mode: 'onTouched',
            resolver: zodResolver(resetPasswordSchema)
        });

    const onSubmit = async (data: ResetPasswordSchema) => {
        setResult(await resetPassword(data.password, searchParams.get('token')));
        reset();
    }

    return (
        <CardWrapper
            headerIcon={HiOutlineLockClosed}
            headerText='Choose a new password'
            subHeaderText='Pick something you have not used before.'
            body={
                <form onSubmit={handleSubmit(onSubmit)} className='nm-form' noValidate>
                    <PasswordInput
                        label='New password'
                        autoComplete='new-password'
                        variant='bordered'
                        defaultValue=''
                        {...register('password')}
                        isInvalid={!!errors.password}
                        errorMessage={errors.password?.message as string}
                    />
                    <PasswordInput
                        label='Confirm new password'
                        autoComplete='new-password'
                        variant='bordered'
                        defaultValue=''
                        {...register('confirmPassword')}
                        isInvalid={!!errors.confirmPassword}
                        errorMessage={errors.confirmPassword?.message as string}
                    />
                    <Button type='submit'
                        color='primary'
                        size='lg'
                        isLoading={isSubmitting}
                        isDisabled={!isValid}
                    >
                        Reset password
                    </Button>
                </form>
            }
            footer={
                <ResultMessage result={result} />
            }
        />
    )
}