import { IconButton } from "@chakra-ui/react";
import { BsHeart, BsHeartFill } from "react-icons/bs";
import { Game } from "../hooks/useGames";
import useFavorites from "../hooks/useFavorites";

interface Props {
  game: Game;
  size?: "sm" | "md" | "lg";
}

const FavoriteButton = ({ game, size = "sm" }: Props) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(game.id);

  return (
    <IconButton
      aria-label={active ? "Remove from My Games" : "Add to My Games"}
      title={active ? "Remove from My Games" : "Add to My Games"}
      icon={active ? <BsHeartFill /> : <BsHeart />}
      color={active ? "pink.400" : undefined}
      size={size}
      variant="ghost"
      borderRadius="full"
      onClick={(e) => {
        // the card itself is a link, so don't open the game page
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(game);
      }}
    />
  );
};

export default FavoriteButton;
