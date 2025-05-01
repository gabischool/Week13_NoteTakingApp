// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { z } from "zod";
import { Save } from "lucide-react";

const noteSchema = z.object({
  title: z
  .string()
  .min(1, "Title is required"),
  content: z
  .string()
  .min(1, "Content is required"),
});

const CreateNoteForm = () => {
  // TODO: Setup isSubmitting state with useState
  const [isSubmitting, setIsSubmitting] = useState(false)
  // TODO: create navigate variable and set to useNavigate()
  const navigate = useNavigate();


  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
  const {
    register, 
    handleSubmit,
    formState: {errors},
  } = useForm({
    resolver: zodResolver(noteSchema),
  })

  const sendToTheServer = async (data) => {
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
    try {
      setIsSubmitting(true);
      await axios.post("http://localhost:3001/api/notes", data);
      navigate("/notes"); 
    } catch (error) {
      console.error("Error creating note:", error);
    } finally {
      setIsSubmitting(false);
    }
  };
  

  return (
    <>
    {/* TODO: Setup the form with TailwindCSS, create a form with the following fields: title, content, and submit button */}
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">Create Note</h1>
      <form onSubmit={handleSubmit(sendToTheServer)} className="space-y-4">
        {/* Title Field */}
        <div>
          <label className="block text-sm font-medium">Title</label>
          <input
            type="text"
            {...register("title")}
            className="w-full px-4 py-2 border rounded-xl"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Content Field */}
        <div>
          <label className="block text-sm font-medium">Content</label>
          <textarea
            rows={4}
            {...register("content")}
            className="w-full px-4 py-2 border rounded-xl"
          />
          {errors.content && (
            <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
        >
          <Save size={18} />
          {isSubmitting ? "Submitting..." : "Save Note"}
        </button>
      </form>
    </div>
    </>
  );
};

export default CreateNoteForm;