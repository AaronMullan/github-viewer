import React from 'react';
import { getClient } from '../lib/getClient';
import { gql } from '@apollo/client';
import { usersQuery } from '../query/index';

import UserCard from '../components/UserCard';
import RateLimited from '../components/RateLimited';
import SearchForm from '../components/SearchForm';
import { classifyGitHubError } from '../lib/githubErrors';

const query = gql`
  ${usersQuery}
`;

interface User {
  id: string;
  name: string | null;
  login: string;
  avatarUrl: string;
}

export default async function Page() {
  let users: Array<{ node: User }>;
  try {
    const { data } = await getClient().query({ query });
    users = data.search.edges;
  } catch (error) {
    if (classifyGitHubError(error) === 'rate_limited') return <RateLimited />;
    throw error;
  }

  return (
    <div className="my-8 py-8 shadow-custom">
      <SearchForm />
      <div className="flex w-full items-center">
        <h2 className="mb-4 ml-4 text-4xl">Or pick one of these</h2>
      </div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {users.map(({ node: { id, login, name, avatarUrl } }) => (
          <UserCard key={id} login={login} name={name} avatarUrl={avatarUrl} />
        ))}
      </ul>
    </div>
  );
}
