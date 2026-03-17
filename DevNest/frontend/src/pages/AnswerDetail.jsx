import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getQuestions, fakeUser } from "../data/fakeData";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const AnswerDetail = () => {
  const { id } = useParams(); // The answer ID from the route
  const [answer, setAnswer] = useState(null);
  const [question, setQuestion] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    try {
      // Find the answer in fake data
      const questions = getQuestions();
      for (const q of questions) {
        const found = q.answers.find((a) => a._id === id);
        if (found) {
          setAnswer(found);
          setQuestion({ title: q.title, description: q.description });
          setComments([]);
          break;
        }
      }
      if (!answer) {
        setError("Answer not found.");
      }
    } catch (err) {
      setError("❌ Error fetching answer details.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  const handleVote = async (type) => {
    if (!answer) return;
    if (type === "upvote") {
      setAnswer((prev) => ({ ...prev, upvotes: prev.upvotes + 1 }));
    } else {
      setAnswer((prev) => ({ ...prev, downvotes: prev.downvotes + 1 }));
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!newComment.trim()) {
      alert("Comment cannot be empty.");
      return;
    }

    const newCommentObj = {
      _id: "c" + Date.now(),
      text: newComment,
      user: { _id: fakeUser._id, username: fakeUser.username },
      createdAt: new Date().toISOString(),
    };
    setComments((prev) => [...prev, newCommentObj]);
    setNewComment("");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-6 flex justify-center">
      <div className="w-full max-w-3xl bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
        {loading ? (
          <div className="animate-pulse">
            <div className="h-6 w-3/4 bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>
            <div className="h-20 w-full bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>
          </div>
        ) : error ? (
          <p>{error}</p>
        ) : answer ? (
          <>
            <h1 className="text-2xl font-bold mb-4">Answer Details</h1>
            <div className="mb-6">
              <p className="text-gray-700 dark:text-gray-300">{answer.text}</p>
              <div className="mt-4 flex items-center gap-4">
                <button
                  onClick={() => handleVote("upvote")}
                  className="flex items-center gap-1 text-blue-500 hover:text-blue-600"
                >
                  <FaArrowUp /> {answer.upvotes} Upvotes
                </button>
                <button
                  onClick={() => handleVote("downvote")}
                  className="flex items-center gap-1 text-red-500 hover:text-red-600"
                >
                  <FaArrowDown /> {answer.downvotes} Downvotes
                </button>
                <span>Answered by: {answer.user?.username || "Anonymous"}</span>
              </div>
            </div>

            <div className="border-t border-gray-300 dark:border-gray-700 pt-4">
              <h2 className="text-xl font-semibold mb-2">
                Associated Question:
              </h2>
              {question && (
                <div>
                  <h3 className="text-lg font-medium">{question.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {question.description}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-4">Comments</h2>
              {comments.length === 0 ? (
                <p>No comments yet. Be the first to comment!</p>
              ) : (
                <ul className="space-y-4">
                  {comments.map((comment) => (
                    <li key={comment._id}>
                      <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p>{comment.text}</p>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          - {comment.user?.username || "Anonymous"}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              <form onSubmit={handleAddComment} className="mt-4">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full p-3 border rounded-lg dark:bg-gray-700"
                  placeholder="Add your comment here..."
                />
                <button className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                  Submit Comment
                </button>
              </form>
            </div>
          </>
        ) : (
          <p>Answer not found.</p>
        )}
      </div>
    </div>
  );
};

export default AnswerDetail;
