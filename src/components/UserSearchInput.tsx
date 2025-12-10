type UserSearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

const UserSearchInput = ({ value, onChange }: UserSearchInputProps) => {
  return (
    <input
      type="text"
      placeholder="Search by name or email..."
      className="border rounded-md px-3 py-2 w-full mb-4"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export default UserSearchInput;
