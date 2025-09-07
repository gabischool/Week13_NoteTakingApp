import { z } from "zod";

export const noteSchema = z.object({
  //TODO: create the title and content schema, 
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters
  title: z
  .string().min(10, "Title must be at least 10 characters")
  .max(50, "Title must be less than 50 characters"),
  content: z
  .string()
  .min(50, "Content must be at least 50 characters")
  .max(500, "Content must be less than  500 characters")

  });

  export default noteSchema