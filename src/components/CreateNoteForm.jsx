import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useState } from "react";
import { noteSchema } from "../schema/notes";
import { Save } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CreateNoteForm = ({ onSubmitSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(noteSchema),
  });

  const sendToTheServer = async (data) => {
    try {
      setIsSubmitting(true);
      await axios.post("http://localhost:3001/api/notes", data);
      if (onSubmitSuccess) {
        onSubmitSuccess(); // notify parent page
       
      }
       setTimeout(() => {
      navigate("/notes");
    }, 2000);
    } catch (error) {
      console.error("Error creating note:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(sendToTheServer)}
      className="bg-white shadow-lg rounded-xl p-6 max-w-md mx-auto"
    >
      {/* Title */}
      <label className="block text-gray-700 font-semibold mb-2">Title</label>
      <input
        type="text"
        placeholder="Note Title"
        {...register("title")}
        className={`w-full border ${
          errors.title ? "border-red-500" : "border-gray-300"
        } rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition`}
      />
      {errors.title && (
        <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
      )}

      {/* Content */}
      <label className="block text-gray-700 font-semibold mt-4 mb-2">
        Content
      </label>
      <textarea
        placeholder="Write your note here..."
        {...register("content")}
        className={`w-full h-32 border ${
          errors.content ? "border-red-500" : "border-gray-300"
        } rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none`}
      ></textarea>
      {errors.content && (
        <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 w-full bg-yellow-500 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-yellow-600 transition disabled:opacity-50"
      >
        <Save className="w-5 h-5" />
        {isSubmitting ? "Saving..." : "Save Note"}
      </button>
    </form>
  );
};

export default CreateNoteForm;
