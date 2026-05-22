import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="flex justify-between items-center px-10 py-5 bg-slate-900 border-b border-slate-700 sticky top-0 z-50">

      <h1 className="text-4xl font-bold text-pink-500">

        Blogify

      </h1>

      <div className="flex gap-10 text-lg items-center">

        <Link to="/" className="hover:text-pink-400 transition">

          Home

        </Link>

        <Link to="/create" className="hover:text-pink-400 transition">

          Create

        </Link>

        <Link to="/login" className="hover:text-pink-400 transition">

          Login

        </Link>

        <Link
          to="/register"
          className="bg-pink-500 px-6 py-3 rounded-xl hover:bg-pink-600 transition"
        >

          Register

        </Link>

      </div>

    </nav>

  );
}

export default Navbar;