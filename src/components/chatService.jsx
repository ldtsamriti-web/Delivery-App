export async function sendMessageToAI(userMessage) {
  try {
    // 🌱 Placeholder: Smart reply simulation (for now)
    // Later: Replace with real OpenAI API call

    const staticReplies = [
      "Sure, I’ll help you with that!",
      "I’m checking… just a moment! 🕵️‍♂️",
      "Can you give me more details?",
      "Interesting! Tell me more…",
      "Okay! 👍",
    ];

    return staticReplies[Math.floor(Math.random() * staticReplies.length)];
  } catch (error) {
    return "Oops! Something went wrong 😅";
  }
}
