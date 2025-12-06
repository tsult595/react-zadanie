import styled, { css } from 'styled-components';
import backgroundImage from '../assets/background.png';
import { useState } from 'react';


import ButtonImg from '../assets/button.png';
import Building from '../assets/building.png';
import Upper from '../assets/primarty title side top 3.png';
import Left from '../assets/primarty title corner.png';
import DescriptionLine from '../assets/primarty title side top 3.png';
import MainLineLeft from '../assets/frame primary side 1.png';
import MainLineRight from '../assets/frame primary side 1.png';
import ButtonRightSide from '../assets/rightside.png'; 
import ButtonLeftSide from '../assets/leftside.png'; 
import StoneImageLeft from '../assets/list title leftside.png';
import StoneImageRight from '../assets/list title right side.png';
import StoneImageCenter from '../assets/list title center.png';
import UpperLine from '../assets/upperLine.png';
import MasterOne from '../assets/master.png';
import MasterTwo from '../assets/master2.png';
import RedButton from '../assets/red.png';
import BlueButton from '../assets/stop.png';
import Modal from './Modal';

const Container = styled.div`
  width: 100vw;
  height: 100vh;
  background-image: url('${backgroundImage}');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  margin: 0;
  padding: 0;
  overflow: hidden;
`;

const TopDecoration = styled.img`
  width: 100%;
  display: block;
  url: url('../assets/primarty title side top 3.png');
`;

const BottomDecoration = styled.img`
  width: 100%;
  display: block;
  
`;

const ModalHeader = styled.div`
  display: flex;
  width: 100%;
  height: 50px;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
`;

const CornerDecoration = styled.img`
  height: 100%;
  width: auto;
  object-fit: contain;
  url: url('../assets/primarty title corner.png');
`;

export const Frame32 = css`
 border-image-source: url('../assets/frameMain.png');
 border-image-slice: 32 32 32 32;
 border-image-width: 30px 32px 32px 32px;
 border-image-repeat: rounded rounded;
`;

const HeaderBuilding = styled.img`
  width: 175px;
  height: 100%;
  object-fit: contain;
`;

const HeaderButton = styled.img`
  width: 50px;
  height: 90%;
  object-fit: contain;
`;

const HeaderDescription = styled.div`
  font-size: 16px;
  font-weight: 400;
  line-height: 1.4;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  background-color: black;
  height: 100%;
  font-family: 'open sans', sans-serif;
  color: white;
  padding: 0 10px;
  
  p {
    margin: 0;
  }
`;

const ContentWrapperOuter = styled.div`
  display: flex;
  width: 100%;
  gap: 5px;
  align-items: stretch;
`;

const LeftMainDecoration = styled.img`
  width: 20px;
  height: auto;
  object-fit: fill;
`;

const RightMainDecoration = styled.img`
  width: 20px;
  height: auto;
  object-fit: fill;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 10px;
`;

const DownWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: 5px;
`;

const LineDecoration = styled.img`
  height: 100%;
  width: 5px;
  object-fit: contain;
`;

const MasterOneIMG = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

const ButtonsSection = styled.div`
  display: flex;
  width: 100%;
  height: 75px;
  background-color: rgba(5, 5, 5, 0.5);
  border-radius: 4px;
  border: 3px solid rgba(53, 61, 77, 1);
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 10px;
`;

const ButtonWrapper = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
`;

const GameButton = styled.button`
  position: relative;
  width: 160px;
  height: 45px;
  background: linear-gradient(180deg, 
    #1a202c 0%,
    #2d3748 15%,
    #4a5568 30%,
    #5a6678 50%,
    #4a5568 70%,
    #2d3748 85%,
    #1a202c 100%
  );
  color: #C5D4E3;
  letter-spacing: 3px;
  font-size: 16px;
  font-weight: 700;
  font-family: 'open sans', sans-serif;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  padding: 0 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);

  &:hover {
    background: linear-gradient(180deg, 
      #2a303c 0%,
      #3d4758 15%,
      #5a6678 30%,
      #6a7688 50%,
      #5a6678 70%,
      #3d4758 85%,
      #2a303c 100%
    );
    box-shadow: 0 6px 8px rgba(0, 0, 0, 0.4);
  }

  &:active {
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }
`;

