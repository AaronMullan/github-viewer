import React from 'react';

interface Repository {
  id: string;
  url: string;
  name: string;
  description: string | null;
  updatedAt: string;
}

interface RepositoriesProps {
  repositories: {
    totalCount: number;
    nodes: Repository[];
  };
}

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });

const Repositories: React.FC<RepositoriesProps> = ({ repositories }) => {
  const { totalCount, nodes } = repositories;
  return (
    <section className="mt-4 md:px-8">
      <h3 className="text-bold text-3xl">Repositories ({totalCount})</h3>
      {totalCount > nodes.length && (
        <p className="opacity-70">The {nodes.length} newest are shown.</p>
      )}
      <ul>
        {nodes.map((repo) => (
          <li
            key={repo.id}
            className="flex flex-col items-start border-b-2 border-gray-500 px-4 py-3 text-left"
          >
            <a
              href={repo.url}
              className="font-figtree text-xl text-a11yBlue"
              target="_blank"
              rel="noopener noreferrer"
            >
              {repo.name}
            </a>
            {repo.description && <p>{repo.description}</p>}
            <p className="text-sm opacity-70">
              Updated {dateFormat.format(new Date(repo.updatedAt))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Repositories;
