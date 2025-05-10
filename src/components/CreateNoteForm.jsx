// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { noteSchema } from "../schema/notes"
import { Save } from "lucide-react";

const CreateNoteForm = () => {
  // TODO: Setup isSubmitting state with useState
  // TODO: create navigate variable and set to useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [tags, setTags] = useState([]);
  const navigate = useNavigate();

  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
  const {
    register,
    handleSubmit,
    reset,
    formState:{ errors },
  } = useForm({
    resolver:zodResolver(noteSchema)
  })

  const handleTagChange = (event) => {
    setTags(event.target.value.split(","));
  };

  const sendToTheServer = async (data) => {
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
    try {
      setIsSubmitting(true);
      await axios.post("http://localhost:3001/api/notes", data);
      setSuccessMessage("Successfully added note!");
      reset(); 
      setTimeout(() => setSuccessMessage(""), 3000);

    } catch (error) {
      console.error("Error creating note:", error);
    } finally {
      setIsSubmitting(false);
    }
  
  };

  return (
    <>
    <h1>Create Note</h1>
    {/* TODO: Setup the form with TailwindCSS, create a form with the following fields: title, content, and submit button */}
    {successMessage && (
        <div className="bg-orange-100 border border-orange-300 text-orange-800 px-4 py-2 rounded mb-4">
          {successMessage}
        </div>
    )}

    <input
      type="text"
      placeholder="Enter tag"
      onChange={handleTagChange}
      className="tags-input"
    />
    <div>{tags.join(", ")}</div>
      
    <form
    onSubmit={handleSubmit(sendToTheServer)}
    className="space-y-6 bg-white p-6 rounded-xl shadow-md"
  >
    <div>
      <label className="block font-semibold mb-1">Title</label>
      <input
        type="text"
        {...register("title")}
        className="w-full border border-gray-300 rounded px-3 py-2"
      />
      {errors.title && (
        <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
      )}
    </div>

    <div>
      <label className="block font-semibold mb-1">Content</label>
      <textarea
        {...register("content")}
        className="w-full border border-gray-300 rounded px-3 py-2"
        rows={5}
      ></textarea>
      {errors.content && (
        <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
      )}
    </div>

    
    <button
      type="submit"
      disabled={isSubmitting}
      className="flex justify-center items-center w-full gap-2 bg-yellow-600 text-white  px-8 py-2 rounded hover:bg-yellow-700 disabled:opacity-50"
    >
      <Save className="w-4 h-4" />
      {isSubmitting ? "Saving..." : "Save Note"}
    </button>
    
  </form>
    </>
  );
};

export default CreateNoteForm;
