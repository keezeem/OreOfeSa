'use client';

import { useEffect, useState } from 'react';
import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi2';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'nm-theme';

export default function ThemeToggle() {
    // null until mounted: the server cannot know the saved theme, so we render a neutral state first.
    const [theme, setTheme] = useState<Theme | null>(null);

    useEffect(() => {
        setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    }, []);

    const toggle = () => {
        const next: Theme = theme === 'dark' ? 'light' : 'dark';
        const root = document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(next);
        root.style.colorScheme = next;
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Storage can be blocked (private mode); the theme still applies for this visit.
        }
        setTheme(next);
    }

    const isDark = theme === 'dark';

    return (
        <button
            type='button'
            className='nm-icon-btn'
            onClick={toggle}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Light theme' : 'Dark theme'}
        >
            {isDark ? <HiOutlineSun size={20} aria-hidden='true' /> : <HiOutlineMoon size={20} aria-hidden='true' />}
        </button>
    )
}
