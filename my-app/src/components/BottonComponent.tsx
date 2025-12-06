import styled, { css } from 'styled-components';
import heroFrame from '../assets/heroFrame.png';


const FrameBotton = css`
   border-style: solid;
  border-width: 8px;
  border-image-source: url('${heroFrame}');
  border-image-slice: 8 fill;
  border-image-repeat: round;
`;


const BottonFrame = styled.div`
  width: 1136px;
  height: 147px;
  ${FrameBotton}
`;


const BottomSection = styled.div`
  width: 1123px;
  height: 137px;
  margin: 0 auto;
  background-color: rgba(18,20,26);
  border: 2px solid rgba(44, 52, 66, 1);
  border-radius: 4px;
  padding: 24px 24px;
`;

const RuleItem = styled.li`
  color: #767f8eff;
  padding: 5px 0;
  
  &::before {
    content: "• ";
    color: #C5D4E3;
    font-weight: bold;
    margin-right: 8px;
    letter-spacing: 4px;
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

const RulesList = styled.ul`
  list-style: none;
  font-family: 'open sans', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 5px;
`;

const BottonComponent = () => {
  return (
     <BottonFrame>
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
            </BottonFrame>
  )
}

export default BottonComponent