import { fakeBadges, fakeUser } from "../data/fakeData";

export const getUserBadges = async (/* userId */) => {
  // Return badges the fake user has earned (by matching pointsRequired)
  return fakeBadges.filter((b) => b.pointsRequired <= fakeUser.points);
};

export const getAllBadges = async () => {
  return fakeBadges;
};
