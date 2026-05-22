import { useState } from "react";

function PostDetails() {

  const [comment, setComment] = useState("");

  const comments = [
    "Amazing Blog!",
    "Very Helpful Content",
  ];

  return (

    <div className="p-10 max-w-5xl mx-auto">

      <img
        src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200"
        alt=""
        className="w-full h-[500px] object-cover rounded-3xl mb-10"
      />

      <h1 className="text-6xl font-bold mb-8">

        Future Of Artificial Intelligence

      </h1>

      <p className="text-gray-300 text-xl leading-10 mb-16">

        Artificial Intelligence is rapidly transforming industries
        around the globe. From healthcare to education and software
        development, AI is shaping the future of technology.

      </p>


      <div className="bg-slate-800 p-8 rounded-3xl">

        <h2 className="text-4xl font-bold mb-8">

          Comments

        </h2>

        <div className="space-y-5 mb-10">

          {comments.map((item,index)=>(

            <div
              key={index}
              className="bg-slate-700 p-5 rounded-2xl"
            >

              {item}

            </div>

          ))}

        </div>


        <textarea
          rows="5"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e)=>setComment(e.target.value)}
          className="w-full p-5 rounded-2xl bg-slate-700 mb-5"
        />

        <button
          className="bg-pink-500 px-8 py-4 rounded-xl"
        >

          Add Comment

        </button>

      </div>

    </div>

  );
}

export default PostDetails;