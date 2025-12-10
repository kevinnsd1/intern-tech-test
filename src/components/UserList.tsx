import type { TUser } from "../api/types/user.type";
import UserCard from "./UserCard";

type UserListProps = {
  users: TUser[];
};

const UserList = ({ users }: UserListProps) => {
  if (users.length === 0) {
    return <p className="text-gray-500">No users found.</p>;
  }

  return (
    <ul className="space-y-3">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </ul>
  );
};

export default UserList;
