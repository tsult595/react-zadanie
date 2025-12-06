import styled, { css } from 'styled-components';
import { useState, useEffect } from 'react';
import heroFrame from '../assets/heroFrame.png';
import repairImageRight from '../assets/repairSlotRight.png';
import stopButtonImage from '../assets/red.png';
import boostButtonImage from '../assets/stop.png';
import progressBarImage from '../assets/increase.png';
import repairImageLeft from '../assets/repairSlot.png';
import heroBorderTime from '../assets/timeborder.png';
import heroBorderProgress from '../assets/progressborder.png';

const FrameHero = css`
  border-style: solid;
  border-width: 8px;
  border-image-source: url('${heroFrame}');
  border-image-slice: 8 fill;
  border-image-repeat: round;
`;

const FrameBorderTime = css`
  border-style: solid;
  border-width: 8px;
  border-image-source: url('${heroBorderTime}');
  border-image-slice: 8 fill;
  border-image-repeat: round;
`;

const BorderTimeFrame = styled.div`
  width: 776px;
  height: 44px;
  ${FrameBorderTime}
  display: flex;
  align-items: center;
  justify-content: center;
`;

const FrameBorderProgress = css`
  border-style: solid;
  border-width: 8px;
  border-image-source: url('${heroBorderProgress}');
  border-image-slice: 8 fill;
  border-image-repeat: round;
`;

const BorderProgressFrame = styled.div`
  width: 776px;
  height: 44px;
  ${FrameBorderProgress}
  display: flex;
  align-items: center;
  justify-content: center;
`;

const HeroMainFrame = styled.div`
  width: 1136px;
  height: 260px;
  ${FrameHero}
`;

const HeroSection = styled.div`
  width: 1127px;
  height: 244px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 19px;
`;

const ImageRepairContainerLeft = styled.div`
  width: 140px;
  height: 212px;
  background-image: url('${repairImageLeft}');
  background-size: contain;
  background-repeat: no-repeat;
`;

const ImageRepairContainerRight = styled.div`
  width: 140px;
  height: 212px;
  background-image: url('${repairImageRight}');
  background-size: contain;
  background-repeat: no-repeat;
`;

const HeroSectionCenter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 770px;
  height: 212px;
`;

const HeroSectionCenterTime = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  width: 776px;
  height: 39px;
  background-color: rgba(0, 0, 0, 0.8);
  color: #C5D4E3;
  font-family: 'open sans', sans-serif;
  font-size: 14px;
`;

const TimeText = styled.span`
  font-weight: 400;
  color: #8B95A5;
`;

const TimeValue = styled.span`
  font-weight: 700;
  color: #C5D4E3;
`;  

const HeroSectionProgress = styled.div`
  width: 776px;
  height: 38px;
  background-color: rgba(20, 25, 35, 0.8);
  overflow: hidden;
  position: relative;
`;

const ProgressBarFill = styled.div<{ $progress: number }>`
  width: ${props => props.$progress}%;
  height: 100%;
  background-image: url('${progressBarImage}');
  background-size: auto 100%;
  background-repeat: repeat-x;
  background-position: left center;
  transition: width 0.3s ease;
`;

const ProgressText = styled.span`
  font-weight: 700;
  font-family: 'open sans', sans-serif;
  color: #C5D4E3;
  font-size: 16px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
`;

const HeroSectionButtonWrapper = styled.div`
  width: 200px;
  height: 48px;
  display: flex;
  gap: 12px;
`;

const HeroButtonStop = styled.div<{ $isRunning: boolean }>`
  width: 96px;
  height: 48px;
  background-image: url('${stopButtonImage}');
  background-size: contain;
  background-repeat: no-repeat;
  cursor: pointer;
  transition: transform 0.2s;
  opacity: ${props => props.$isRunning ? 1 : 0.5};

  &:hover {
    transform: scale(1.05);
  }
`;

const HeroButtonBoost = styled.div`
  width: 96px;
  height: 48px;
  background-image: url('${boostButtonImage}');
  background-size: contain;
  background-repeat: no-repeat;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;

interface HeroComponentProps {
  durationInMinutes?: number;
}

const HeroComponent = ({ durationInMinutes = 3600 }: HeroComponentProps) => {
  const totalSeconds = durationInMinutes * 60;
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning || remainingSeconds <= 0) return;

    const timer = setInterval(() => {
      setRemainingSeconds(prev => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, remainingSeconds]);

  const formatTime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else {
      return `${minutes}m ${secs}s`;
    }
  };

const formatDuration = (seconds: number) => {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (days > 0) {
    return `${days}d ${hours}h`;
  } else if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else {
    return `${minutes}m`;
  }
};

  const progress = ((totalSeconds - remainingSeconds) / totalSeconds) * 100;

  const handleStop = () => {
  setIsRunning(prev => !prev);
};

  const handleBoost = () => {
    setRemainingSeconds(prev => Math.max(0, prev - 300)); 
  };

  return (
    <HeroMainFrame>
      <HeroSection>
        <ImageRepairContainerLeft />
        <HeroSectionCenter>
          <BorderTimeFrame>
            <HeroSectionCenterTime> 
              <TimeText>Duration:</TimeText>
              <TimeValue>{formatDuration(totalSeconds)}</TimeValue>
              <TimeText>Current time:</TimeText>
              <TimeValue>{formatTime(remainingSeconds)}</TimeValue>
            </HeroSectionCenterTime>
          </BorderTimeFrame>
          <BorderProgressFrame>
            <HeroSectionProgress>
              <ProgressBarFill $progress={progress} />
              <ProgressText>Progress: {Math.round(progress)}%</ProgressText>
            </HeroSectionProgress>
          </BorderProgressFrame>
          <HeroSectionButtonWrapper>
           <HeroButtonStop $isRunning={isRunning} onClick={handleStop} />
            <HeroButtonBoost onClick={handleBoost} />
          </HeroSectionButtonWrapper>
        </HeroSectionCenter>
        <ImageRepairContainerRight />       
      </HeroSection>
    </HeroMainFrame>
  );
};

export default HeroComponent;