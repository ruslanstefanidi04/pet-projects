export type UserRole = "admin" | "user";

export type UserRecord = {
  id: string;
  login: string;
  passHash: string;
  role: UserRole;
  trackSlugs: string[];
  createdAt: string;
};

export type SessionRecord = {
  userId: string;
  login: string;
  role: UserRole;
  createdAt: string;
};

export type PublicUser = {
  id: string;
  login: string;
  role: UserRole;
  trackSlugs: string[];
};
