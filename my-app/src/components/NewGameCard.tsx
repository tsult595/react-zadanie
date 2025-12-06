import styled, { css } from 'styled-components';
import frameMain from '../assets/frameMain.png';
import backgroundImage from '../assets/background.png';
import HeaderComponent from './HeaderComponent';
import BottonComponent from './BottonComponent';
import HeroComponent from './HeroComponent';
import OptionsButtonCardComponent from './OptionsButtonCardComponent';
import EquipmentCardComponent from './EquipmentCardComponent';

const Frame32 = css`
  border-style: solid;
  border-width: 32px;
  border-image-source: url('${frameMain}');
  border-image-slice: 32 fill;
  border-image-repeat: round;
`;

const MainPageBackground = styled.div`
  width: 100vw;
  height: 100vh;
  background-image: url('${backgroundImage}');
  background-size: cover;
  background-position: center;
`;

const Container = styled.div`
  max-width: 1200px;
  min-height: 650px;    
  max-height: 976px;
  ${Frame32}
  margin: auto; 
`; 

const NewGameCard = () => {
  return (
    <MainPageBackground>
      <Container>
        <HeaderComponent />
        <OptionsButtonCardComponent />
        <EquipmentCardComponent />
        <HeroComponent durationInMinutes={50} />
        <BottonComponent />
      </Container> 
    </MainPageBackground>
  );
};

export default NewGameCard;