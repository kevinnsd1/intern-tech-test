import type { TUser } from "../api/types/user.type";

type UserCardProps = {
  user: TUser;
};

const UserCard = ({ user }: UserCardProps) => {
  return (
    <li className="border rounded-lg p-4 shadow-sm">
      <h3 className="text-lg font-semibold">{user.name}</h3>
      <p className="text-sm text-gray-700">{user.email}</p>
      {user.phone && <p className="text-sm text-gray-600">{user.phone}</p>}
      {user.website && <p className="text-sm text-blue-600">{user.website}</p>}
    </li>
  );
};

export default UserCard;
