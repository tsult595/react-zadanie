import styled from 'styled-components';
import equimpentImgLeft from '../assets/list title leftside.png';
import equimpentImgCenter from '../assets/list title center.png';
import equimpentImgRight from '../assets/list title right side.png';

const EquipmentSection = styled.div`
  width: 1136px;
  height: 32px;
  display: flex;
  align-items: center;
  position: relative;
`;


const EquipmentSectionLeft = styled.div`    
  width: 22px;
  height: 100%;
  background-image: url('${equimpentImgLeft}');
  background-size: contain;
  background-repeat: no-repeat;
`;

const EquipmentSectionCenter = styled.div`    
  flex: 1;
  height: 100%;
  background-image: url('${equimpentImgCenter}');
  background-size: cover;
  background-repeat: repeat-x;
`;

const EquipmentSectionCenterText = styled.h1`
  font-family: 'open sans', sans-serif;
  font-size: 18px;
  color: rgba(150, 145, 145, 0.9);
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  margin: 0;
`;

const EquipmentSectionRight = styled.div`    
  width: 21px;
  height: 100%;
  background-image: url('${equimpentImgRight}');
  background-size: contain;
  background-repeat: no-repeat;
`;



const EquipmentCardComponent = () => {
  return (
      <EquipmentSection>
          <EquipmentSectionLeft />
          <EquipmentSectionCenter />
          <EquipmentSectionCenterText>Equipment</EquipmentSectionCenterText>
          <EquipmentSectionRight />
      </EquipmentSection>
  )
}

export default EquipmentCardComponent