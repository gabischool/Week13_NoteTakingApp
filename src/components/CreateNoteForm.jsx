// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { notes } from "../schema/notes.js"


import { Save } from "lucide-react";

const CreateNoteForm = () => {
  // TODO: Setup isSubmitting state with useState
  const [isSubmitting, setIsSubmitting] = useState(false)
  // TODO: create navigate variable and set to useNavigate()
  const navigate = useNavigate()


  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
  const {
    register,
    handleSubmit,
    formState: { errors },
  
  } = useForm({
      resolver: zodResolver(notes),
     
  })



  const sendToTheServer = async (data) => {
    try {
      setIsSubmitting(true);
      await axios.post("http://localhost:3001/api/notes", data);
      navigate("/notes");
    } catch (error) {
      console.error("Error creating note:", error);
      setIsSubmitting(false);

    }
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
  };

  return (
    <div className="max-w-md p-6 border-none-gray-300 rounded-md bg-white">
    <h1 className="text-xl mb-[15px]">Create Note</h1>
    {/* TODO: Setup the form with TailwindCSS, create a form with the following fields: title, content, and submit button */}
     <form onSubmit={handleSubmit(sendToTheServer)}>
     
      
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title
        </label>
        <input 
          type="text"
          
          placeholder="note Title"
          className="w-full border border-gray rounded pl-2 mb-3"
          {...register("title")}
        />
{errors.title &&(
  <p className="text-red-500 text-sm">{errors.title.message}</p>
)}

      </div>
      
      <div>
      <label htmlFor="Content" className="block text-sm font-medium text-gray-700 mb-1">
          Content
        </label>
        <textarea
          id="content"
          placeholder="note Content"
          className="border border-gray w-[400px] h-36 p-3 rounded resize-none mb-3"
          {...register("content")}
          >
        </textarea>
        {errors.content &&(
  <p className="text-red-500 text-sm">{errors.content.message}</p>
)}
    


      </div>
      <button
         type="submit"
         disabled={ isSubmitting }
         className="flex text-white w-full bg-yellow-600 justify-center gap-2 rounded"
      >
       {isSubmitting ? (
         "Saving..."
       ) : (
         <>
           <Save className="w-4"/>
           Save Note
         </>
       )}

      </button>
     </form>
    </div>
  );
};

export default CreateNoteForm;
