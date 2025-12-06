import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import GameCards from './components/GameCads';
import Navigation from './components/Navigation';
import { createGlobalStyle } from 'styled-components';
import NewGameCard from './components/NewGameCard';
import TextFlex from './components/TextFlex';
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body, html, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
`;

const AppContent = () => {
  const location = useLocation();
  
  return (
    <>
      <GlobalStyle />
      {location.pathname !== '/game-cards' && <Navigation />}
      
      <Routes>
        <Route path="/game-cards" element={<GameCards />} />
        <Route path="/new-game-card" element={<NewGameCard />} />
        <Route path="/text-flex" element={<TextFlex />} />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App