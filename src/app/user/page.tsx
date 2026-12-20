import React from "react";
import { gql } from "@apollo/client";
import { getClient } from "../../lib/getClient";
import { userQuery } from "../../query/index";
import UserDetail from "../../components/UserDetail";
import Repositories from "../../components/Repositories";
import SidebarElement from "../../components/SidebarElement";
import RateLimited from "../../components/RateLimited";
import { classifyGitHubError } from "../../lib/githubErrors";

// Rendered on the server so the GitHub token in getClient() never reaches the browser.

interface User {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  followers: {
    totalCount: number;
    nodes: Array<{
      id: string;
      url: string;
      avatarUrl: string;
      login: string;
    }>;
  };
  repositories: {
    totalCount: number;
    nodes: Array<{
      id: string;
      name: string;
      description: string | null;
      updatedAt: string;
      url: string;
    }>;
  };
  organizations: {
    totalCount: number;
    nodes: Array<{
      id: string;
      avatarUrl: string;
      login: string;
      url: string;
    }>;
  };
}

const query = gql`
  ${userQuery}
`;

export default async function UserPage({
  searchParams,
}: {
  searchParams: Promise<{ login?: string }>;
}) {
  const { login } = await searchParams;

  if (!login) {
    return <div className="mt-8">No user selected.</div>;
  }

  let user: User | null = null;
  try {
    const { data } = await getClient().query<{ user: User | null }>({
      query,
      variables: { login },
    });
    user = data?.user ?? null;
  } catch (error) {
    const kind = classifyGitHubError(error);
    if (kind === "rate_limited") return <RateLimited />;
    // GitHub answers an unknown login with a NOT_FOUND GraphQL error. Anything
    // else (a rejected token, an outage) goes to error.tsx.
    if (kind !== "not_found") throw error;
  }

  if (!user) {
    return <div className="mt-8">User &quot;{login}&quot; not found.</div>;
  }

  const { avatarUrl, name, bio, followers, repositories, organizations } = user;

  return (
    <div className="mt-8 flex w-full flex-col text-center shadow-custom sm:mb-8">
      <div className="grid grid-cols-1 md:grid-cols-user">
        <div className="flex flex-col items-center bg-lightBlue py-4">
          <UserDetail
            avatarUrl={avatarUrl}
            login={user.login}
            name={name}
            bio={bio}
          />

          <section className="w-full bg-lightBlue">
            <div className="m-4 bg-white">
              <h3 className="text-bold border-b border-gray-500 py-4 text-2xl">
                Organizations ({organizations.totalCount})
              </h3>
              <ul>
                {organizations.nodes?.map(({ id, avatarUrl, login, url }) => (
                  <SidebarElement
                    key={id}
                    url={url}
                    avatarUrl={avatarUrl}
                    login={login}
                  />
                ))}
              </ul>
            </div>
          </section>

          <section className="w-full bg-lightBlue">
            <div className="m-4 bg-white">
              <h3 className="text-bold border-b border-gray-500 py-4 text-2xl">
                Followers ({followers.totalCount})
              </h3>
              <ul>
                {followers.nodes?.map(({ id, url, avatarUrl, login }) => (
                  <SidebarElement
                    key={id}
                    url={url}
                    avatarUrl={avatarUrl}
                    login={login}
                    isUser
                  />
                ))}
              </ul>
            </div>
          </section>
        </div>
        <Repositories repositories={repositories} />
      </div>
    </div>
  );
}
