import { BsChatHeartFill } from 'react-icons/bs';

type Props = {
    size?: 'md' | 'lg';
}

export default function Brand({ size = 'md' }: Props) {     
    return (
        <span className={size === 'lg' ? 'nm-brand__inner nm-brand__inner--lg' : 'nm-brand__inner'}>
            <span className='nm-brand__mark' aria-hidden='true'>
                <BsChatHeartFill size={size === 'lg' ? 24 : 18} />
            </span>
            <span className='nm-brand__word'>OreOfeSa</span>
        </span>
    )
}
