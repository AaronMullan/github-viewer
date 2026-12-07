import { ApolloError } from '@apollo/client';
import { GraphQLError } from 'graphql';
import { classifyGitHubError } from '../src/lib/githubErrors';

const graphQLError = (type) =>
  Object.assign(new GraphQLError(`${type} error`), { type });

const networkError = (statusCode) =>
  Object.assign(new Error(`HTTP ${statusCode}`), { statusCode });

describe('classifyGitHubError', () => {
  it('treats an unknown login as not found', () => {
    const error = new ApolloError({ graphQLErrors: [graphQLError('NOT_FOUND')] });
    expect(classifyGitHubError(error)).toBe('not_found');
  });

  it('recognises the GraphQL rate-limit error', () => {
    const error = new ApolloError({
      graphQLErrors: [graphQLError('RATE_LIMITED')],
    });
    expect(classifyGitHubError(error)).toBe('rate_limited');
  });

  it.each([403, 429])('treats HTTP %i as rate limited', (status) => {
    const error = new ApolloError({ networkError: networkError(status) });
    expect(classifyGitHubError(error)).toBe('rate_limited');
  });

  it('treats HTTP 401 as unauthorized', () => {
    const error = new ApolloError({ networkError: networkError(401) });
    expect(classifyGitHubError(error)).toBe('unauthorized');
  });

  it('does not call a mix of errors "not found"', () => {
    const error = new ApolloError({
      graphQLErrors: [graphQLError('NOT_FOUND'), graphQLError('FORBIDDEN')],
    });
    expect(classifyGitHubError(error)).toBe('unknown');
  });

  it('treats anything else as unknown', () => {
    expect(classifyGitHubError(new Error('boom'))).toBe('unknown');
    expect(classifyGitHubError('boom')).toBe('unknown');
    const error = new ApolloError({ networkError: networkError(502) });
    expect(classifyGitHubError(error)).toBe('unknown');
  });
});
