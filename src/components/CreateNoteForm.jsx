// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { noteSchema } from "../schema/notes";



import { Save } from "lucide-react";

const CreateNoteForm = () => {
  // TODO: Setup isSubmitting state with useState
  // TODO: create navigate variable and set to useNavigate()

  
const [isSubmitting, setIsSubmitting] = useState(false);


  // const { Navigate} =useNavigate();
const navigate = useNavigate();

  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });


  const sendToTheServer = async (data) => {
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
//  setIsSubmitting(true);











 setIsSubmitting(true);
    try {
      await axios.post(`http://localhost:3001/api/notes`, data);
      // Briefly show success state
      setTimeout(() => {
        navigate("/notes");
      }, 500);
    } catch (error) {
      console.log(error);
      // console.error("Failed to create note:", error);
      // alert("Failed to create note. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };





  return (
    <>
    <h1>Create Note</h1>
    {/* TODO: Setup the form with TailwindCSS, create a form with the following fields: title, content, and submit button */}



 <form  className="space-y-6" onSubmit={handleSubmit(async (data) => {
        await sendToTheServer(data);
        reset();
      })}>


 <div className="mb-4">
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700 mb-1 "
        >
          Title
        </label>
        <input
          id="title"
          type="text"
          className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
            errors.title ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Note Title"
          {...register("title")}
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>


<div className="space-y">


<label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
  content
</label>
<input 

type="text"
id="content"
name="content"
 className={`w-full px-3 py-16 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
            errors.title ? "border-red-500" : "border-gray-300"
          }`}

placeholder="Content tittle"



{...register("content")}

 />
</div>






 <div className="flex justify-end">
          <button className="bg-yellow-400 w-full p-2 rounded-md flex items-center justify-center  py-2 px-4 gap-2 disabled:opacity-70">
           Save Note
          </button>
        </div>
      </form>
    



{/* </div> */}

    </>
  );
};

export default CreateNoteForm;
