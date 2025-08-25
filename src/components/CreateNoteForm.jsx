import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { noteSchema } from "../schema/notes";
import { Save, CheckCircle2, ShieldX } from "lucide-react";


const CreateNoteForm = () => {
  const [success, setSuccess] = useState(false);
  const [unsuccess, setUnsuccess] = useState("");
  const navigate = useNavigate();

  // React Hook Form setup

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(noteSchema),
    defaultValues: { title: "", content: "" },
  });

  const sendToTheServer = async (data) => {
    console.log("Submitted:", data);

         // TODO: Send the data to the server
     // TODO: Use axios to create a new note in the server using the endpoint http://localhost:3001/api/notes
    try {
      const res = await axios.post("http://localhost:3001/api/notes", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log(res.data);
      reset();

      setSuccess(true);
      setUnsuccess("");

      setTimeout(() => {
        navigate("/notes");
      }, 2000);
    } catch (error) {
      setSuccess(false);
       reset();
      if (error.response) {
        setUnsuccess(error.response.data.message || "Submission failed.");
        console.log("Server responded:", error.response.data);
      } else {
        setUnsuccess("Network error, please try again.");
        console.log("Error:", error.message);
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 md:p-8 max-w-9xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Create New Note
      </h2>
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded-md p-4 mb-6 flex items-start">
          <CheckCircle2 className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium">Note created successfully!</p>
            <p className="text-sm">Redirecting to notes page...</p>
          </div>
        </div>
      )}
      
      {unsuccess && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-md p-4 mb-6 flex items-start">
          <ShieldX className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium">Submission failed</p>
            <p className="text-sm">{unsuccess}</p>
          </div>
        </div>
      )}
     <form className='space-y-6' onSubmit={handleSubmit(sendToTheServer)}>
       <div>  

            <label htmlFor="title" name="title" className='block text-sm font-medium text-gray-700 mb-1' > Title  </label>
            <input type="text"  {...register("title")} placeholder="Note title" id="title"  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2
              focus:border-yellow-500 outline-none transition-all duration-200g  mb-3"/>
             {errors.title && <p className='text-red-600 text-sm mt-1'> {errors.title.message} </p> }
      </div>

    <div>  
              <label htmlFor="content"  className='block text-sm font-medium text-gray-700 mb-1 '> Content </label >
              <textarea name="content" id=""  {...register("content")} placeholder="Enter your  content" className=" w-full p-2 border border-gray-300 rounded-md focus:ring-2
                focus:border-yellow-500  outline-none transition-all duration-200 h-60 mb-3" ></textarea>
                { errors.content &&  <p className="text-red-500 text-sm">{errors.content.message}</p> }
    </div>

  <div className="mt-8">
   <button type="submit"
    className="w-full flex items-center justify-center gap-2 bg-yellow-700 text-white p-2 border border-gray-300 rounded-md cursor-pointer">
    <Save className="w-5 h-5"/>  Submit  </button>
   </div>
     </form>
     
    </div>
  );
};

export default CreateNoteForm;
