// TODO: Import useForm, zodResolver, axios, useNavigate,
// useState, and noteSchema

import { useForm } from "react-hook-form";
import React, { useState } from "react";
import axios from "axios";
import { Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { noteSchema } from "../schema/notes.js";


const CreateNoteForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false); 
  const [submitError, setSubmitError] = useState(""); 
  const navigate = useNavigate();

   const {
    register,
    handleSubmit,
    reset, // Added reset for use in sendToTheServer
    formState: { errors },
  } = useForm({
    resolver: zodResolver(noteSchema),
  });
console.log(errors)
  // TODO: Setup isSubmitting state with useState
  // TODO: create navigate variable and set to useNavigate()

  // TODO: Set up the form with useForm from react-hook-form
  // and zodResolver from @hookform/resolvers/zod

  async function sendToTheServer(data) {
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server
    // using the endpoint http://localhost:3001/api/notes
console.log("Data", data)
   setIsSubmitting(true);
  setSubmitSuccess(false);
  setSubmitError("");

    try {
      await axios.post("http://localhost:3001/api/notes", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setSubmitSuccess(true);
      reset();
      onSubmitSuccess();

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      setSubmitError(
        "There was an error submitting your form. Please try again."
      );
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };
       
  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-smokywhite-100 rounded-lg shadow-lg">
      <form onSubmit={handleSubmit(sendToTheServer)} className="space-y-4">
        {/* Title Field */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-yellow-900">
            Title
          </label>
          <input
            id="title"
            type="text"
            {...register("title")}
            className="mt-1 block w-full px-4 py-2 border border-smokywhite-100 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"
          />
          {errors.title && (
              <p className="error-message">{errors.title.message}</p>
            )}
        </div>

        {/* Content Field */}
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-smokywhite-100">
            Content
          </label>
          <textarea
            id="content"
            rows="4"
            {...register("content")}
            className="mt-1 block w-full px-4 py-2 border border-smokywhite-100 rounded-md shadow-sm focus:ring-smokywhite-100 focus:border-smokywhite-100"
          />
          {errors.content && (
              <p className="error-message">{errors.content.message}</p>
            )}
        </div>

        {/* Submit Button */}
        <div className="w-full flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-md transition duration-200">
          <button
  type="submit"
  className="w-full flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
>
  {isSubmitting ? (
    "Submitting..."
  ) : (
    <>
      <Save className="h-5 w-5" />
      Save Note
    </>
  )}
</button>
        </div>
      </form>
    </div> 
  );
};

export default CreateNoteForm;
