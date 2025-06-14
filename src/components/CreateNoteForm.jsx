import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { noteSchema } from "../schema/notes"; // Adjust path if needed
import { Save } from "lucide-react";

const CreateNoteForm = () => {
  // ✅ Setup isSubmitting state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Setup navigate
  const navigate = useNavigate();

  // ✅ Set up useForm with zodResolver
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(noteSchema),
  });

  // ✅ Submit handler
  const sendToTheServer = async (data) => {
    setIsSubmitting(true);
    try {
      await axios.post("http://localhost:3001/api/notes", data);
      navigate("/notes");
    } catch (err) {
      console.error("Error creating note:", err);
      alert("Failed to create note.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <h1 className="text-2xl font-bold text-center mt-8">Create Note</h1>
      {/* ✅ Form with TailwindCSS */}
      <form
        onSubmit={handleSubmit(sendToTheServer)}
        className="max-w-xl mx-auto mt-8 p-6 space-y-6 bg-white border rounded shadow"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            type="text"
            {...register("title")}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">
              {errors.title.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Content
          </label>
          <textarea
            {...register("content")}
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {errors.content && (
            <p className="text-red-500 text-sm mt-1">
              {errors.content.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-yellow-400 text-white font-medium rounded-md hover:bg-yellow-500 transition disabled:opacity-50"
        >
          <Save size={16} />
          {isSubmitting ? "Saving..." : "Save Note"}
        </button>
      </form>
    </>
  );
};

export default CreateNoteForm;