const ButtonsFrames = styled.img`
  height: 100%;
  width: auto;
  object-fit: contain;
`;

const UpperDecorationLine = styled.img`
  height: auto;
  width: 95%;
  margin: 0 auto;
  display: block;
`;

const StoneSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60%;
  margin: 0 auto;
  height: 30px;
  gap: 0;
  position: relative;
`;

const StoneImageLeftStyled = styled.img`
  height: 100%;
  width: auto;
  object-fit: contain;
`;

const StoneImageCenterStyled = styled.img`
  height: 95%;
  flex: 1;
  object-fit: fill;
`;

const StoneImageRightStyled = styled.img`
  height: 100%;
  width: auto;
  object-fit: contain;
`;

const StoneText = styled.h1`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 18px;
  color: #a2aab3ff;
  font-family: 'open sans', sans-serif;
  font-weight: 700;
  margin: 0;
  text-transform: uppercase;
`;

const MainSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;    
  width: 95%;
  margin: 0 auto;
  height: 270px;
  border-radius: 4px;
  border: 3px solid rgba(44, 52, 66, 1);
  background-color: rgba(18,20,26);
  padding: 20px;
`;

const MasterDiv = styled.div`
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MasterDivCenterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  gap: 15px;
  padding: 0 20px;
`;

const MasterDivTime = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  color: #C5D4E3;
  font-family: 'open sans', sans-serif;
  font-size: 14px;
  width: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  padding: 10px;
  border: 3px solid rgba(44, 52, 66, 1);
`;

const TimeText = styled.span`
  font-weight: 400;
  color: #8B95A5;
`;

const TimeValue = styled.span`
  font-weight: 700;
  color: #C5D4E3;
`;

const MasterDivProgress = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  gap: 8px;
`;

const ProgressBarContainer = styled.div`
  width: 100%;
  height: 25px;
  background-color: rgba(20, 25, 35, 0.8);
  border: 2px dotted rgba(100, 120, 150, 0.5);
  border-radius: 4px;
  overflow: hidden;
  position: relative;
`;

const ProgressBarFill = styled.div<{ progress: number }>`
  width: ${props => props.progress}%;
  height: 100%;
  background: linear-gradient(90deg, #4169E1 0%, #6495ED 100%);
  transition: width 0.3s ease;
`;

const ProgressText = styled.span`
  font-weight: 700;
  color: #C5D4E3;
  font-size: 16px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

const MasterDivButtons = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
  justify-content: center;
`;

const ActionButtonImage = styled.img`
  width: 96px;
  height: 48px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
    filter: brightness(1.1);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const BottomSection = styled.div`
  width: 95%;
  margin: 0 auto;
  background-color: rgba(5, 5, 5, 0.8);
  border-radius: 4px;
  border: 3px solid rgba(44, 52, 66, 1);
  padding: 20px;
`;

const RulesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  font-family: 'open sans', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 16px;
`;

const RuleItem = styled.li`
  color: #8B95A5;
  padding: 5px 0;
  
  &::before {
    content: "• ";
    color: #C5D4E3;
    font-weight: bold;
    margin-right: 8px;
  }
`;

const HighlightText = styled.span`
  color: #D9534F;
  font-weight: 600;
`;

const YellowText = styled.span`
  color: #F0AD4E;
  font-weight: 600;
`;

