import { z } from "zod";

export const noteSchema = z.object({


   title: z
   .string()
   .min(1, "title is required")
   .max(50, "title must be at most 50 characters"),

   content: z
   .string()
   .min(1, "Content is required")
   .max(500, "title must be at most 500 characters"),

    });

    
  //TODO: create the title and content schema, 
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters

