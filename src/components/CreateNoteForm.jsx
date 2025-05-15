// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import { useForm } from "react-hook-form";
import {zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import {useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { noteSchema } from "../schema/notes";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";





import { Save } from "lucide-react";

const CreateNoteForm = () => {
  // TODO: Setup isSubmitting state with useState
  // TODO: create navigate variable and set to useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const [editorContent, setEditorContent] = useState(""); 


  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
  const {
    register, handleSubmit,setValue,formState: { errors },
  } = useForm({
    resolver: zodResolver(noteSchema),
  });

  const handleEditorChange = (value) => {
    setEditorContent(value);
    setValue("content", value);
  }
  const sendToTheServer = async (data) => {
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
    setIsSubmitting(true);
    try {
      await axios.post("http://localhost:3001/api/notes", data);
      navigate("/"); 
    } catch (error) {
      console.error("Error creating note:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
    <h1 className="text-2xl font-bold mb-4">Create Note</h1>
    {/* TODO: Setup the form with TailwindCSS, create a form with the following fields: title, content, and submit button */}
    <form
        onSubmit={handleSubmit(sendToTheServer)}
        className="space-y-4 max-w-md mx-auto"
      >
        <div>
          <label htmlFor="title" className="block font-medium mb-1">
            Title
          </label>
          <input
            id="title"
            type="text"
            {...register("title")}
            className="w-full p-2 border border-gray-300 rounded"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block font-medium mb-1">
            Category
          </label>
          <select
            id="category"
            {...register("category")}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="">Select a category</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="study">Study</option>
          </select>
          {errors.category && (
            <p className="text-red-500 text-sm mt-1">
              {errors.category.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="content" className="block font-medium mb-1">
            Content
          </label>
          <textarea
            id="content"
            rows={5}
            {...register("content")}
            className="w-full p-2 border border-gray-300 rounded"
          />
          {errors.content && (
            <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : "Create Note"}
        </button>
       

      </form>
      
    </>
    
  );
};


export default CreateNoteForm;
