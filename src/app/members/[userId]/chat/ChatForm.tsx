'use client';

import { createMessage } from '@/app/actions/messageActions';
import { MessageSchema, messageSchema } from '@/lib/schemas/messageSchema'
import { handleFormServerErrors } from '@/lib/util';
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@nextui-org/react'
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { HiPaperAirplane } from 'react-icons/hi2'

type Props = {
    showIcebreakers?: boolean;
}

const icebreakers = [
    'Hey! Your profile made me smile.',
    'What does a perfect weekend look like for you?',
    'Coffee, tea, or something stronger?'
];

export default function ChatForm({ showIcebreakers = false }: Props) {
    const router = useRouter();
    const params = useParams<{ userId: string }>();
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const { register, handleSubmit, reset, setError, setFocus, setValue,
        formState: { isSubmitting, isValid, errors } } = useForm<MessageSchema>({
            resolver: zodResolver(messageSchema),
            mode: 'onChange'
        })

    useEffect(() => {
      setFocus('text');
    }, [setFocus])

    // Browsers without `field-sizing` need a little help to grow the box as you type.
    const autosize = (el: HTMLTextAreaElement) => {
        if (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('field-sizing', 'content')) return;
        el.style.height = 'auto';
        el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
    }

    const onSubmit = async (data: MessageSchema) => {
        const result = await createMessage(params.userId, data);
        if (result.status === 'error') {
            handleFormServerErrors(result, setError)
        } else {
            reset();
            if (textareaRef.current) textareaRef.current.style.height = '';
            router.refresh();
            setTimeout(() => setFocus('text'), 50);
        }
    }

    const textField = register('text', {
        setValueAs: (value: string) => (typeof value === 'string' ? value.trim() : value)
    });

    // Enter sends, Shift+Enter adds a new line.
    const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            if (isValid && !isSubmitting) handleSubmit(onSubmit)();
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='nm-composer-wrap'>
            {showIcebreakers && (
                <div className='nm-icebreakers' role='group' aria-label='Conversation starters'>
                    {icebreakers.map(text => (
                        <button
                            key={text}
                            type='button'
                            className='nm-chip'
                            onClick={() => {
                                setValue('text', text, { shouldValidate: true, shouldDirty: true });
                                setFocus('text');
                            }}
                        >
                            {text}
                        </button>
                    ))}
                </div>
            )}
            <div className='nm-composer'>
                <textarea
                    {...textField}
                    ref={(el) => {
                        textField.ref(el);
                        textareaRef.current = el;
                    }}
                    onInput={(e) => autosize(e.currentTarget)}
                    onKeyDown={onKeyDown}
                    className='nm-composer__input'
                    rows={1}
                    placeholder='Write a message'
                    aria-label='Message'
                    autoComplete='off'
                />
                <Button
                    type='submit'
                    isIconOnly
                    color='primary'
                    radius='full'
                    aria-label='Send message'
                    isLoading={isSubmitting}
                    isDisabled={!isValid || isSubmitting}
                >
                    <HiPaperAirplane size={18} aria-hidden='true' />
                </Button>
            </div>
            {errors.root?.serverError && (
                <p className='nm-form__error' role='alert'>{errors.root.serverError.message}</p>
            )}
        </form>
    )
}
