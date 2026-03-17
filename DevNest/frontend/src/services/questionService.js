import {
  getQuestions as fetchFakeQuestions,
  getQuestionById,
  addQuestion as addFakeQuestion,
  fakeUser,
} from "../data/fakeData";

let _questions = null;
const getQuestionsCache = () => {
  if (!_questions) _questions = fetchFakeQuestions();
  return _questions;
};

export const postQuestion = async (questionData /*, token */) => {
  const newQ = addFakeQuestion(questionData);
  _questions = null; // bust cache
  return newQ;
};

export const getQuestions = async () => {
  return getQuestionsCache();
};

export const upvoteQuestion = async (id /*, token */) => {
  const q = getQuestionsCache().find((q) => q._id === id);
  if (q) q.upvotes += 1;
  return q;
};

export const downvoteQuestion = async (id /*, token */) => {
  const q = getQuestionsCache().find((q) => q._id === id);
  if (q) q.downvotes += 1;
  return q;
};

export const toggleBookmark = async (id /*, token */) => {
  const q = getQuestionsCache().find((q) => q._id === id);
  if (q) {
    const idx = q.bookmarkedBy.indexOf(fakeUser._id);
    if (idx > -1) q.bookmarkedBy.splice(idx, 1);
    else q.bookmarkedBy.push(fakeUser._id);
  }
  return q;
};

export const getBookmarkedQuestions = async (/* token */) => {
  return getQuestionsCache().filter((q) =>
    q.bookmarkedBy.includes(fakeUser._id)
  );
};

export const getMyQuestions = async (/* token */) => {
  return getQuestionsCache().filter((q) => q.user._id === fakeUser._id);
};

export const deleteMyQuestion = async (id /*, token */) => {
  _questions = getQuestionsCache().filter((q) => q._id !== id);
  return { message: "Question deleted" };
};
