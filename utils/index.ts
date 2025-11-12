export const extractConvexError = (error: any) => {
  if (!error?.message) return "Something went wrong, please try again";

  const match = error.message.match(/Uncaught Error:\s*(.*)/);
  if (match && match[1]) {
    return match[1].trim();
  }

  return error.message
    .replace(/\[CONVEX.*?\]/g, "")
    .replace(/Server Error/g, "")
    .trim();
};
