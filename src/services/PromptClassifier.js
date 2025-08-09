module.exports.classifyPrompt = (prompt) => {
  // Dummy classifier for now
  if (prompt.toLowerCase().includes("code")) return "code";
  if (prompt.toLowerCase().includes("story")) return "creative";
  return "general";
};