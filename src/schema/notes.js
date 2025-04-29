import { z } from "zod";

export const noteSchema = z.object({
  //TODO: create the title and content schema, 
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters
  title: z.string()
  .min(1, 'Title is required')
  .max(50, "Maximum input length is 50 characters or fewer")
  .regex(/^[A-Za-z\s.,!?"-]+$/,"Only letters and spaces are allowed"),
  content: z.string()
  .min(1, 'Content is required')
  .max(500, "Maximum allowed length is 500 characters or fewer")
  .regex(/^[A-Za-z\s.,!?"-]+$/,"Only letters and spaces are allowed"),
  });