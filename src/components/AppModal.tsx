import { Button, ButtonProps, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@nextui-org/react';
import { ReactNode } from 'react';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    header?: string;
    body: ReactNode;
    footerButtons?: ButtonProps[];
    imageModal?: boolean;
}

export default function AppModal({ isOpen, onClose, header, body, footerButtons, imageModal }: Props) {
    
    const handleClose = () => {
        setTimeout(() => onClose(), 10);
    }
    
    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            placement='center'
            size={imageModal ? '2xl' : 'md'}
            backdrop='blur'
            classNames={{
                base: imageModal ? 'overflow-hidden' : '',
                body: imageModal ? 'p-0' : ''
            }}
            motionProps={{
                variants: {
                    enter: { y: 0, opacity: 1, transition: { duration: 0.25 } },
                    exit: { y: 24, opacity: 0, transition: { duration: 0.2 } }
                }
            }}
        >
            <ModalContent>
                {!imageModal &&
                <ModalHeader className='flex flex-col gap-1'>{header}</ModalHeader>}
                <ModalBody>{body}</ModalBody>
                {!imageModal &&
                <ModalFooter>
                    {footerButtons && footerButtons.map((props: ButtonProps, index) => (
                        <Button {...props} key={index}>
                            {props.children}
                        </Button>
                    ))}
                </ModalFooter>}
            </ModalContent>
        </Modal>
    )
}
