import { z } from "zod";

export const noteSchema = z.object({
  
  //TODO: create the title and content schema, 
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters
  title: z
  .string()
  .title("Title is required")
    .max(50, "Title must be 50 characters or less"),
  content: z
  .string()
  .content("Content is required")
    .max(500, "Content must be 500 characters or less"),

      });