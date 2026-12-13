import { useEffect, useState } from "react";
import { CanceledError } from "axios";
import { GameQuery } from "../App";
import apiClient from "../services/api-client";
import { FetchResponse } from "./useData";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  name: string;
  slug: string;
  background_image: string;
  parent_platforms: { platform: Platform }[]; //an array of objects where each object has an platform item
  metacritic: number;
}

const PAGE_SIZE = 20;

// Loads games page by page; loadMore() adds the next page to the list
const useGames = (gameQuery: GameQuery) => {
  const [data, setData] = useState<Game[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [errors, setErrors] = useState("");
  const [isLoading, setLoading] = useState(false);

  // a new filter / search starts again from page 1
  useEffect(() => {
    setData([]);
    setPage(1);
  }, [gameQuery]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setErrors("");
    apiClient
      .get<FetchResponse<Game>>("/games", {
        signal: controller.signal,
        params: {
          genres: gameQuery.genre?.id,
          parent_platforms: gameQuery.platform?.id,
          ordering: gameQuery.sortOrder,
          search: gameQuery.searchText,
          page,
          page_size: PAGE_SIZE,
        },
      })
      .then((res) => {
        setData((prev) =>
          page === 1 ? res.data.results : [...prev, ...res.data.results]
        );
        setHasMore(!!res.data.next);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setErrors(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [gameQuery, page]);

  const loadMore = () => setPage((p) => p + 1);

  return { data, errors, isLoading, hasMore, loadMore, page };
};

export default useGames;
