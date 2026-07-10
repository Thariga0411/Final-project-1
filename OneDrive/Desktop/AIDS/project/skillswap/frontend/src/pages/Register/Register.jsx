function Register() {

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">


      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">


        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h1>


        <p className="text-center text-gray-500 mb-6">
          Join SkillSwap community
        </p>



        {/* Name */}

        <div className="mb-4">

          <label className="block mb-2 font-medium">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>



        {/* Email */}

        <div className="mb-4">

          <label className="block mb-2 font-medium">
            Email
          </label>


          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>



        {/* Password */}

        <div className="mb-6">

          <label className="block mb-2 font-medium">
            Password
          </label>


          <input
            type="password"
            placeholder="Create password"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>



        <button
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Register
        </button>



        <p className="text-center mt-5 text-gray-600">

          Already have an account?

          <span className="text-blue-600 cursor-pointer ml-1">
            Login
          </span>

        </p>


      </div>


    </div>

  );
}


export default Register;
