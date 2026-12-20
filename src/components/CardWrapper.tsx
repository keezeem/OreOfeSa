import { Button } from '@nextui-org/react';
import { ReactNode } from 'react';
import { IconType } from 'react-icons/lib';

type Props = {
    body?: ReactNode;
    headerIcon: IconType;
    headerText: string;
    subHeaderText?: string;
    action?: () => void;
    actionLabel?: string;
    footer?: ReactNode;
}

export default function CardWrapper({ body, footer, headerIcon: Icon, headerText, subHeaderText, action, actionLabel }: Props) {
    return (
        <div className='nm-auth-card-wrap'>
            <section className='nm-auth-card'>
                <header className='nm-auth-card__head'>
                    <span className='nm-auth-card__icon'>
                        <Icon size={26} aria-hidden='true' />
                    </span>
                    <h1 className='nm-auth-card__title'>{headerText}</h1>
                    {subHeaderText && <p className='nm-auth-card__sub'>{subHeaderText}</p>}
                </header>
                {body && (
                    <div className='nm-auth-card__body'>
                        {body}
                    </div>
                )}
                {(action || footer) && (
                    <footer className='nm-auth-card__foot'>
                        {action && (
                            <Button onClick={action} fullWidth color='primary' size='lg'>
                                {actionLabel}
                            </Button>
                        )}
                        {footer && (
                            <>{footer}</>
                        )}
                    </footer>
                )}
            </section>
        </div>
    )
}
