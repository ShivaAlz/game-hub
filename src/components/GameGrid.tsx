import useGames from "../hooks/useGames";
import { Box, Button, SimpleGrid, Text } from "@chakra-ui/react";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import GameCardContainer from "./GameCardContainer";
import { GameQuery } from "../App";

interface Props {
  gameQuery: GameQuery;
}

const GameGrid = ({ gameQuery }: Props) => {
  const { data, errors, isLoading, hasMore, loadMore, page } =
    useGames(gameQuery);
  const skeletons = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <Box padding="10px">
      {errors && <Text color="red.400">{errors}</Text>}
      <SimpleGrid columns={{ sm: 1, md: 2, lg: 3, xl: 4 }} spacing={6}>
        {data.map((game) => (
          <GameCardContainer key={game.id}>
            <GameCard game={game} />
          </GameCardContainer>
        ))}
        {isLoading &&
          page === 1 &&
          skeletons.map((skeleton) => (
            <GameCardContainer key={skeleton}>
              <GameCardSkeleton />
            </GameCardContainer>
          ))}
      </SimpleGrid>
      {!isLoading && !errors && data.length === 0 && (
        <Text marginY={10} textAlign="center" color="gray.500">
          No games found. Try another search or filter.
        </Text>
      )}
      {hasMore && (
        <Box textAlign="center" marginY={8}>
          <Button
            onClick={loadMore}
            isLoading={isLoading && page > 1}
            loadingText="Loading..."
            colorScheme="purple"
            size="lg"
            borderRadius="full"
          >
            Load more games
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default GameGrid;
