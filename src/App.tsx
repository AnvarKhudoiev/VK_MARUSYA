import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { MainLayout } from "./layout/MainLayout";
import { Profile } from "./pages/ProfilePage/Profile";
import { FetchMoviePage } from "./pages/MoviePage/FetchMoviePage";
import { Genres } from "./pages/GenresPage/Genres";
import { GenreMoviePage } from "./pages/GenreMoviePage/GenreMoviePage";
import { IsAuth } from "./utils/IsAuth";
import { useCallback, useState } from "react";
import { FavoriteCloseProvider } from "./provider/FavoriteCloseProvider";

function App() {
  const [isFinder, setIsFinder] = useState(false);

  const handleFinder = useCallback(() => setIsFinder(true), [])

  return (

    <BrowserRouter>
      <FavoriteCloseProvider isFinder={isFinder} onOpen={handleFinder} setIsFinder={setIsFinder}>
        <Routes>
          <Route path="/" element={<MainLayout />} />
          <Route path="/profile" element={<IsAuth><Profile /></IsAuth>} />
          <Route path="/genres" element={<Genres />} />
          <Route path="/genres/:genreName" element={<GenreMoviePage />} />
          <Route path="/movie/:id" element={<FetchMoviePage />} />
        </Routes>
      </FavoriteCloseProvider>
    </BrowserRouter>
  );
}

export default App;
