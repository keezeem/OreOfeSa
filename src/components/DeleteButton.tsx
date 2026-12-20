import React from 'react'
import { AiOutlineDelete } from 'react-icons/ai';
import { PiSpinnerGap } from 'react-icons/pi';

type Props = {
    loading: boolean;
}

// Icon only: the surrounding <button> provides the shape, focus ring and label.
export default function DeleteButton({ loading }: Props) {
    if (loading) return <PiSpinnerGap size={20} className='animate-spin' aria-hidden='true' />;
    return <AiOutlineDelete size={20} aria-hidden='true' />;
}
