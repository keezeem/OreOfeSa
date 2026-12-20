'use client';

import { toggleLikeMember } from '@/app/actions/likeActions';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { toast } from 'react-toastify';

type Props = {
    targetId: string;
    hasLiked: boolean;
}

export default function LikeButton({ targetId, hasLiked }: Props) {
    const router = useRouter();
    const [liked, setLiked] = useState(hasLiked);
    const [pending, setPending] = useState(false);

    // Follow the server value whenever the page data is refreshed.
    useEffect(() => {
        setLiked(hasLiked);
    }, [hasLiked]);

    async function toggleLike() {
        if (pending) return;

        const previous = liked;
        setPending(true);
        setLiked(!previous); // show the change straight away

        try {
            await toggleLikeMember(targetId, previous);
            router.refresh();
        } catch {
            setLiked(previous);
            toast.error('Could not update your like. Please try again.');
        } finally {
            setPending(false);
        }
    }

    return (
        <button
            type='button'
            className='nm-like'
            aria-pressed={liked}
            aria-label={liked ? 'Remove like' : 'Like this member'}
            onClick={toggleLike}
            disabled={pending}
        >
            {liked
                ? <AiFillHeart size={22} aria-hidden='true' />
                : <AiOutlineHeart size={22} aria-hidden='true' />}
        </button>
    )
}
