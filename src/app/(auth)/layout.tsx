import React from 'react';
import { HiOutlineChatBubbleLeftRight, HiOutlineHeart, HiOutlineSignal } from 'react-icons/hi2';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className='nm-auth'>
            <aside className='nm-auth__aside' aria-hidden='true'>
                <p className='nm-auth__statement'>
                    Your next great conversation starts with one like.
                </p>
                <ul className='nm-auth__points'>
                    <li><HiOutlineSignal size={22} /> See who is online right now</li>
                    <li><HiOutlineHeart size={22} /> Find the people who like you back</li>
                    <li><HiOutlineChatBubbleLeftRight size={22} /> Chat in real time and see when you are read</li>
                </ul>
            </aside>
            <div className='nm-auth__main'>
                {children}
            </div>
        </div>
    );
}
