import CreateNoteForm from "../components/CreateNoteForm";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { noteSchema } from "../schema/notes"

const CreateNote = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Create a New Sticky Note
        </h1>
        <p className="text-gray-600">
          Jot down your thoughts, ideas, or reminders
        </p>
      </div>

      <CreateNoteForm />
    </div>
  );
};

export default CreateNote;
