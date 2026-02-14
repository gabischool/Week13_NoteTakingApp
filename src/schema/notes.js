import { z } from "zod";

export const noteSchema = z.object({
  //TODO: create the title and content schema, 
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters
   title: z
        .string()
        .max(50, "Name must be under 100"),
        
         content: z
        .string()
        .max(500, "Name must be under 100"),
        

  });