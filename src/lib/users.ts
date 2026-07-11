import { cache } from "react";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import type { User } from "./types";

const USERS_FILE = path.join(process.cwd(), "data", "users.json");

export const getUsers = cache(async (): Promise<User[]> => {
  const raw = await readFile(USERS_FILE, "utf-8");
  return JSON.parse(raw) as User[];
});

export async function saveUsers(users: User[]): Promise<void> {
  await writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

export async function findUserByEmail(email: string): Promise<User | undefined> {
  const users = await getUsers();
  return users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase(),
  );
}

export async function findUserById(id: string): Promise<User | undefined> {
  const users = await getUsers();
  return users.find((user) => user.id === id);
}

export async function updateUser(
  id: string,
  updates: Partial<Pick<User, "name" | "password" | "allowedAppIds">>,
): Promise<User | undefined> {
  const users = await getUsers();
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) return undefined;

  users[index] = { ...users[index], ...updates };
  await saveUsers(users);
  return users[index];
}

export async function createUser(
  data: Omit<User, "id"> & { id?: string },
): Promise<User> {
  const users = await getUsers();
  const newUser: User = {
    id: data.id ?? `user-${Date.now()}`,
    email: data.email.toLowerCase(),
    password: data.password,
    name: data.name,
    role: data.role,
    allowedAppIds: data.allowedAppIds,
  };
  users.push(newUser);
  await saveUsers(users);
  return newUser;
}

export async function deleteUser(id: string): Promise<boolean> {
  const users = await getUsers();
  const user = users.find((u) => u.id === id);
  if (!user || user.role === "admin") return false;

  const filtered = users.filter((u) => u.id !== id);
  await saveUsers(filtered);
  return true;
}
