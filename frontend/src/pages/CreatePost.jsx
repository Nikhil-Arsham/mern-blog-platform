import { useState } from "react";

import axios from "axios";

import toast from "react-hot-toast";

function CreatePost() {

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const [image, setImage] = useState("");


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(

        "http://localhost:8001/api/posts",

        {
          title,
          content,
          image,
          author:"Nikhil",
        }

      );

      toast.success("Post Created");

      setTitle("");
      setContent("");
      setImage("");

    } catch (error) {

      toast.error("Something went wrong");

    }

  };


  return (

    <div className="p-10">

      <form

        onSubmit={handleSubmit}

        className="bg-slate-800 p-10 rounded-3xl max-w-4xl mx-auto"

      >

        <h1 className="text-5xl font-bold mb-8">

          Create Blog Post

        </h1>

        <input
          type="text"
          placeholder="Post Title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          className="w-full p-4 mb-5 rounded-xl bg-slate-700"
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e)=>setImage(e.target.value)}
          className="w-full p-4 mb-5 rounded-xl bg-slate-700"
        />

        <textarea
          placeholder="Write your blog..."
          rows="10"
          value={content}
          onChange={(e)=>setContent(e.target.value)}
          className="w-full p-4 mb-5 rounded-xl bg-slate-700"
        />

        <button
          type="submit"
          className="bg-pink-500 px-8 py-4 rounded-xl"
        >

          Publish Blog

        </button>

      </form>

    </div>

  );
}

export default CreatePost;