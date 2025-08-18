import { z } from "zod";
  //TODO: create the title and content schema, 
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters



 const noteSchema = z.object({
  title: z
       .string()
       .min(2, "Make sure the title is required")
       .max(50, "Title cannot be longer then 50 characters"),
  
       content: z
          .string()
          .min(2, "Make sure the content is required")
          .max(500, "content cannot be longer then 500 characters")
          
  
  });

 export default noteSchema;