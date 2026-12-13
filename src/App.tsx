import { Box } from "@chakra-ui/react";
import { useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Genre } from "./hooks/useGenres";
import { Platform } from "./hooks/useGames";
import HomePage from "./pages/HomePage";
import GameDetailPage from "./pages/GameDetailPage";
import FavoritesPage from "./pages/FavoritesPage";

export interface GameQuery {
  genre: Genre | null;
  platform: Platform | null;
  sortOrder: string;
  searchText: string;
}

function App() {
  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery);
  const navigate = useNavigate();

  return (
    <Box>
      <Navbar
        onSearch={(searchText) => {
          setGameQuery({ ...gameQuery, searchText });
          navigate("/"); // searching from another page goes back to the list
        }}
        onHome={() => setGameQuery({} as GameQuery)}
      />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage gameQuery={gameQuery} onChange={setGameQuery} />
          }
        />
        <Route path="/games/:slug" element={<GameDetailPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route
          path="*"
          element={
            <HomePage gameQuery={gameQuery} onChange={setGameQuery} />
          }
        />
      </Routes>
    </Box>
  );
}

export default App;
