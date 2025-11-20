import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

export async function apiRequest(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<Response> {
  const res = await fetch(url, {
    method,
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });

  await throwIfResNotOk(res);
  return res;
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    // Build URL with query parameters or path params
    const [baseUrl, ...params] = queryKey;
    let url = baseUrl as string;
    
    // If there are additional params, determine if they're path params or query params
    if (params.length > 0) {
      // Check if this is a path-based endpoint (e.g., /api/matches/:id, /api/teams/stats/:team)
      // Path-based endpoints: URLs with single param that looks like an ID or team name
      if (
        // Match detail: /api/matches/:id (UUID)
        (url === "/api/matches" && params.length === 1 && typeof params[0] === "string" && params[0].length > 20) ||
        // Team stats: /api/teams/stats/:teamName
        (url === "/api/teams/stats" && params.length === 1) ||
        // League detail: /api/leagues/:id (UUID)
        (url === "/api/leagues" && params.length === 1 && typeof params[0] === "string" && params[0].length > 20)
      ) {
        // This is a path parameter - append to URL
        url = `${url}/${encodeURIComponent(params[0] as string)}`;
      } else if (
        // Check if the base URL is for an API that expects query params
        url === "/api/matches" ||
        url === "/api/predictions" ||
        url === "/api/leagues" ||
        url === "/api/stats"
      ) {
        // Extract league and date filters if present
        const [league, date] = params;
        const queryParams = new URLSearchParams();
        
        if (league && league !== "all") {
          queryParams.append("league", league as string);
        }
        if (date && date !== "all") {
          queryParams.append("date", date as string);
        }
        
        if (queryParams.toString()) {
          url = `${url}?${queryParams.toString()}`;
        }
      }
    }

    const res = await fetch(url, {
      credentials: "include",
    });

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
