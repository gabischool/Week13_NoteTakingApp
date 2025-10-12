// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema

import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod/src/zod.js";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { noteSchema } from "../schema/notes";

import { Save } from "lucide-react";
import { set } from "zod/v4";


  // TODO: Setup isSubmitting state with useState
  // TODO: create navigate variable and set to useNavigate()


  const CreateNoteForm = () => {
    const [isSubmitting, setIsSubmitting]= useState(false);
    const navigate = useNavigate();
  
    

  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(noteSchema),
  });
  
  
  
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes

    const sendToTheServer = async (data) => {
      try {
        setIsSubmitting(true);
        await axios.post("http://localhost:3001/api/notes", data);
        navigate("/view-notes"); 
      } catch (error) {
        console.error("Error creating note:", error);
      } finally {
        setIsSubmitting(false);
      }

   
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-md mt-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Create Note</h1>
      <form onSubmit={handleSubmit(sendToTheServer)} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Title</label>
          <input
            type="text"
            {...register("title")}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            placeholder="Enter note title"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>
  
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Content</label>
          <textarea
            {...register("content")}
            rows="4"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            placeholder="Enter note content"
          />
          {errors.content && (
            <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
          )}
        </div>
  
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-yellow-600 text-white font-semibold py-2 rounded-lg hover:bg-yellow-700 transition disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "save Note"}
        </button>
      </form>
    </div>
  );
  
};

export default CreateNoteForm;
