import styled, { css } from 'styled-components';
import optionsButtonRepair from '../assets/repair.png';
import optionsButtonUpgrade from '../assets/upgrade.png';
import heroFrame from '../assets/heroFrame.png';

const OptionsButtonSectionFrame = css`
   border-image-slice: 8 fill;
   border-image-repeat: round; 
   border-style: solid;
   border-width: 8px;
   border-image-source: url('${heroFrame}');
`;

const OptionsFrame = styled.div`
  width: 1136px;
  height: 80px;
  ${OptionsButtonSectionFrame}
  display: flex;
  align-items: center;
  justify-content: center;
`;

const OptionsButtonSection = styled.div`
  width: 1120px;
  height: 64px;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
`;


const OptionsButtonSectionButtonRepair = styled.div`
  width: 168px;
  height: 48px;
  background-image: url('${optionsButtonRepair}');
  background-size: contain;
  background-repeat: no-repeat;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;


const OptionsButtonSectionButtonUpgrade = styled.div`
  width: 168px;
  height: 48px;
  background-image: url('${optionsButtonUpgrade}');
  background-size: contain;
  background-repeat: no-repeat;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;



const OptionsButtonCardComponent = () => {
  return (
     <OptionsFrame>
          <OptionsButtonSection>
            <OptionsButtonSectionButtonRepair />
            <OptionsButtonSectionButtonUpgrade />
          </OptionsButtonSection>
    </OptionsFrame>
  )
}

export default OptionsButtonCardComponent