
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { noteSchema } from "../schema/notes";
import { Save } from "lucide-react";

const CreateNoteForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(noteSchema),
  });

  const sendToTheServer = async (data) => {
    setIsSubmitting(true);
    try {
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

    <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow">

      <h1 className="text-2xl font-bold mb-6 text-gray-800">Create Note</h1>

      <form onSubmit={handleSubmit(sendToTheServer)} className="space-y-6">
    
        <div>

          <label className="block text-sm font-medium text-gray-700 mb-1">

            Title

          </label>

          <input

            type="text"

            placeholder="Note Title"

            {...register("title")}

            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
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

            rows={6}

            placeholder="Write your note here..."

            {...register("content")}

            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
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

          className="w-full inline-flex justify-center items-center gap-2 px-4 py-3 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition disabled:opacity-50"
        >
          <Save size={18} />

          {isSubmitting ? "Saving..." : "Save Note"}

        </button>

      </form>

    </div>

  );
};

export default CreateNoteForm;


  // TODO: Setup isSubmitting state with useState
  // TODO: create navigate variable and set to useNavigate()


  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod

  
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes


  


