// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import { useForm } from "react-hook-form";
import {zodResolver} from '@hookform/resolvers/zod'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import { noteSchema } from '../schema/notes'

import { Save } from "lucide-react";
import React,{ useState } from "react";

const CreateNoteForm = ({onSubmitSuccess}) => {
  // TODO: Setup isSubmitting state with useState
  // TODO: create navigate variable and set to useNavigate()
  const [isSubmitting, setIsSubmitting] =useState(false)
  
  const [submitError, setSubmitError] = useState ('')
  
 const navigate = useNavigate();

  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
  const {
    register,
    handleSubmit,
    formState:{errors},
    reset,
   
 } = useForm({
   mode: "onChange",
   resolver: zodResolver(noteSchema)
 })

  
  //   // TODO: Send the data to the server
  //   // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
 
const sendToTheServer = async (data) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      await axios.post("http://localhost:3001/api/notes", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      reset();
      if (onSubmitSuccess) {
        onSubmitSuccess(); // Ensure onSubmitSuccess is defined before calling it
      }
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      setSubmitError("There was an error submitting your form. Please try again.");
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <>
    
    {/* TODO: Setup the form with TailwindCSS, create a form with the following fields: title, content, and submit button */}
        <div className="bg-white rounded-xl shadaw-md p-6 max-w-4xl mx-auto">
        
         <form
      onSubmit={handleSubmit(sendToTheServer)}
      className="space-y-6 bg-white w-[70%] h-[100%] px-4 py-5 ml-20 shadow-sm"
    >
      <h1>Create a New Note</h1>
      <div className="grid grid-cols-1 md:grid-cols-1 gap-x-6 gap-y-4">
        {/* Title Field */}
        <div className="grid grid-cols-1">
          <label htmlFor="title" className="form-label">
            Title*
          </label>
          <input
            id="title"
            type="text"
            placeholder="Note Title"
            className="border border-gray-500 py-1 px-2 rounded-md outline-none"
            {...register("title")}
          />
          {errors.title && <p className="error-message text-red-500">{errors.title.message}</p>}
        </div>

        {/* Content Field */}
        <div className="grid grid-cols-1">
          <label htmlFor="content" className="form-label">
            Content*
          </label>
          <textarea
            id="content"
            placeholder="Write your note here"
            className="border border-gray-500 py-1 px-2 rounded-md outline-none w-full resize-none"
            {...register("content")}
          />
          {errors.content && <p className="error-message text-red-500">{errors.content.message}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="flex items-center justify-center bg-yellow-500 text-white py-2 px-4 rounded-md text-center gap-x-2"
          disabled={isSubmitting}
        >
          <Save className="size-5" />
          <span>{isSubmitting ? "Submitting..." : "Save Note"}</span>
        </button>
      </div>

      {submitError && <p className="error-message text-red-500">{submitError}</p>}
    </form>
        </div>
    </>
  );
};

export default CreateNoteForm;
