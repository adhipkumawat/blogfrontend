import React from 'react'
import { useState } from "react";
import ReactQuill from "react-quill-new";
import axios from "axios";
import toast from "react-hot-toast";


import "react-quill-new/dist/quill.snow.css";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"


function Addblog () {
    const [publishNow, setPublishNow] = useState(false);
    const [image, setImage] = useState(null);
const [preview, setPreview] = useState(null);
      const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
   const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
  const handleSubmit = async () => {
  try {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("subtitle", subtitle);
    formData.append("description", description);
    formData.append("publishNow", publishNow);
    formData.append("image", image); // 🔥 THIS WAS MISSING
   formData.append("category", category);
    await axios.post(`${VITE_SOME_KEY}/api/posts`, formData, {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
});

    toast.success("Blog added successfully 🎉");

    // clear form
    setTitle("");
    setSubtitle("");
    setDescription("");
    setPublishNow(false);
    setImage(null);
    setPreview(null);

  } catch (err) {
    toast.error("Something went wrong ❌");
  }
};
const handleImageChange = (e) => {
  const file = e.target.files[0];
  setImage(file);

  if (file) {
    setPreview(URL.createObjectURL(file)); // for preview
  }
};
  return (
      <div className="p-6 max-w-4xl border-2 mt-10 ml-20 h-300 rounded-2xl">
      
      {/* Upload Box */}
      <h1 className="text-2xl mb-4">Upload Image</h1>
     <label className="border-2 border-dashed w-32 h-24 flex items-center justify-center rounded-lg cursor-pointer overflow-hidden">

  {preview ? (
    <img src={preview} alt="preview" className="w-full h-full object-cover" />
  ) : (
    <span className="text-gray-500">Upload</span>
  )}

  <input
    type="file"
    accept="image/*"
    onChange={handleImageChange}
    className="hidden"
  />
</label>

      {/* Blog Title */}
      <div className="mt-4">
        <label className="block mb-1  text-2xl">Blog title</label>
        <input
          type="text"
          placeholder="Type here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-md p-2"
        />
      </div>

      {/* Sub Title */}
      <div className="mt-4">
        <label className="block mb-1 text-2xl">Sub title</label>
        <input
          type="text"
          placeholder="Type here"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          className="w-full border rounded-md p-2"
        />
      </div>

      {/* Blog Description (Editor) */}
      <div className="mt-4">
        <label className="block mb-2 text-2xl">Blog Description</label>
        <ReactQuill
          value={description}
          onChange={setDescription}
          className="bg-white h-80 "
        />
      </div>
      <div className='mt-15'>
      <h1 className='text-2xl'>Blog category</h1>
  <NativeSelect
  className="w-40 mt-8"
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <NativeSelectOption value="">Select category</NativeSelectOption>
  <NativeSelectOption value='Technology'>Technology</NativeSelectOption>
  <NativeSelectOption value="Startup">Startup</NativeSelectOption>
  <NativeSelectOption value="Lifestyle">Lifestyle</NativeSelectOption>
  <NativeSelectOption value="Finance">Finance</NativeSelectOption>
</NativeSelect>
     </div>
      <div className="flex items-center gap-3 mt-10">
      
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={publishNow}
        onChange={() => setPublishNow(!publishNow)}
        className="w-5 h-5 accent-blue-600 cursor-pointer"
      />

      {/* Label */}
      <label className="text-2xl font-medium cursor-pointer">
        Publish Now
      </label>

      {/* Status Text */}
      <span className="text-sm text-gray-500">
        {publishNow ? "✔ Will Publish immediately" : "⏳ Save as draft"}
      </span>
    </div>
    <button  onClick={handleSubmit} className='h-15 border-2 text-2xl w-50 mt-10 bg-purple-300'>Add blog</button>


    </div>
    

  )
}

export default Addblog