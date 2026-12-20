import { ApiError, post } from "./client";
import { checkLocalUser, hasLocalUser, saveLocalUser } from "./localUsers";

// Only these fields are kept in the app; tokens are not used
const toUser = (data) => ({
  id: data.id,
  username: data.username,
  firstName: data.firstName,
  lastName: data.lastName,
  email: data.email,
});

// Accounts registered in this browser are checked first, then the demo
// accounts of DummyJSON. A wrong password ends with ApiError 400.
export const login = async ({ username, password }) => {
  const localUser = await checkLocalUser(username, password);
  if (localUser) return localUser;
  if (localUser === false) throw new ApiError("", 400);

  return toUser(await post("/auth/login", { username, password }));
};

// DummyJSON only pretends to create the user (and does not need the
// password), so the account is also saved in this browser. That is what
// makes logging in again possible. A taken username ends with ApiError 409.
export const register = async ({
  firstName,
  lastName,
  email,
  username,
  password,
}) => {
  if (hasLocalUser(username)) throw new ApiError("", 409);

  const created = toUser(
    await post("/users/add", { firstName, lastName, email, username }),
  );
  const user = { ...created, id: `local-${Date.now()}` };
  await saveLocalUser(user, password);
  return user;
};
