'use client';

import React, { useEffect } from 'react';

// Catches anything the pages rethrow: a rejected token, GitHub being down, or a
// bug. Expected cases (an unknown login, the rate limit) are handled in the pages.
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mt-8" role="alert">
      <h2 className="mb-2 text-2xl">Something went wrong</h2>
      <p className="mb-4">
        GitHub couldn&apos;t be reached, or it turned the request down.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded border border-a11yBlue px-4 py-2 text-a11yBlue"
      >
        Try again
      </button>
    </div>
  );
}
