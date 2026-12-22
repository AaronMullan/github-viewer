import React from "react";
import Image from "next/image";
import { sizedAvatarUrl } from "../lib/avatar";
import Link from "next/link";

interface SidebarElementProps {
  url: string;
  avatarUrl: string;
  login: string;
  // Users open inside the app; anything else (organizations) opens on GitHub.
  isUser?: boolean;
}

const SidebarElement: React.FC<SidebarElementProps> = ({
  url,
  avatarUrl,
  login,
  isUser = false,
}) => {
  const content = (
    <div className="grid lg:grid-cols-2 gap-2">
      <div className="flex items-center justify-center">
        <Image
          src={sizedAvatarUrl(avatarUrl, 50)}
          height={50}
          width={50}
          alt=""
          unoptimized
        />
      </div>
      <div className="flex items-center justify-center">
        <p>{login}</p>
      </div>
    </div>
  );

  return (
    <li className="shadow">
      {isUser ? (
        <Link
          href={{ pathname: "/user", query: { login } }}
          className="px-1 text-xl text-a11yBlue"
        >
          {content}
        </Link>
      ) : (
        <a
          href={url}
          className="px-1 text-xl text-a11yBlue"
          target="_blank"
          rel="noreferrer noopener"
        >
          {content}
        </a>
      )}
    </li>
  );
};

export default SidebarElement;
