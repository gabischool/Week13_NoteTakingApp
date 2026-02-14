// TODO: Import useForm, zodResolver, axios, useNavigate, useState, and noteSchema
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import  axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { noteSchema } from "../schema/notes";
import { Save } from "lucide-react";

const CreateNoteForm = () => {
  // TODO: Setup isSubmitting state with useState
  const [isSubmitting, setIssubmitting] = useState(false);
  // TODO: create navigate variable and set to useNavigate()
const navigate = useNavigate();

  // TODO: Set up the form with useForm from react-hook-form and zodResolver from @hookform/resolvers/zod
 const {
    register,
    handleSubmit,
    formState: { errors },
    
  } = useForm({ 
    defaultValues: { title: "", content: "" } ,
    resolver: zodResolver(noteSchema)
  });
  const sendToTheServer = async (data) => {
    // TODO: Send the data to the server
    // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
   try {
     setIssubmitting(true);
        await axios.post("http://localhost:3001/api/notes", data  );
        navigate("/notes");
            
             
  


        

    } catch (error) {
        console.log(error)
    }
    finally {
      setIssubmitting(false);
    }
    
  }
    

  

  return (
    
    <div className="bg-white shadow-xl p-10">
      <h1 className="font-bold text-lg mb-8">Create  a New Note</h1>
    
     <form className="space-y-6" onSubmit={handleSubmit(sendToTheServer)}>
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Title *
          </label>
          <input
            type="text"
            id="title"
            {...register("title")}
            className="w-full p-2 border border-gray-300 rounded-md"
            placeholder="Note Title" required
          />
            {errors.Title && (
            <p className="text-red-600 text-sm mt-1">{errors.Title.message}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="content"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Content *
          </label>
          <input 
            type="text"
            id="content"
            {...register("content")}
            className="w-full p-16 border border-gray-300 rounded-md text-center"
            placeholder="Write Your Note Here"
          />
             {errors.Content && (
            <p className="text-red-600 text-sm mt-1">{errors.Content.message}</p>
          )}
          
        </div>
<div className="flex justify-center ">
          <button className=" flex  justify-center btn btn-primary bg-yellow-500 p-4 text-white gap-1 rounded-lg text-center hover:bg-yellow-300  cursor-pointer w-screen">
           
          <Save/>
             Save Note
          </button>
        </div>
    </form>
    </div>
    
  
);
}

export default CreateNoteForm;
