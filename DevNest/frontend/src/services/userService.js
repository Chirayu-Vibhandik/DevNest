import { fakeUser } from "../data/fakeData";

export const getUserProfile = async (/* userId, token */) => {
  return fakeUser;
};

export const updateUserProfile = async (userId, updateData /*, token */) => {
  // Merge locally — no real API call
  Object.assign(fakeUser, updateData);
  return fakeUser;
};
