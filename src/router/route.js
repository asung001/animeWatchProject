import AnimeCardPage from "../pages/AnimeCardPage.jsx";
import AnimeTitleWatch from "../pages/AnimeTitleWatch.jsx";
import Catalog from "../pages/Catalog.jsx";
import RandomTitlesPage from "../pages/RandomTitlesPage.jsx";

const ComingSoon = () => (
  <div className="App">
    <h1 style={{textAlign: 'center'}}>Comming Soon</h1>
  </div>
);

export const routes = [
  {path: '/home', element: <ComingSoon />},
  {path: '/catalog', element: <Catalog />},
  {path: '/anime/:id', element: <AnimeCardPage />},
  {path: '/anime/watch/:id', element: <AnimeTitleWatch />},
  {path: '/', element: <ComingSoon />},   
  {path: '/titles/random', element: <RandomTitlesPage />},   
];