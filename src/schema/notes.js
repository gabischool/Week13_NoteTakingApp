import { z } from "zod";

export const noteSchema = z.object({
  //TODO: create the title and content schema,
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters
  title: z
    .string()
    .nonempty("Title is Required")
    .max(50, "Title must be maxium 50 characters"),
  content: z
    .string()
    .nonempty("Content is Required")
    .max(500, "Content must be maxium 500 Characters."),
});
