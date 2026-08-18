// This file augments Express Request to include user data set by auth middleware.
// ts-node requires this to be in the `files` array in tsconfig.json.

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
        phone: string;
      };
    }
  }
}

export {};
