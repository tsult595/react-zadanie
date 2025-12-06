import styled from 'styled-components';
import buttonHeaderLeft from '../assets/building.png';
import mainHeaderRight from '../assets/button.png';
import headerDownImage from '../assets/image.png';

const MainHeader = styled.div`
  width: 100%;
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: -3px;
`;

const MainHeaderButtonLeft = styled.div`
  width: 200px;
  height: 56px;
  background-image: url('${buttonHeaderLeft}');
  background-size: contain;
  background-repeat: no-repeat;
`;

const MainHeaderTitle = styled.div`
  width: 880px;
  height: 56px;  
  background-color: rgba(0, 0, 0, 0.5);  
  border-radius: 4px;
  border: 3px solid rgba(27,32,41);
`;

const MainHeaderTitleText = styled.h1`
  font-family: 'open sans', sans-serif;
  font-size: 16px;
  color: rgba(150, 145, 145, 0.9);
  text-align: center;
  line-height: 56px;
  margin: 0;
`;

const MainHeaderButtonRight = styled.div`
  width: 56px;
  height: 56px;
  background-image: url('${mainHeaderRight}');
  background-size: contain;
  background-repeat: no-repeat;
`;

const ImageHeaderDown = styled.div`
  width: 100%;
  height: 15px; 
  background-image: url('${headerDownImage}');
  background-size: cover;
`;

interface HeaderComponentProps {
  title?: string;
}

const HeaderComponent = ({ title = "Here you can look at your character, change equipment and pockets for battle" }: HeaderComponentProps) => {
  return (
    <>
      <MainHeader>    
        <MainHeaderButtonLeft />
        <MainHeaderTitle>
          <MainHeaderTitleText>{title}</MainHeaderTitleText>
        </MainHeaderTitle>
        <MainHeaderButtonRight />
      </MainHeader>
      <ImageHeaderDown />
    </>
  );
};

export default HeaderComponent;