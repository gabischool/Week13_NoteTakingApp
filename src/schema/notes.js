import { z } from "zod";

export const noteSchema = z.object({
  //TODO: create the title and content schema, 
  title: z
    .string()
    .min(3, "Title ka  ugu yaraan  3 characters")
    .max(50, "Title ka ugu badnaan  50 characters"),
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters
  content: z
    .string()
    .min(5, "Content ka ugu yaraan  5 characters")
    .max(500, "Content ka ugu badnaan  500 characters"),

  });