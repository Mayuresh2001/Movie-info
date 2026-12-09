import { Route, Routes } from 'react-router';
import Home from './pages/Home';
import MovieDetailsView from './pages/MovieDetailsView';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detailed-view/:id" element={<MovieDetailsView />} />
        <Route path="/movie/:id" element={<MovieDetailsView />} />
        <Route path="/movieDetails/:id" element={<MovieDetailsView />} />
        <Route path="/movie-details/:id" element={<MovieDetailsView />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
