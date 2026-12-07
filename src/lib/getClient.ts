import { HttpLink } from '@apollo/client';
import {
  NextSSRInMemoryCache,
  NextSSRApolloClient,
} from '@apollo/experimental-nextjs-app-support/ssr';
import { registerApolloClient } from '@apollo/experimental-nextjs-app-support/rsc';
import { setContext } from '@apollo/client/link/context'; // Import setContext

const GITHUB_API_BASE_URL = 'https://api.github.com/graphql';
const GITHUB_ACCESS_TOKEN = process.env.GITHUB_ACCESS_TOKEN;

// Next.js won't cache an authenticated POST unless told to. Without this, every
// page view costs a GitHub API call. Next.js caches only HTTP 200 responses, so
// a 401 or 403 is retried on the next view. A GraphQL error arrives as a 200, so
// an unknown login (NOT_FOUND) is remembered for up to REVALIDATE_SECONDS.
const REVALIDATE_SECONDS = 600;

export const { getClient } = registerApolloClient(() => {
  // Create a function to set the headers with the access token
  const authLink = setContext((_, { headers }) => {
    return {
      headers: {
        ...headers,
        authorization: `Bearer ${GITHUB_ACCESS_TOKEN}`,
      },
    };
  });

  const httpLink = new HttpLink({
    uri: GITHUB_API_BASE_URL,
    fetchOptions: { next: { revalidate: REVALIDATE_SECONDS } },
  });

  const link = authLink.concat(httpLink); // Combine the authLink and httpLink

  return new NextSSRApolloClient({
    cache: new NextSSRInMemoryCache(),
    link: link, // Use the combined link with authentication
  });
});
