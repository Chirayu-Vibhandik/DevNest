import { fakeMeetups, fakeUsers, fakeUser } from "../data/fakeData";

let _meetups = [...fakeMeetups];

export const createMeetup = async (meetupData /*, token */) => {
  const newMeetup = {
    _id: "m" + Date.now(),
    title: meetupData.title,
    description: meetupData.description || "",
    date: meetupData.date,
    status: "pending",
    organizer: { _id: fakeUser._id, username: fakeUser.username },
    participant: meetupData.participant || { _id: "u1003", username: "ReactNinja" },
    createdAt: new Date().toISOString(),
  };
  _meetups = [newMeetup, ..._meetups];
  return newMeetup;
};

export const updateMeetupStatus = async (meetupId, status /*, token */) => {
  const meetup = _meetups.find((m) => m._id === meetupId);
  if (meetup) meetup.status = status;
  return meetup;
};

export const getMeetupHistory = async (/* token */) => {
  return _meetups;
};

export const updateMeetup = async (meetupId, updateData /*, token */) => {
  const meetup = _meetups.find((m) => m._id === meetupId);
  if (meetup) Object.assign(meetup, updateData);
  return meetup;
};

export const getMeetupUsers = async (/* token */) => {
  return fakeUsers.filter((u) => u._id !== fakeUser._id).map((u) => ({
    _id: u._id,
    username: u.username,
    profileImage: u.profileImage,
  }));
};