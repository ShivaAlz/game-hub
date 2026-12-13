import { Badge, Box, Button, HStack, Image, Show, Text } from "@chakra-ui/react";
import { BsHeartFill } from "react-icons/bs";
import { Link as RouterLink } from "react-router-dom";
import logo from "../assets/logo.webp";
import useFavorites from "../hooks/useFavorites";
import ColorModeSwitch from "./ColorModeSwitch";
import SearchInput from "./SearchInput";

interface Props {
  onSearch: (searchText: string) => void;
  onHome: () => void;
}

function Navbar({ onSearch, onHome }: Props) {
  const { favorites } = useFavorites();

  return (
    <Box
      position="sticky"
      top={0}
      zIndex={10}
      backdropFilter="blur(12px)"
      bg="chakra-body-bg"
      borderBottomWidth="1px"
      borderColor="whiteAlpha.100"
      sx={{ background: "color-mix(in srgb, var(--chakra-colors-chakra-body-bg) 85%, transparent)" }}
    >
      <HStack padding="10px" gap={3}>
        <HStack as={RouterLink} to="/" onClick={onHome} flexShrink={0} gap={2}>
          <Image src={logo} boxSize={"48px"} alt="Game Hub" />
          <Show above="md">
            <Text
              fontWeight="extrabold"
              fontSize="xl"
              bgGradient="linear(to-r, purple.400, pink.400)"
              bgClip="text"
              whiteSpace="nowrap"
            >
              Game Hub
            </Text>
          </Show>
        </HStack>
        <SearchInput onSearch={onSearch} />
        <Button
          as={RouterLink}
          to="/favorites"
          leftIcon={<BsHeartFill />}
          variant="ghost"
          color="pink.400"
          flexShrink={0}
          paddingX={{ base: 2, md: 4 }}
        >
          <Show above="md">
            <Text marginRight={2}>My Games</Text>
          </Show>
          <Badge colorScheme="pink" borderRadius="full">
            {favorites.length}
          </Badge>
        </Button>
        <ColorModeSwitch />
      </HStack>
    </Box>
  );
}

export default Navbar;
