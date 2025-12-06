import styled from 'styled-components';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;


const ModalContent = styled.div`
  width: 70%;
  height: auto;
  background: rgb(31,37,47);
  border: 2px solid #4a5568;
  border-radius: 8px;
   
`;

const Modal = ({ children, onClose }: { children: React.ReactNode, onClose: () => void }) => {
  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        {children}
      </ModalContent>
    </ModalOverlay>
  );
};

export default Modal;