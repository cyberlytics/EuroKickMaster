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
    teamOne: string;
    teamTwo: string;
    tipp: string;
    createdAt: Date | null;
    updatedAt: Date | null;
  }