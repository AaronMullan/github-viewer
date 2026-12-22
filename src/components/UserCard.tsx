import Image from "next/image";
import { sizedAvatarUrl } from "../lib/avatar";
import Link from "next/link";

interface UserCardProps {
  login: string;
  avatarUrl: string;
  name?: string | null;
}

const UserCard: React.FC<UserCardProps> = ({ login, avatarUrl, name }) => {
  return (
    <li className="flex w-full flex-col items-center text-center shadow">
      <Link href={{ pathname: "/user", query: { login } }}>
        <Image
          src={sizedAvatarUrl(avatarUrl, 300)}
          width="0"
          height="0"
          sizes="100vw"
          unoptimized
          className="w-full h-auto"
          alt={`${login}'s avatar`}
        />
        <h3 className="mt-4 text-2xl">{login}</h3>
        <p className="mb-4 opacity-70">{name || " "}</p>
      </Link>
    </li>
  );
};

export default UserCard;
