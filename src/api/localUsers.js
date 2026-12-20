import { KEYS, local } from "@/lib/storage";

// Accounts registered on this site. The demo API does not keep new users,
// so they are saved in this browser. The password itself is never stored,
// only its SHA-256 hash.

const sameName = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

const hashPassword = async (username, password) => {
  const text = `${username.trim().toLowerCase()}:${password}`;
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(bytes)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

export const hasLocalUser = (username) =>
  local.getList(KEYS.users).some((user) => sameName(user.username, username));

export const saveLocalUser = async (user, password) => {
  const others = local
    .getList(KEYS.users)
    .filter((item) => !sameName(item.username, user.username));

  local.set(KEYS.users, [
    ...others,
    { ...user, passwordHash: await hashPassword(user.username, password) },
  ]);
};

// The user when the password fits, false when it does not,
// null when nobody with this username registered here
export const checkLocalUser = async (username, password) => {
  const saved = local
    .getList(KEYS.users)
    .find((user) => sameName(user.username, username));
  if (!saved) return null;

  const { passwordHash, ...user } = saved;
  return passwordHash === (await hashPassword(username, password))
    ? user
    : false;
};
