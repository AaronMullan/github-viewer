import React from 'react';

export default function RateLimited() {
  return (
    <div className="mt-8" role="alert">
      <h2 className="mb-2 text-2xl">GitHub needs a breather</h2>
      <p>
        This site has used up its GitHub API allowance for now. Try again in a
        few minutes.
      </p>
    </div>
  );
}
