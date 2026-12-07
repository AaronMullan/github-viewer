import { isApolloError } from '@apollo/client';

export type GitHubErrorKind =
  | 'not_found'
  | 'rate_limited'
  | 'unauthorized'
  | 'unknown';

// GitHub reports problems in two different ways:
// - In the GraphQL response (HTTP 200), each error has a `type`, such as
//   NOT_FOUND for an unknown login or RATE_LIMITED.
// - As an HTTP status: 401 for a bad or missing token, and 403 or 429 when the
//   rate limit is exhausted.
export function classifyGitHubError(error: unknown): GitHubErrorKind {
  if (!(error instanceof Error) || !isApolloError(error)) return 'unknown';

  const types = error.graphQLErrors.map(
    (graphQLError) => (graphQLError as { type?: string }).type,
  );
  if (types.includes('RATE_LIMITED')) return 'rate_limited';

  const status = (error.networkError as { statusCode?: number } | null)
    ?.statusCode;
  if (status === 401) return 'unauthorized';
  if (status === 403 || status === 429) return 'rate_limited';

  if (types.length > 0 && types.every((type) => type === 'NOT_FOUND')) {
    return 'not_found';
  }
  return 'unknown';
}
