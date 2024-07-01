import { useEffect } from "react";
import { Player } from "../server/db/interfaces";
import { getPlayerByUserId, insertPlayer } from "../server/db/transactions";
import { useUser } from "@clerk/nextjs";

/**
 * Checks if user already exists in database and creates the user if not.
 * Keeps database and clerk users in sync.
 */
const useCheckIfUserCreated = () => {
 const { user } = useUser();
  useEffect(() => {
    const checkUser = async () => {
      if (user && user.id && user.username && user.primaryEmailAddress?.emailAddress){
        const userInDB = await getPlayerByUserId(user.id);
        if (!userInDB) {
          const newPlayer: Player = {
            userId: user.id,
            name: user.username,
            email: user.primaryEmailAddress.emailAddress,
            points: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          // inserts new player.
            await insertPlayer(newPlayer);      
        }
      }
    };

    checkUser();
  }, [user]);
};

export default useCheckIfUserCreated;