const GameCards = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [progress] = useState(12);

  return (
    <Container>
      
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <TopDecoration src={Upper} alt="Upper Decoration" />
          
          <ModalHeader>
            <CornerDecoration src={Left} alt="Left corner" />
            <HeaderBuilding src={Building} alt="Building" />
            <CornerDecoration src={Left} alt="Left corner" />
            
            <HeaderDescription>
              <LineDecoration src={DescriptionLine} alt="Line" />
              <LineDecoration src={DescriptionLine} alt="Line" />
            </HeaderDescription>
            
            <CornerDecoration src={Left} alt="Left corner" />
            <HeaderButton src={ButtonImg} alt="Button" />
            <CornerDecoration src={Left} alt="Left corner" />
          </ModalHeader>
          
          <BottomDecoration />
          
          <ContentWrapperOuter>
            <LeftMainDecoration src={MainLineLeft} alt="Left Decoration" />
          
            <ContentWrapper>
              <DownWrapper>
                <ButtonsSection>
                  <ButtonWrapper>
                    <ButtonsFrames src={ButtonLeftSide} alt="Left Frame" />
                    <GameButton>UPGRADE</GameButton>
                    <ButtonsFrames src={ButtonRightSide} alt="Right Frame" />
                  </ButtonWrapper>
                  
                  <ButtonWrapper>
                    <ButtonsFrames src={ButtonLeftSide} alt="Left Frame" />
                    <GameButton>REPAIR</GameButton>
                    <ButtonsFrames src={ButtonRightSide} alt="Right Frame" />
                  </ButtonWrapper>
                </ButtonsSection>
              </DownWrapper>

              <StoneSection>
                <StoneImageLeftStyled src={StoneImageLeft} alt="Stone Left" />
                <StoneImageCenterStyled src={StoneImageCenter} alt="Stone Center" />
                <StoneText>Equipment</StoneText>
                <StoneImageRightStyled src={StoneImageRight} alt="Stone Right" />
              </StoneSection>

              <UpperDecorationLine src={UpperLine} alt="Upper Decoration Line" />

              <MainSection>
                <MasterDiv>
                  <MasterOneIMG src={MasterOne} alt="Master One" />
                </MasterDiv>

                <MasterDivCenterWrapper>
                  <MasterDivTime>
                    <TimeText>Duration:</TimeText>
                    <TimeValue>24d</TimeValue>
                    <TimeText>Current time:</TimeText>
                    <TimeValue>2d 32h 41m</TimeValue>
                  </MasterDivTime>

                  <MasterDivProgress>
                    <ProgressBarContainer>
                      <ProgressBarFill progress={progress} />
                      <ProgressText>Progress: {progress}%</ProgressText>
                    </ProgressBarContainer>
                  </MasterDivProgress>

                  <MasterDivButtons>
                    <ActionButtonImage src={RedButton} alt="Stop Button" />
                    <ActionButtonImage src={BlueButton} alt="Boost Button" />
                  </MasterDivButtons>
                </MasterDivCenterWrapper>

                <MasterDiv>
                  <MasterOneIMG src={MasterTwo} alt="Master Two" />
                </MasterDiv>
              </MainSection>

              <BottomSection>
                <RulesList>
                  <RuleItem>
                    Sacrificed items will be <HighlightText>burnt</HighlightText> after upgrade start
                  </RuleItem>
                  <RuleItem>
                    You need experience to make upgrades
                  </RuleItem>
                  <RuleItem>
                    You could upgrade only 1 item per time
                  </RuleItem>
                  <RuleItem>
                    Time of upgrading progress depends on <YellowText>durability</YellowText> of sacrificed items
                  </RuleItem>
                  <RuleItem>
                    Etcetera...
                  </RuleItem>
                </RulesList>
              </BottomSection>
            </ContentWrapper>
           
            <RightMainDecoration src={MainLineRight} alt="Right Decoration" />
          </ContentWrapperOuter>
           
          <TopDecoration src={Upper} alt="Upper Decoration" />
        </Modal>
      )}
    </Container>
  );
};

export default GameCards;