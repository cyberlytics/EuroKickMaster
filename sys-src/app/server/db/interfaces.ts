 export interface Player {
    userId: string;
    name: string;
    email: string;
    points: number;
    createdAt: Date | null;
    updatedAt: Date | null;
  }

  export interface Tipp {
    userId: string;
    matchID: number;
    tipp: string;
    wasAdded: boolean;
    createdAt: Date | null;
    updatedAt: Date | null;
  }