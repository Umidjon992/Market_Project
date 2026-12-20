import { post } from "./client";

// Only these fields are kept in the app; tokens are not used
const toUser = (data) => ({
  id: data.id,
  username: data.username,
  firstName: data.firstName,
  lastName: data.lastName,
  email: data.email,
});

export const login = async ({ username, password }) =>
  toUser(await post("/auth/login", { username, password }));

// DummyJSON only pretends to create the user, so the password is not sent
export const register = async ({ firstName, lastName, email, username }) =>
  toUser(await post("/users/add", { firstName, lastName, email, username }));
