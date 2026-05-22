import { useEffect, useState } from "react";

import axios from "axios";

function Home() {

  const [posts, setPosts] = useState([]);


  useEffect(() => {

    const fetchPosts = async () => {

      try {

        const res = await axios.get(
          "http://localhost:8001/api/posts"
        );

        setPosts(res.data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchPosts();

  }, []);


  return (

    <div>

      <section className="h-[85vh] flex items-center justify-center px-10 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">

        <div className="text-center max-w-5xl">

          <p className="text-pink-400 text-xl mb-5">

            Modern MERN Blogging Platform

          </p>

          <h1 className="text-7xl font-bold leading-tight mb-8">

            Share Your Ideas
            <br />
            With The World

          </h1>

          <p className="text-gray-300 text-2xl mb-10">

            Create blogs, interact with readers,
            and express your thoughts online.

          </p>

          <a
            href="/create"
            className="bg-pink-500 hover:bg-pink-600 px-10 py-5 rounded-2xl text-xl font-semibold transition"
          >

            Start Writing

          </a>

        </div>

      </section>


      <section className="px-10 py-20">

        <h1 className="text-5xl font-bold mb-16">

          Latest Blogs

        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {posts.map((post)=>(

            <div
              key={post._id}
              className="bg-slate-800 rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition duration-300"
            >

              <img
                src={post.image}
                alt=""
                className="h-72 w-full object-cover"
              />

              <div className="p-6">

                <h2 className="text-3xl font-bold mb-4">

                  {post.title}

                </h2>

                <p className="text-gray-300 mb-5">

                  {post.content.slice(0,100)}...

                </p>

                <div className="flex justify-between items-center">

                  <p className="text-pink-400">

                    By {post.author}

                  </p>

                  <a
                    href="/post"
                    className="bg-pink-500 px-5 py-2 rounded-xl hover:bg-pink-600 transition"
                  >

                    Read More

                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>

  );
}

export default Home;