import { Game } from "../hooks/useGames";
import { Card, CardBody, HStack, Heading, Image } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { PlatformIconList } from "./PlatformIconList";
import { CriticScore } from "./CriticScore";
import getCroppedImageUrl from "../services/image-url";
import FavoriteButton from "./FavoriteButton";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <Card
      as={RouterLink}
      to={`/games/${game.slug}`}
      height="100%"
      transition="transform .15s ease-in, box-shadow .15s ease-in"
      _hover={{ transform: "translateY(-4px) scale(1.02)", boxShadow: "xl" }}
    >
      <Image
        src={getCroppedImageUrl(game.background_image)}
        alt={game.name}
        sx={{ aspectRatio: "3 / 2" }}
        objectFit="cover"
      />
      <CardBody>
        <HStack justifyContent="space-between" marginBottom={3}>
          <PlatformIconList
            platforms={(game.parent_platforms || []).map((p) => p.platform)}
          />
          {game.metacritic && <CriticScore score={game.metacritic} />}
        </HStack>
        <HStack justifyContent="space-between" alignItems="flex-start">
          <Heading fontSize="2xl">{game.name}</Heading>
          <FavoriteButton game={game} />
        </HStack>
      </CardBody>
    </Card>
  );
};

export default GameCard;
