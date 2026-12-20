'use client';

import { signOutUser } from '@/app/actions/authActions';
import { transformImageUrl } from '@/lib/util';
import { Avatar, Dropdown, DropdownItem, DropdownMenu, DropdownSection, DropdownTrigger } from '@nextui-org/react'
import Link from 'next/link'
import React from 'react'
import { HiOutlineArrowLeftOnRectangle, HiOutlinePencilSquare, HiOutlinePhoto } from 'react-icons/hi2';

type Props = {
    userInfo: {name: string | null; image: string | null;} | null
}

export default function UserMenu({userInfo}: Props) {
  return (
    <Dropdown placement='bottom-end'>
        <DropdownTrigger>
            <Avatar 
                isBordered
                as='button'
                className='transition-transform'
                color='primary'
                name={userInfo?.name || 'Account'}
                size='sm'
                src={transformImageUrl(userInfo?.image) || '/images/user.png'}
            />
        </DropdownTrigger>
        <DropdownMenu variant='flat' aria-label='Account menu'>
            <DropdownSection showDivider>
                <DropdownItem
                    isReadOnly
                    as='span'
                    className='h-12 opacity-100'
                    key='signed-in-as'
                    textValue={`Signed in as ${userInfo?.name ?? 'you'}`}
                >
                    <span className='block text-xs text-default-500'>Signed in as</span>
                    <span className='block font-semibold'>{userInfo?.name}</span>
                </DropdownItem>
            </DropdownSection>
            <DropdownSection showDivider>
                <DropdownItem
                    as={Link}
                    href='/members/edit'
                    key='edit-profile'
                    startContent={<HiOutlinePencilSquare size={18} aria-hidden='true' />}
                >
                    Edit profile
                </DropdownItem>
                <DropdownItem
                    as={Link}
                    href='/members/edit/photos'
                    key='edit-photos'
                    startContent={<HiOutlinePhoto size={18} aria-hidden='true' />}
                >
                    My photos
                </DropdownItem>
            </DropdownSection>
            <DropdownSection>
                <DropdownItem
                    color='danger'
                    onClick={async () => signOutUser()}
                    key='log-out'
                    startContent={<HiOutlineArrowLeftOnRectangle size={18} aria-hidden='true' />}
                >
                    Log out
                </DropdownItem>
            </DropdownSection>
        </DropdownMenu>
    </Dropdown>
  )
}
