import { Box, Button, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import GameCard from "../components/GameCard";
import GameCardContainer from "../components/GameCardContainer";
import useFavorites from "../hooks/useFavorites";

const FavoritesPage = () => {
  const { favorites } = useFavorites();

  return (
    <Box padding={5}>
      <Heading as="h1" marginBottom={2} fontSize="5xl">
        My Games
      </Heading>
      <Text color="gray.500" marginBottom={6}>
        Saved in this browser. Tap the heart on any game to add or remove it.
      </Text>
      {favorites.length === 0 ? (
        <Box textAlign="center" marginY={16}>
          <Text fontSize="xl" marginBottom={4}>
            No favorites yet 💜
          </Text>
          <Button as={RouterLink} to="/" colorScheme="purple" borderRadius="full">
            Browse games
          </Button>
        </Box>
      ) : (
        <SimpleGrid columns={{ sm: 1, md: 2, lg: 3, xl: 4 }} spacing={6}>
          {favorites.map((game) => (
            <GameCardContainer key={game.id}>
              <GameCard game={game} />
            </GameCardContainer>
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
};

export default FavoritesPage;
