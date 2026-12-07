import React from 'react';

// A plain GET form: no client JavaScript needed, and the result is a normal
// /user?login=… URL that can be shared.
export default function SearchForm() {
  return (
    <form action="/user" method="get" role="search" className="mx-4 mb-8 flex gap-2">
      <label htmlFor="login" className="sr-only">
        GitHub username
      </label>
      <input
        id="login"
        name="login"
        type="search"
        required
        placeholder="Look up a GitHub username"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        className="w-full rounded border border-gray-500 px-4 py-2 text-xl"
      />
      <button
        type="submit"
        className="rounded bg-a11yBlue px-6 py-2 text-xl text-white"
      >
        Search
      </button>
    </form>
  );
}
