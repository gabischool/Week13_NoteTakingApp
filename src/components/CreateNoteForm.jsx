// ✅ CreateNoteForm.jsx with ReactQuill rich text editor integration

// 👇 Import necessary React and utility libraries
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css"; // ✅ Quill default theme

// 👇 Import the Zod schema for note validation
import { noteSchema } from "../schema/notes";

import { Save } from "lucide-react";

const CreateNoteForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);

  const navigate = useNavigate();

  // ✅ Setup react-hook-form with zod validation and Controller for ReactQuill
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });

  // ✅ Submit note to the backend
  const sendToTheServer = async (data) => {
    try {
      setIsSubmitting(true);
      data.tags = tags;
      await axios.post("http://localhost:3001/api/notes", data);
      setSuccessMessage("Note created successfully!");
      reset();
      setTags([]);
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      console.error("Failed to create note:", error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ✅ Handle tag addition
  const addTag = () => {
    const trimmed = tagInput.trim();
    if (
      trimmed &&
      !tags.includes(trimmed) &&
      tags.length < 5 &&
      trimmed.length <= 15
    ) {
      setTags((prev) => [...prev, trimmed]);
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Create Note</h1>

      {/* ✅ Success message */}
      {successMessage && (
        <p className="text-green-600 text-sm mb-4">{successMessage}</p>
      )}

      <form
        onSubmit={handleSubmit(sendToTheServer)}
        className="space-y-4 bg-white shadow-md rounded-md p-6 w-full max-w-lg mx-auto"
      >
        {/* ✅ Title Input */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="Note Title"
            {...register("title")}
            className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="text-xs text-gray-500 mt-1">
            {watch("title")?.length || 0}/50
          </div>
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* ✅ Rich Text Editor using ReactQuill */}
        <div>
          <label htmlFor="content" className="block text-sm font-medium mb-1">
            Content
          </label>
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <ReactQuill
                theme="snow"
                value={field.value}
                onChange={field.onChange}
                className="bg-white rounded-md"
              />
            )}
          />
          <div className="text-xs text-gray-500 mt-1">
            {watch("content")?.length || 0}/500
          </div>
          {errors.content && (
            <p className="text-red-500 text-sm mt-1">
              {errors.content.message}
            </p>
          )}
        </div>

        {/* ✅ Tags Input */}
        <div>
          <label className="block text-sm font-medium mb-1">Tags</label>
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addTag();
              }
            }}
            placeholder="Press Enter to add"
            className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-yellow-100 text-yellow-800 px-2 py-1 text-sm rounded-md flex items-center"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-1 text-xs text-red-600 hover:text-red-800"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {tags.length}/5 tags — max 15 chars each
          </div>
        </div>

        {/* ✅ Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md disabled:opacity-50 w-full"
        >
          <Save className="w-4 h-4" />
          {isSubmitting ? "Saving..." : "Save Note"}
        </button>
      </form>
    </>
  );
};

export default CreateNoteForm;
