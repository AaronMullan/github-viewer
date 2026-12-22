import React from 'react';
import Image from 'next/image';
import { sizedAvatarUrl } from '../lib/avatar';

interface UserDetailProps {
  avatarUrl: string;
  login: string;
  name: string | null;
  bio: string | null;
}

const UserDetail: React.FC<UserDetailProps> = ({ avatarUrl, login, name, bio }) => {
  return (
    <>
      <Image
        src={sizedAvatarUrl(avatarUrl, 300)}
        width={300}
        height={300}
        unoptimized
        alt={`${login}'s avatar`}
      />
      <h2 className="mt-4 text-3xl">{name ?? login}</h2>
      {name && <p className="text-xl opacity-70">{login}</p>}
      {bio && <p className="mx-4 mt-2">{bio}</p>}
    </>
  );
};

export default UserDetail;
