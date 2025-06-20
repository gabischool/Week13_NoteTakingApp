import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Save } from "lucide-react";
import { noteSchema } from "../schema/notes";

const CreateNoteForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(noteSchema),
  });

  const sendToTheServer = async (data) => {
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

  return (
    <form
      onSubmit={handleSubmit(sendToTheServer)}
      className="max-w-md mx-auto p-4 bg-white shadow rounded"
    >
      <h1 className="text-xl font-bold mb-4">Create Note</h1>

      {/* Title field */}
      <input
        type="text"
        placeholder="Title"
        {...register("title")}
        className="border p-2 w-full"
      />
      {errors.title && <p className="text-red-500">{errors.title.message}</p>}

      {/* Content field */}
      <textarea
        placeholder="Content"
        {...register("content")}
        className="border p-2 w-full mt-2"
      />
      {errors.content && <p className="text-red-500">{errors.content.message}</p>}

      {/* Submit button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 bg-blue-500 text-white p-2 rounded flex items-center justify-center"
      >
        <Save className="mr-2" />
        {isSubmitting ? "Saving..." : "Save Note"}
      </button>
    </form>
  );
};

export default CreateNoteForm;

