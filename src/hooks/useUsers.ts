import { useQuery } from "@tanstack/react-query";
import { getListUser } from "../api/getListUser.api";
import type { TUser } from "../api/types/user.type";

export const useUsers = () =>
  useQuery<TUser[]>({
    queryKey: ["users"],
    queryFn: getListUser,
  });
