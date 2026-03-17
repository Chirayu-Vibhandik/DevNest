import { createContext, useEffect, useState } from "react";
import { getQuestions as fetchFakeQuestions } from "../data/fakeData";

export const QuestionContext = createContext();

// eslint-disable-next-line react/prop-types
export const QuestionProvider = ({ children }) => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    // Load fake questions — no backend call
    setQuestions(fetchFakeQuestions());
  }, []);

  return (
    <QuestionContext.Provider value={{ questions, setQuestions }}>
      {children}
    </QuestionContext.Provider>
  );
};
