import { render, screen } from '@testing-library/react';
import { Player } from '../../app/server/db/interfaces';
import LeaderboardTable from '../../app/leaderboard/LeaderBoard';
import { describe, it, expect, beforeEach } from 'vitest';
import '@testing-library/jest-dom/vitest';

// test data
const players: Player[] = [
  { userId: 'x1', name: 'Flo Wirtz', email: 'flo@test.com', points: 12, createdAt: new Date(), updatedAt: new Date() },
  { userId: 'x2', name: 'Thomas Müller', email: 'thomas@test.com', points: 17, createdAt: new Date(), updatedAt: new Date() },
  { userId: 'x3', name: 'Mats Hummels', email: 'mats@test.com', points: 22, createdAt: new Date(), updatedAt: new Date() },
];

describe('LeaderboardTable', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('checks the loading spinner', () => {
    render(<LeaderboardTable players={[]} loading={true} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('checks loading of data', async () => {
    render(<LeaderboardTable players={players} loading={false} />);
    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(players.length + 1); 

    rows.forEach((row, index) => {
      const cells = row.querySelectorAll('td, th');
      if (index > 0) { 
        const player = players[index - 1];
        expect(cells[0]).toHaveTextContent(`${index}.`);
        expect(cells[1]).toHaveTextContent(player.name);
        expect(cells[2]).toHaveTextContent(player.points.toString());
      }
    });
  });

  it('checks correct display, when no data is available', () => {
    render(<LeaderboardTable players={[]} loading={false} />);
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });
});
