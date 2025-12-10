import { useMemo, useState } from "react";
import TechnicalTestIntroducing from "./components/TechnicalTestIntroducing";
import { useUsers } from "./hooks/useUsers";
import UserSearchInput from "./components/UserSearchInput";
import UserList from "./components/UserList";

function App() {
  const [search, setSearch] = useState("");
  const { data: users, isLoading, isError } = useUsers();

  const filteredUsers = useMemo(() => {
    if (!users) return [];

    const term = search.toLowerCase();

    return users.filter((user) => {
      const name = user.name?.toLowerCase() ?? "";
      const email = user.email?.toLowerCase() ?? "";
      return name.includes(term) || email.includes(term);
    });
  }, [users, search]);

  return (
    <div className="min-h-screen flex flex-col items-center p-8 gap-12">
      {/* Jawaban kamu */}
      <div className="w-full max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">User List</h2>

        <UserSearchInput value={search} onChange={setSearch} />

        {isLoading && <p className="text-gray-500">Loading users...</p>}
        {isError && (
          <p className="text-red-500">
            Something went wrong while fetching users.
          </p>
        )}

        {!isLoading && !isError && <UserList users={filteredUsers} />}
      </div>
    </div>
  );
}

export default App;
