import { z } from "zod";

export const noteSchema = z.object({
  //TODO: create the title and content schema, 
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters

title: z
.string()
.min(1, "Title is required")
.max(50, "Title must be max 50 characters"),

content: z
.string()
  .min(1, "content is required")
  .max(500, "content must be max 500 characters"),



  });