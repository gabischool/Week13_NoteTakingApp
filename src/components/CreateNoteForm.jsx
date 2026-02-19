// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { noteSchema } from "../schema/notes";
import { Save } from "lucide-react";


  // TODO: Setup isSubmitting state with useState
  // TODO: create navigate variable and set to useNavigate()
  const CreateNoteForm = () => {
const [isSubmitting, setIsSubmitting] = useState(false);
const navigate = useNavigate();


  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm( {
  resolver : zodResolver(noteSchema),
  defaultValues : { title: "" , content: ""}
});
  
    // TODO: Send the data to the server
  // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
  const sendToTheServer = async (data) => {
  setIsSubmitting(true);
  try {
     await axios.post("http://localhost:3001/api/notes", data);
          

        reset()
        navigate("/");

    } catch (error) {
        console.error(error)
 

 } finally {
  setIsSubmitting(false);
   }

};

  return (

 
    
 
    <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-xl ">
         <h1 className="text-2xl font-bold mb-4">Create Note</h1>
         <form onSubmit={handleSubmit(sendToTheServer)} className="space-y-4">
          <div>
          <input
            type="text"
            placeholder="Title"
            {...register("title")}
            className="w-full p-2 border rounded-lg"
          />
          {errors.title && (
            <p  className="text-red-500 text-sm">
              {errors.title.message}
            </p>
          )}
            </div>
            <div>
              <textarea
              placeholder="content"
              {...register("content")}
              className="w-full p-2 border rounded-lg"
              rows="4"
              />
              {errors.content && (
                <p className="text-red-500 text-sm">
                  {errors.content.message}
                   </p>  
              )}
            </div>
            <button
            type="submit"
            disabled={isSubmitting}
            className= "flex items-center gap-2 bg-blue-600 text-white px-4 py-2 
            rounded-lg hover:bg-blue-700 disabled:opacity-50">
              <Save size={18} />
              {isSubmitting ? "Saving..." : "Save Note"}
              </button>
         </form>

    </div>
  );
};

export default CreateNoteForm;
