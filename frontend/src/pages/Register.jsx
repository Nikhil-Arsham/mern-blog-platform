function Register() {

  return (

    <div className="flex justify-center items-center h-[80vh]">

      <div className="bg-slate-800 p-10 rounded-2xl w-[400px]">

        <h1 className="text-4xl font-bold mb-8">

          Register

        </h1>

        <input
          type="text"
          placeholder="Enter Name"
          className="w-full p-4 mb-5 rounded-xl bg-slate-700"
        />

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-4 mb-5 rounded-xl bg-slate-700"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-4 mb-5 rounded-xl bg-slate-700"
        />

        <button
          className="w-full bg-green-500 py-4 rounded-xl"
        >

          Register

        </button>

      </div>

    </div>

  );
}

export default Register;