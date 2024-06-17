import { useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { Player } from "../server/db/interfaces";
import { getPlayerByUserId, insertPlayer } from "../server/db/transactions";

const useCheckIfUserCreated = () => {
  const { user } = useUser();

  useEffect(() => {
    const checkUser = async () => {
      if (user && user.username && user.primaryEmailAddress?.emailAddress) {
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
          await insertPlayer(newPlayer);
        }
      }
    };

    checkUser();
  }, [user]);
};

export default useCheckIfUserCreated;
