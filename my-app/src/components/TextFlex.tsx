import styled from 'styled-components';

const MainParent = styled.div`
    display: flex;
    width: 100%;
    height: 100vh;
    // flex-direction: column;
    justify-content: space-between;
    align-items: center;
    // align-items: flex-end;
    background-color: #1F252F;
    gap: 10px;
    overflow-x: auto;
    -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const TextChild = styled.div`
    flex-shrink: 0;
    background-color: #dfe5f0ff;
    width: 20%;
    height: 20%;
    `;



const TextFlex = () => {
  return (
    <MainParent>
      <TextChild />
      <TextChild />
      <TextChild />
      <TextChild />
      <TextChild />
      <TextChild />
      <TextChild />
      <TextChild />
      <TextChild />
    </MainParent>
  )
}

export default TextFlex