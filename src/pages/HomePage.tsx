import { Box, Flex, Grid, GridItem, Show } from "@chakra-ui/react";
import { GameQuery } from "../App";
import GameGrid from "../components/GameGrid";
import GameHeading from "../components/GameHeading";
import GenreList from "../components/GenreList";
import { PlatformSelector } from "../components/PlatformSelector";
import SortSelector from "../components/SortSelector";

interface Props {
  gameQuery: GameQuery;
  onChange: (query: GameQuery) => void;
}

const HomePage = ({ gameQuery, onChange }: Props) => {
  return (
    <Grid
      templateAreas={{
        base: `"main"`, //mobile
        lg: `"aside main"`, //large devices (wider than 1024)
      }}
      templateColumns={{
        base: "1fr",
        lg: "220px 1fr",
      }}
    >
      <Show above="lg">
        {/*only show on large screens*/}
        <GridItem area="aside" paddingX={5}>
          <GenreList
            onSelectedGenre={(genre) => onChange({ ...gameQuery, genre })}
            selectedGenre={gameQuery.genre}
          />
        </GridItem>
      </Show>
      <GridItem area="main">
        <Box paddingLeft={2}>
          <GameHeading gameQuery={gameQuery} />
          <Flex marginBottom={5} gap={3} flexWrap="wrap" paddingX="10px">
            <PlatformSelector
              onSelectPlatform={(platform) =>
                onChange({ ...gameQuery, platform })
              }
              selectedPlatform={gameQuery.platform}
            />
            <SortSelector
              sortOrder={gameQuery.sortOrder}
              onSelectSortOrder={(sortOrder) =>
                onChange({ ...gameQuery, sortOrder })
              }
            />
          </Flex>
        </Box>
        <GameGrid gameQuery={gameQuery} />
      </GridItem>
    </Grid>
  );
};

export default HomePage;
