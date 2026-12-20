'use client';

import { Input } from '@nextui-org/react';
import { useFormContext } from 'react-hook-form';
import PasswordInput from '@/components/PasswordInput';

export default function UserDetailsForm() {
    const {register, getValues, formState: {errors}} = useFormContext();
    return (
        <div className='nm-form__fields'>
            <Input
                defaultValue={getValues('name')}
                label='Name'
                autoComplete='name'
                variant='bordered'
                {...register('name')}
                isInvalid={!!errors.name}
                errorMessage={errors.name?.message as string}
            />
            <Input
                defaultValue={getValues('email')}
                label='Email'
                type='email'
                autoComplete='email'
                variant='bordered'
                {...register('email')}
                isInvalid={!!errors.email}
                errorMessage={errors.email?.message as string}
            />
            <PasswordInput
                defaultValue={getValues('password')}
                label='Password'
                autoComplete='new-password'
                variant='bordered'
                {...register('password')}
                isInvalid={!!errors.password}
                errorMessage={errors.password?.message as string}
            />
        </div>
    )
}
