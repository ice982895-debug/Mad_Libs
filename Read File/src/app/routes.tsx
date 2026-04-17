import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import ModeSelection from './pages/ModeSelection';
import StorySelection from './pages/StorySelection';
import GamePlay from './pages/GamePlay';
import Results from './pages/Results';
import Statistics from './pages/Statistics';
import Instructions from './pages/Instructions';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/mode-select',
    Component: ModeSelection,
  },
  {
    path: '/story-select/:modeId',
    Component: StorySelection,
  },
  {
    path: '/play/:modeId/:storyId',
    Component: GamePlay,
  },
  {
    path: '/results',
    Component: Results,
  },
  {
    path: '/statistics',
    Component: Statistics,
  },
  {
    path: '/instructions',
    Component: Instructions,
  },
]);
