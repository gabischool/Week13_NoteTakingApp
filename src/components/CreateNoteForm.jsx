// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

import { Save } from "lucide-react";

const noteSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  content: z.string().min(5, "Content must be at least 5 characters"),
});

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
    reset,
  } = useForm({
    resolver: zodResolver(noteSchema),
  });

  const sendToTheServer = async (data) => {
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
    
    try {
      setIsSubmitting(true);
      await axios.post("http://localhost:3001/api/notes", data);
      reset(); 
      navigate("/notes"); 
    } catch (error) {
      console.error("Error creating note:", error);
      alert("Failed to create note. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-2xl shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Create Note
      </h1>
      {/* ✅  TailwindCSS */}
      <form onSubmit={handleSubmit(sendToTheServer)} className="space-y-4">
        {/* Title field */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            {...register("title")}
            className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-green-600 focus:ring-green-600"
            placeholder="Enter note title"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Content field */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Content
          </label>
          <textarea
            rows="4"
            {...register("content")}
            className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-green-600 focus:ring-green-600"
            placeholder="Write your note here..."
          />
          {errors.content && (
            <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
          )}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center w-full px-4 py-2 text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-md transition disabled:opacity-50"
        >
          <Save className="mr-2 h-5 w-5" />
          {isSubmitting ? "Saving..." : "Save Note"}
        </button>
      </form>
    </div>
  );
};

export default CreateNoteForm;
