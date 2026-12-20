import { Button } from '@nextui-org/react';
import { FaGithub } from 'react-icons/fa';
import {FcGoogle} from 'react-icons/fc';
import {signIn} from 'next-auth/react';

export default function SocialLogin() {

    const onClick = (provider: 'google' | 'github') => {
        signIn(provider, {
            callbackUrl: '/members'
        })
    }

    return (
        <div className='nm-social'>
            <div className='nm-divider'><span>or continue with</span></div>
            <div className='nm-social__buttons'>
                <Button
                    size='lg'
                    fullWidth
                    variant='bordered'
                    startContent={<FcGoogle size={20} aria-hidden='true' />}
                    onClick={() => onClick('google')}
                >
                    Google
                </Button>
                <Button
                    size='lg'
                    fullWidth
                    variant='bordered'
                    startContent={<FaGithub size={20} aria-hidden='true' />}
                    onClick={() => onClick('github')}
                >
                    GitHub
                </Button>
            </div>
        </div>
    )
}
