# GitInsight (github-viewer)

Browse GitHub users, their repositories, organizations and followers through the GitHub GraphQL API, built on the Next.js 13 App Router.

**Live demo: [github-viewer-nine.vercel.app](https://github-viewer-nine.vercel.app)**

<img width="1255" height="951" alt="Screenshot 2026-12-02 at 4 40 06 PM" src="https://github.com/user-attachments/assets/92b43471-9e7c-406d-8250-ee49ebabe3ce" />


## Features

- Home page listing GitHub users returned by a GraphQL `search` query, each shown as an avatar card
- User detail page at `/user?login=<username>` that works for any valid GitHub login, not only the users on the home page
- User sidebar with organizations and recent followers, linking out to their GitHub profiles
- List of the user's repositories, newest first
- Responsive Tailwind layout: the user card grid moves from one to two to three columns as the viewport grows

## How it's built

- **Everything renders on the server.** The home page (`src/app/page.tsx`) and the user page (`src/app/user/page.tsx`) are both async React Server Components, and there are no client components. Both query GitHub through one Apollo client registered with `registerApolloClient` from `@apollo/experimental-nextjs-app-support/rsc` (`src/lib/getClient.ts`).
- **The GitHub token never reaches the browser.** `getClient()` reads a server-only `GITHUB_ACCESS_TOKEN` (no `NEXT_PUBLIC_` prefix). A `setContext` link adds it as an `Authorization: Bearer` header and is concatenated with the `HttpLink` that points at `https://api.github.com/graphql`. The browser receives only rendered HTML.
- **The user page reads its login from the URL.** `/user?login=<username>` takes the login from `searchParams` and runs the query server-side. A missing login, or a login GitHub can't find, renders a short message instead of the profile.
- **Typed, parameterised queries.** `GetUserByLogin($login: String!)` (`src/query/index.ts`) fetches a user, 5 followers, 10 organizations and up to 100 repositories ordered by `CREATED_AT DESC` in a single request. The home page runs a `search(type: USER, first: 10)` query.
- **Next.js platform features.** `next/font/google` (Figtree and Cabin) exposed as CSS variables for Tailwind, `next/image` with GitHub avatar domains allow-listed in `next.config.js`, and the `Metadata` API for the page title.

## Tech stack

- Next.js 13.4 (App Router), React 18, TypeScript
- Apollo Client 3.8 with `@apollo/experimental-nextjs-app-support` (React Server Components), GraphQL
- Tailwind CSS 3 (with `prettier-plugin-tailwindcss`)
- Jest 29 and React Testing Library (smoke tests for the header and footer in `tests/`)

## Running locally

Requirements: Node.js 24 (the version `engines` pins) and Yarn, plus a GitHub personal access token. A classic token with no scopes is enough, since the app reads only public data.

```bash
git clone https://github.com/AaronMullan/github-viewer.git
cd github-viewer
yarn install
```

Create `.env.local` with one variable:

```bash
GITHUB_ACCESS_TOKEN=   # read on the server only; never sent to the browser
```

Then:

```bash
yarn dev           # http://localhost:3000
yarn test          # Jest, run once
yarn test:watch    # Jest in watch mode
yarn build && yarn start
```
