import { fakeUser, fakeToken } from "../data/fakeData";

export const loginUser = async (/* email, password */) => {
  // Return fake user data — no backend call
  localStorage.setItem("token", fakeToken);
  localStorage.setItem("user", JSON.stringify(fakeUser));
  return { token: fakeToken, user: fakeUser };
};

export const registerUser = async (/* username, email, password */) => {
  // Return fake user data — no backend call
  localStorage.setItem("token", fakeToken);
  localStorage.setItem("user", JSON.stringify(fakeUser));
  return { token: fakeToken, user: fakeUser };
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const requestPasswordReset = async (/* email */) => {
  return { message: "Password reset email sent successfully (demo mode)." };
};

export const resetPassword = async (/* token, newPassword */) => {
  return { message: "Password reset successfully (demo mode)." };
};

export const changePassword = async (/* currentPassword, newPassword */) => {
  return { message: "Password changed successfully (demo mode)." };
};

export const deleteAccount = async (/* password */) => {
  logout();
  return { message: "Account deleted successfully (demo mode)." };
};