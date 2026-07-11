export type UserRole = "admin" | "user";

export type AppStatus = "active" | "coming_soon";

export interface AppModule {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  route: string | null;
  externalUrl?: string;
  status: AppStatus;
  paneldeGizle?: boolean;
}

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  allowedAppIds: string[];
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}
