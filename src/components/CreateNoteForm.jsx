// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { noteSchema } from "../schema/notes";
import { Save } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const CreateNoteForm = () => {
  // TODO: Setup isSubmitting state with useState
  const [isSubmitting, setIsSubmitting] = useState(false);
  // TODO: create navigate variable and set to useNavigate()
  const navigate = useNavigate();
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
    reset,
  } = useForm({
    mode: "onChange",
    defaultValues: {},
    resolver: zodResolver(noteSchema),
  });

  // TODO: Send the data to the server
  const sendToTheServer = async (data) => {
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError("");
    try {
      // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
      await axios.post("http://localhost:3001/api/notes", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      setSubmitSuccess(true);
      reset();
      navigate("/notes");
      setTimeout(() => {
        setSubmitSuccess(true);
      }, 5000);
    } catch (errors) {
      setSubmitError("Error submission failed");
      console.error("Submission error", errors);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* TODO: Setup the form with TailwindCSS, create a form with the following fields: title, content, and submit button */}
      <div className="bg-white rounded-xl shadow-md p-6 md:p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {" "}
          Create a New Note{" "}
        </h2>
        <form onSubmit={handleSubmit(sendToTheServer)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-x-6 gap-y-4">
            <label htmlFor="title" className="form-label">
              Title *{" "}
            </label>
            <input
              type="text"
              id="title"
              placeholder="Note Title"
              className="shadow-sm input-field"
              {...register("title")}
            ></input>
            {errors.title && (
              <p className="text-red-600 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
            <label htmlFor="content" className="form-label">
              Content *{" "}
            </label>
            <textarea
              name="content"
              placeholder="Write your note here"
              rows={4}
              cols={40}
              className="input-field"
              {...register("content")}
            />{" "}
            <br />
            {errors.content && (
              <p className="text-red-600 text-sm mt-1">
                {errors.content.message}
              </p>
            )}
            <button
              type="submit"
              className="flex justify-center items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg py-2 px-4 disabled:bg-yellow-300"
              disabled={!isDirty || !isValid || isSubmitting}
            >
              <Save className=" w-4 h-4" />
              {isSubmitting ? "Saving..." : "Save Note"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateNoteForm;
