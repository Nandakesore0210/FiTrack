
import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "fitrack", // Unique app ID
  name: "FiTrack",
  retryFunction: async (attempt) => ({
    delay: Math.pow(2, attempt) * 1000, // Exponential backoff
    maxAttempts: 2,
  }),
});
