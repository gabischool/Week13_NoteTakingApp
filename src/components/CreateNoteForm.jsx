// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { noteSchema } from "../schema/notes";


import { Save } from "lucide-react";

const CreateNoteForm = () => {
  // TODO: Setup isSubmitting state with useState
  // TODO: create navigate variable and set to useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();



  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
  const form = useForm({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });
  const { register, handleSubmit, formState: { errors } } = form;

  const sendToTheServer = async (data) => {
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
    setIsSubmitting(true);
    try {
      await axios.post("http://localhost:3001/api/notes", data);
      navigate("/notes");
    } catch (error) {
      console.error("Error creating note:", error);
    } finally {
      setIsSubmitting(false);
    }
  };
  const onSubmit = (data) => {
    sendToTheServer(data);
  };
  const onError = (errors) => {
    console.error("Form errors:", errors);
  };

  return (
    <>
    <h1>Create Note</h1>
    {/* TODO: Setup the form with TailwindCSS, create a form with the following fields: title, content, and submit button */}
    <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Title
        </label>
        <input
          id="title"
          type="text"
          {...register("title")}
          className={`mt-1 block w-full p-2 border rounded-md ${errors.title ? "border-red-500" : "border-gray-300"}`}
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700">
          Content
        </label>
        <textarea
          id="content"
          {...register("content")}
          className={`mt-1 block w-full p-2 border shadow-md ${errors.content ? "border-red-500" : "border-gray-300"}`}
        />
        {errors.content && <p className="text-red-500 text-sm">{errors.content.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`inline-flex items-center px-4 py-2 bg-yellow-600 text-white font-semibold rounded-md shadow-sm hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <Save className="mr-2 h-5 w-5" />
        Save Note
      </button>
    </form>
    </>
  );

};

export default CreateNoteForm;
