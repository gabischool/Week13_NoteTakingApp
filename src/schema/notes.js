import { z } from "zod";

export const noteSchema = z.object({
  title: z.string().max(50, "Title must be 50 characters or fewer").min(1, "Title is required"),
  content: z.string().max(500, "Content must be 500 characters or fewer").min(1, "Content is required"),
});
