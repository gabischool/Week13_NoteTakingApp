// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { noteSchema } from "../schema/notes";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Save } from "lucide-react";
import { useState } from "react";

const CreateNoteForm = () => {
  // TODO: Setup isSubmitting state with useState
  const [isSubmitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  // TODO: create navigate variable and set to useNavigate()
  const navigate = useNavigate();

  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
    reset,
  } = useForm({
    mode: "onChange",
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });

  const sendToTheServer = async (data) => {
    // TODO: Send the data to the server
    setSubmitting(true);
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
    try {
      await axios.post("http://localhost:3001/api/notes", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      reset();
      navigate("/notes");
    } catch (error) {
      setSubmitError(
        "There was an error submitting your form. Please try again."
      );
      console.error("Form submission error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* TODO: Setup the form with TailwindCSS, create a form with the following fields: title, content, and submit button */}
      <div className="bg-white rounded-xl shadow-md p-6 md:p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Create a New Note
        </h2>

        {submitError && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-md p-4 mb-6 flex items-start">
            <AlertCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium">Submission failed</p>
              <p className="text-sm">{submitError}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(sendToTheServer)} className="space-y-6">
          <div className="flex flex-col align-middle justify-center">
            <div className="flex flex-col align-middle justify-center gap-3">
              <label htmlFor="Title" className="form-label">
                Title
              </label>
              <input
                id="Title"
                type="text"
                placeholder="Note Title"
                className={`w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500  ${
                  errors.name ? "border-red-500" : ""
                }`}
                {...register("title")}
              />
              {errors.title && (
                <p className="error-message text-red-500">
                  {errors.title.message}
                </p>
              )}
            </div>
            <div className="flex flex-col align-middle justify-center gap-4 mt-6">
              <label htmlFor="content" className="form-label">
                Content
              </label>
              <textarea
                id="experience"
                rows={6}
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Write your content here..."
                {...register("content")}
              />
              {errors.content && (
                <p className="error-message text-red-500">
                  {errors.content.message}
                </p>
              )}
            </div>
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              className="flex flex-row items-center justify-center gap-x-2 w-full rounded-md border bg-yellow-500 px-3 py-2 text-white font-medium"
            >
              <Save /> save note
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateNoteForm;
