// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema

import { useForm } from "react-hook-form";
import axios  from "axios"
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import noteSchema from "../schema/notes";

import { Save } from "lucide-react";

const CreateNoteForm = () => {
  // TODO: Setup isSubmitting state with useState
  const [isSubmitting, setIsSubmitting] = useState(false);

  // TODO: create navigate variable and set to useNavigate()
  const navigate = useNavigate();

  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    reset 
  } = useForm({
    resolver: zodResolver(noteSchema),
    defaultValues: {title: "", content: ""}
  });


      // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes

  const sendToTheServer = async (data) => {
    setIsSubmitting(true);
     try {
      await axios.post("http://localhost:3001/api/notes", data, 
       { headers: {
        "Content-Type": "application/json"
       }}
      )
      reset()
      setTimeout(() => {
        navigate("/ViewNotes")
      }, 2000);
      
     } catch (err) {
      console.log({"Error": err})
     }

  };
  

  return (
    <div className="bg-white rounded-x1 shadow-md p-6 md:p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl mb-6">Create a New Note</h1>
      {/* TODO: Setup the form with TailwindCSS, create a form with the following fields: title, content, and submit button */}
      <form className="space-y-6" onSubmit={handleSubmit(sendToTheServer)}>
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            {...register("title")}
            placeholder="Note Title"
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>
        {errors.title && (
          <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>
        )}
        <div>
          <label
            htmlFor="content"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Content
          </label>
          <textarea
            type="text"
            id="content"
            {...register("content")}
            className="w-full p-4 border border-gray-300 rounded-md"
            placeholder="Write your note here..."
          ></textarea>
        </div>
        {errors.content && (
          <p className="text-red-600 text-sm mt-1">{errors.content.message}</p>
        )}
        <div>
          <button
            type="submit"
            className="w-full bg-yellow-500 flex  align-center justify-center text-white p-2 rounded-md hover:bg-yellow-600 cursor-pointer"
          >
            <Save size={20} className="mr-1"/>
            Save Note
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateNoteForm;
