import { useEffect } from "react";
import { Player } from "../server/db/interfaces";
import { getPlayerByUserId, insertPlayer } from "../server/db/transactions";
import { useUser } from "@clerk/nextjs";

interface UserProps {
  userId: string | undefined;
  email: string | undefined;
  username: string | undefined | null;
}

const useCheckIfUserCreated = ({userId,email,username}:UserProps) => {

  useEffect(() => {
    const checkUser = async () => {
      if (userId && username && email) {
        const userInDB = await getPlayerByUserId(userId);
        if (!userInDB) {
          console.log(userId)
          const newPlayer: Player = {
            userId: userId,
            name: username,
            email: email,
            points: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
          };
            await insertPlayer(newPlayer);      
        }
      }
    };

    checkUser();
  }, [userId,email,username]);
};

export function getUser(): UserProps {
  const { user } = useUser();
  return {userId: user?.id, email: user?.primaryEmailAddress?.emailAddress, username: user?.username}
}


export default useCheckIfUserCreated;
