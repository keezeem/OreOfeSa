'use client';

import CardWrapper from '@/components/CardWrapper';
import { ProfileSchema, profileSchema } from '@/lib/schemas/registerSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import {RiProfileLine} from 'react-icons/ri';
import ProfileForm from '../register/ProfileForm';
import { Button } from '@nextui-org/react';
import { completeSocialLoginProfile } from '@/app/actions/authActions';
import { signIn } from 'next-auth/react';

export default function CompleteProfileForm() {
    const methods = useForm<ProfileSchema>({
        resolver: zodResolver(profileSchema),
        mode: 'onTouched'
    })

    const {handleSubmit, formState: {errors, isSubmitting, isValid}} = methods;

    const onSubmit = async (data: ProfileSchema) => {
        const result = await completeSocialLoginProfile(data);

        if (result.status === 'success') {
            signIn(result.data, {
                callbackUrl: '/members'
            })
        }
    }

    return (
        <CardWrapper 
            headerText='About you'
            subHeaderText='Please complete your profile to continue to the app'
            headerIcon={RiProfileLine}
            body={
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className='nm-form'>
                            <ProfileForm />
                            {errors.root?.serverError && (
                                <p className='nm-form__error' role='alert'>{errors.root.serverError.message}</p>
                            )}
                            <div className='nm-form__actions'>
                                <Button
                                    isLoading={isSubmitting}
                                    isDisabled={!isValid}
                                    fullWidth size='lg' color='primary' type='submit'
                                >
                                    Finish profile
                                </Button>
                            </div>
                        </div>
                    </form>
                </FormProvider>
            }
        />
    )
}