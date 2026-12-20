import AppModal from '@/components/AppModal';
import PresenceAvatar from '@/components/PresenceAvatar';
import { splitStamp } from '@/lib/chat';
import { transformImageUrl, truncateString } from '@/lib/util';
import { MessageDto } from '@/types'
import { ButtonProps, useDisclosure } from '@nextui-org/react';
import clsx from 'clsx';
import React from 'react'
import { HiOutlineTrash } from 'react-icons/hi2';
import { PiSpinnerGap } from 'react-icons/pi';

type Props = {
    item: MessageDto;
    isOutbox: boolean;
    onOpen: () => void;
    deleteMessage: (message: MessageDto) => void;
    isDeleting: boolean;
}

// One conversation row. The row itself opens the chat; the delete button is a sibling,
// so there are never buttons nested inside buttons.
export default function MessageTableCell({ item, isOutbox, onOpen, deleteMessage, isDeleting }: Props) {
    const { isOpen, onOpen: onOpenModal, onClose } = useDisclosure();

    const isUnread = !item.dateRead && !isOutbox;
    const name = isOutbox ? item.recipientName : item.senderName;
    const { date, time } = splitStamp(item.created);

    const onConfirmDeleteMessage = () => {
        deleteMessage(item);
        onClose();
    }

    const footerButtons: ButtonProps[] = [
        {color: 'default', variant: 'flat', onClick: onClose, children: 'Cancel'},
        {color: 'danger', onClick: onConfirmDeleteMessage, children: 'Delete'},
    ];

    return (
        <li className={clsx('nm-row', { 'nm-row--unread': isUnread })}>
            <button type='button' className='nm-row__open' onClick={onOpen}>
                <PresenceAvatar
                    userId={isOutbox ? item.recipientId : item.senderId}
                    src={transformImageUrl(isOutbox ? item.recipientImage : item.senderImage)}
                />
                <span className='nm-row__main'>
                    <span className='nm-row__top'>
                        <span className='nm-row__name'>{name}</span>
                        <span className='nm-row__time'>{date}{time && `, ${time}`}</span>
                    </span>
                    <span className='nm-row__text'>
                        {isOutbox && 'You: '}{truncateString(item.text, 90)}
                    </span>
                </span>
                {isUnread && <span className='nm-row__dot' aria-label='Unread' />}
            </button>

            <button
                type='button'
                className='nm-row__delete'
                onClick={() => onOpenModal()}
                disabled={isDeleting}
                aria-label={`Delete message from ${name}`}
            >
                {isDeleting
                    ? <PiSpinnerGap size={20} className='animate-spin' aria-hidden='true' />
                    : <HiOutlineTrash size={20} aria-hidden='true' />}
            </button>

            <AppModal 
                isOpen={isOpen}
                onClose={onClose}
                header='Delete this message?'
                body={<p>This cannot be undone.</p>}
                footerButtons={footerButtons}
            />
        </li>
    )
}
