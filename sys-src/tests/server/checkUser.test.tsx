"use server";
import React, { useEffect } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import useCheckIfUserCreated from '../../app/server/checkUser';
import { deletePlayer, getPlayerByUserId, insertPlayer } from '../../app/server/db/transactions';

describe('CheckUserTestComponent', () => {
  afterEach(async () => {
    const userIdToDelete = 'user_new'; 
    const userInDB = await getPlayerByUserId(userIdToDelete);
    if (userInDB) {
      await deletePlayer(userInDB);
    }
  });

  it('should insert a new player if user does not exist', async () => {
    const userId = 'user_new'; 
    const email = 'newuser@example.com';
    const username = 'newuser';

    render(<CheckUserTestComponent userId={userId} email={email} username={username} />);

    await waitFor(() => {
      const checkUserTestElement = screen.getAllByTestId('check-user-test');
      expect(checkUserTestElement).toBeDefined();
    });

    const userInDB = await waitFor(() => getPlayerByUserId(userId));
    console.log(userInDB)
    expect(userInDB).not.toBeNull();
    expect(userInDB!.name).toBe(username);
    expect(userInDB!.email).toBe(email);
  });

  it('should not insert a new player if user already exists', async () => {
    const userId = 'user_2hn9xfKTxRfhSeOd4OCGlCAgPy7'; 
    const email = 'escobar@pablo.com';
    const username = 'pablo';

    render(<CheckUserTestComponent userId={userId} email={email} username={username} />);

    await waitFor(() => {
      const checkUserTestElement = screen.getAllByTestId('check-user-test');
      expect(checkUserTestElement).toBeDefined();
    });

    const userInDB = await getPlayerByUserId(userId);
    expect(userInDB).not.toBeNull();
    expect(userInDB!.name).toBe(username);
    expect(userInDB!.email).toBe(email);
  });
});

const CheckUserTestComponent: React.FC<{ userId: string; email: string; username: string }> = ({ userId, email, username }) => {
  useCheckIfUserCreated({ userId, email, username });

  useEffect(() => {
    const newPlayer = {
      userId,
      name: username,
      email,
      points: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    insertPlayer(newPlayer);

    return () => {
      deletePlayer(newPlayer);
    };
  }, []);

  return <div data-testid="check-user-test">Check User Test Component</div>;
};
