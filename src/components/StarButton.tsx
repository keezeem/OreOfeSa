import React from 'react'
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import { PiSpinnerGap } from 'react-icons/pi';

type Props = {
    selected: boolean;
    loading: boolean;
}

// Icon only: the surrounding <button> provides the shape, focus ring and label.
export default function StarButton({ selected, loading }: Props) {
    if (loading) return <PiSpinnerGap size={20} className='animate-spin' aria-hidden='true' />;
    return selected
        ? <AiFillStar size={20} aria-hidden='true' />
        : <AiOutlineStar size={20} aria-hidden='true' />;
}
