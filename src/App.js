import { BrowserRouter } from 'react-router-dom';
import Header from './component/Header/Header';
import './styles/App.css';
import AppRouter from './component/AppRouter';
import { AnimeProvider } from './context/AnimeContext';
import { AnimeInfoProvider } from './context/AnimeInfoContext';
import { SearchedAnimeProvider } from './context/SeachedAnimeContext';
import { useRef } from 'react';

const App = () => {
  return (
    <div className='cont'>
      <AnimeInfoProvider>
        <AnimeProvider>
          <SearchedAnimeProvider>
            <BrowserRouter>
              <Header />
              <div className="content"><AppRouter /></div>
            </BrowserRouter>
          </SearchedAnimeProvider>
        </AnimeProvider>
      </AnimeInfoProvider>
    </div>
  );
};

export default App;



