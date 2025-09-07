import { z } from "zod";

export const noteSchema = z.object({
  //TODO: create the title and content schema, 
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters
   title: z
    .string()
    .min(1, { message: "Title is required" })
    .max(50, { message: "Title cannot exceed 50 characters" }),
    content: z
      .string()
      .min(1, { message: "Content is required" })
      .max(500, { message: "Content cannot exceed 500 characters" }),

  });