import {
  getQuestionById,
  addAnswerToQuestion,
  fakeUser,
  getQuestions,
} from "../data/fakeData";

export const postAnswer = async (questionId, text /*, token */) => {
  const newAnswer = addAnswerToQuestion(questionId, text);
  return newAnswer;
};

export const getAnswers = async (questionId) => {
  const q = getQuestionById(questionId);
  return q ? q.answers : [];
};

export const upvoteAnswer = async (answerId /*, token */) => {
  const questions = getQuestions();
  for (const q of questions) {
    const ans = q.answers.find((a) => a._id === answerId);
    if (ans) {
      ans.upvotes += 1;
      return ans;
    }
  }
  return null;
};

export const downvoteAnswer = async (answerId /*, token */) => {
  const questions = getQuestions();
  for (const q of questions) {
    const ans = q.answers.find((a) => a._id === answerId);
    if (ans) {
      ans.downvotes += 1;
      return ans;
    }
  }
  return null;
};

export const acceptAnswer = async (answerId /*, token */) => {
  const questions = getQuestions();
  for (const q of questions) {
    const ans = q.answers.find((a) => a._id === answerId);
    if (ans) {
      // un-accept all others
      q.answers.forEach((a) => (a.isAccepted = false));
      ans.isAccepted = true;
      return ans;
    }
  }
  return null;
};

export const deleteAnswer = async (answerId /*, token */) => {
  const questions = getQuestions();
  for (const q of questions) {
    const idx = q.answers.findIndex((a) => a._id === answerId);
    if (idx > -1) {
      q.answers.splice(idx, 1);
      return { message: "Answer deleted" };
    }
  }
  return { message: "Answer not found" };
};

export const getMyAnswers = async (/* token */) => {
  const questions = getQuestions();
  const myAnswers = [];
  for (const q of questions) {
    for (const ans of q.answers) {
      if (ans.user._id === fakeUser._id) {
        myAnswers.push({ ...ans, question: { _id: q._id, title: q.title } });
      }
    }
  }
  return myAnswers;
};

export const deleteMyAnswer = async (answerId /*, token */) => {
  return deleteAnswer(answerId);
};
