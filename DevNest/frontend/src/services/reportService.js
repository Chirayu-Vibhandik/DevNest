export const createReport = async (/* reportData, token */) => {
  return { message: "Report submitted successfully (demo mode).", _id: "r" + Date.now() };
};

export const checkReport = async (/* contentId, contentType, token */) => {
  return { hasReported: false };
};
