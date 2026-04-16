import { useEffect, useState } from "react";
import { User } from "./HomeModel";
import { getUser } from "@/src/services/users/get";

export const useHome = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function loadUser() {
      const data = await getUser();
      setUser(data);
    }
    loadUser();
  }, []);
  return { user };
};
