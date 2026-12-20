'use client';

import { Input, InputProps } from '@nextui-org/react';
import { forwardRef, useState } from 'react';
import { HiOutlineEye, HiOutlineEyeSlash } from 'react-icons/hi2';

// Drop-in replacement for <Input type='password'> with a show/hide toggle.
// Forwards its ref so it keeps working with react-hook-form's register().
const PasswordInput = forwardRef<HTMLInputElement, InputProps>(function PasswordInput(props, ref) {
    const [visible, setVisible] = useState(false);

    return (
        <Input
            {...props}
            ref={ref}
            type={visible ? 'text' : 'password'}
            endContent={
                <button
                    type='button'
                    className='nm-reveal'
                    onClick={() => setVisible(current => !current)}
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    aria-pressed={visible}
                >
                    {visible
                        ? <HiOutlineEyeSlash size={20} aria-hidden='true' />
                        : <HiOutlineEye size={20} aria-hidden='true' />}
                </button>
            }
        />
    )
});

export default PasswordInput;
