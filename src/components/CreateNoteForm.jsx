// ✅ Import dependencies
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Save } from "lucide-react";
import { noteSchema } from "../schema/notes"; // make sure path is correct
const CreateNoteForm = () => {
  // ✅ Setup isSubmitting state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Navigation
  const navigate = useNavigate();

  // ✅ Setup form with react-hook-form + zodResolver
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(noteSchema),
  });

  // ✅ Send data to server
  const sendToTheServer = async (data) => {
    try {
      setIsSubmitting(true);
      await axios.post("http://localhost:3001/api/notes", data);
      navigate("/"); // redirect back to homepage or notes list
    } catch (error) {
      console.error("Error creating note:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6">
      <h1 className="text-2xl font-bold mb-6">Create Note</h1>

      {/* ✅ Form setup */}
      <form onSubmit={handleSubmit(sendToTheServer)} className="space-y-4">
        {/* Title field */}
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            {...register("title")}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            placeholder="Enter note title"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Content field */}
        <div>
          <label className="block text-sm font-medium mb-1">Content</label>
          <textarea
            {...register("content")}
            rows="5"
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            placeholder="Write your note..."
          />
          {errors.content && (
            <p className="text-red-500 text-sm mt-1">
              {errors.content.message}
            </p>
          )}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          <Save size={18} />
          {isSubmitting ? "Saving..." : "Save Note"}
        </button>
      </form>
    </div>
  );
};

export default CreateNoteForm;
