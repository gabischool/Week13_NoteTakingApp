import { z } from "zod";

export const noteSchema = z.object({
  title: z 
  .string()
  .min (3, "Title must be at least 3 characters")
  .max (50, "Title must be less than 100 characters"),

  content: z
  .string ()
  .min (10, "Content must be more then 10 characters")
  .max (500, "Content must be less than 500 characters"),

  //TODO: create the title and content schema, 
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters

  });