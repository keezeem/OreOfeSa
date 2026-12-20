import clsx from 'clsx';
import React, { ReactNode } from 'react'

type Props = {
    header: ReactNode | string;
    body: ReactNode;
    footer?: ReactNode;
    variant?: 'default' | 'chat';
}

export default function CardInnerWrapper({header, body, footer, variant = 'default'}: Props) {
    return (
        <section className={clsx('nm-panel', { 'nm-panel--chat': variant === 'chat' })}>
            <header className='nm-panel__head'>
                {typeof (header) === 'string' ? (
                    <h2 className='nm-panel__title'>
                        {header}
                    </h2>
                ) : (
                    <>{header}</>
                )}
            </header>
            <div className='nm-panel__body'>
                {body}
            </div>
            {footer && (
                <footer className='nm-panel__foot'>
                    {footer}
                </footer>
            )}
        </section>
    )
}
