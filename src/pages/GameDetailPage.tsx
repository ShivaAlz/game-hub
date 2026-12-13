import {
  Badge,
  Box,
  Button,
  Heading,
  HStack,
  Image,
  Link,
  SimpleGrid,
  Skeleton,
  SkeletonText,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { BsArrowLeft, BsBoxArrowUpRight } from "react-icons/bs";
import { Link as RouterLink, useParams } from "react-router-dom";
import { CanceledError } from "axios";
import apiClient from "../services/api-client";
import { FetchResponse } from "../hooks/useData";
import { Game } from "../hooks/useGames";
import { CriticScore } from "../components/CriticScore";
import FavoriteButton from "../components/FavoriteButton";
import { PlatformIconList } from "../components/PlatformIconList";

interface Named {
  id: number;
  name: string;
}

interface GameDetail extends Game {
  description_raw: string;
  released: string | null;
  rating: number;
  website: string;
  genres: Named[];
  publishers: Named[];
  developers: Named[];
  background_image_additional: string | null;
}

interface Screenshot {
  id: number;
  image: string;
}

interface Trailer {
  id: number;
  name: string;
  preview: string;
  data: { 480: string; max: string };
}

const Info = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <Box>
    <Text fontSize="sm" color="gray.500" fontWeight="bold" marginBottom={1}>
      {label}
    </Text>
    <Box>{children}</Box>
  </Box>
);

const GameDetailPage = () => {
  const { slug } = useParams();
  const [game, setGame] = useState<GameDetail | null>(null);
  const [screenshots, setScreenshots] = useState<Screenshot[]>([]);
  const [trailer, setTrailer] = useState<Trailer | null>(null);
  const [error, setError] = useState("");
  const [showFullText, setShowFullText] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const opts = { signal: controller.signal };
    setGame(null);
    setScreenshots([]);
    setTrailer(null);
    setError("");
    setShowFullText(false);
    window.scrollTo(0, 0);

    apiClient
      .get<GameDetail>(`/games/${slug}`, opts)
      .then((res) => {
        setGame(res.data);
        document.title = `${res.data.name} · Game Hub`;
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError("Couldn't load this game. " + err.message);
      });

    apiClient
      .get<FetchResponse<Screenshot>>(`/games/${slug}/screenshots`, opts)
      .then((res) => setScreenshots(res.data.results))
      .catch(() => {});

    apiClient
      .get<FetchResponse<Trailer>>(`/games/${slug}/movies`, opts)
      .then((res) => setTrailer(res.data.results[0] || null))
      .catch(() => {});

    return () => {
      controller.abort();
      document.title = "Game Hub";
    };
  }, [slug]);

  const backButton = (
    <Button
      as={RouterLink}
      to="/"
      leftIcon={<BsArrowLeft />}
      variant="ghost"
      marginBottom={4}
    >
      All games
    </Button>
  );

  if (error)
    return (
      <Box padding={5}>
        {backButton}
        <Text color="red.400">{error}</Text>
      </Box>
    );

  if (!game)
    return (
      <Box padding={5}>
        {backButton}
        <Skeleton height="320px" borderRadius="xl" marginBottom={6} />
        <SkeletonText noOfLines={6} spacing={4} />
      </Box>
    );

  const description = game.description_raw || "";
  const LIMIT = 600;
  const shortText =
    description.length > LIMIT && !showFullText
      ? description.slice(0, LIMIT) + "…"
      : description;

  return (
    <Box>
      {/* big banner image */}
      <Box
        height={{ base: "220px", md: "380px" }}
        backgroundImage={`linear-gradient(to bottom, rgba(0,0,0,0) 40%, var(--chakra-colors-chakra-body-bg) 100%), url(${game.background_image})`}
        backgroundSize="cover"
        backgroundPosition="center top"
      />
      <Box padding={5} marginTop={{ base: "-80px", md: "-140px" }} position="relative">
        {backButton}
        <HStack justifyContent="space-between" alignItems="flex-start" gap={4}>
          <Heading as="h1" fontSize={{ base: "3xl", md: "5xl" }}>
            {game.name}
          </Heading>
          <FavoriteButton game={game} size="lg" />
        </HStack>

        <HStack marginY={3} gap={3} flexWrap="wrap">
          <PlatformIconList
            platforms={(game.parent_platforms || []).map((p) => p.platform)}
          />
          {game.metacritic && <CriticScore score={game.metacritic} />}
          {game.rating > 0 && (
            <Badge fontSize="14px" paddingX={2} borderRadius="4px">
              ⭐ {game.rating.toFixed(1)} / 5
            </Badge>
          )}
        </HStack>

        <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={10} marginTop={6}>
          <Box gridColumn={{ lg: "span 2" }}>
            <Text whiteSpace="pre-line" lineHeight="tall">
              {shortText || "No description available."}
            </Text>
            {description.length > LIMIT && (
              <Button
                size="sm"
                marginTop={3}
                colorScheme="purple"
                variant="outline"
                onClick={() => setShowFullText(!showFullText)}
              >
                {showFullText ? "Show less" : "Read more"}
              </Button>
            )}
          </Box>

          <SimpleGrid columns={2} spacing={5} alignContent="start">
            <Info label="Released">{game.released || "—"}</Info>
            <Info label="Genres">
              {game.genres.map((g) => g.name).join(", ") || "—"}
            </Info>
            <Info label="Developers">
              {game.developers.map((d) => d.name).join(", ") || "—"}
            </Info>
            <Info label="Publishers">
              {game.publishers.map((p) => p.name).join(", ") || "—"}
            </Info>
            {game.website && (
              <Box gridColumn="span 2">
                <Link href={game.website} isExternal color="purple.300">
                  Official website <BsBoxArrowUpRight style={{ display: "inline" }} />
                </Link>
              </Box>
            )}
          </SimpleGrid>
        </SimpleGrid>

        {trailer && (
          <Box marginTop={10}>
            <Heading fontSize="2xl" marginBottom={4}>
              Trailer
            </Heading>
            <video
              src={trailer.data.max || trailer.data[480]}
              poster={trailer.preview}
              controls
              style={{ width: "100%", maxWidth: 900, borderRadius: 12 }}
            />
          </Box>
        )}

        {screenshots.length > 0 && (
          <Box marginTop={10}>
            <Heading fontSize="2xl" marginBottom={4}>
              Screenshots
            </Heading>
            <Wrap spacing={4}>
              {screenshots.map((s) => (
                <WrapItem key={s.id} width={{ base: "100%", md: "calc(50% - 1rem)" }}>
                  <Link href={s.image} isExternal width="100%">
                    <Image
                      src={s.image}
                      alt={`${game.name} screenshot`}
                      borderRadius="lg"
                      width="100%"
                      loading="lazy"
                    />
                  </Link>
                </WrapItem>
              ))}
            </Wrap>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default GameDetailPage;
