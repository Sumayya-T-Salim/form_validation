export default function RegForm({
  handleSubmit,
  handleChange,
  checkEmail,
  usernameError,
  emailError,
  passwordError,
  successMsg,
}) {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-80"
      >
        <h2 className="text-xl font-bold mb-4 text-green-600">Registration Form</h2>


        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
          className={`w-full p-2 mb-1 border rounded ${usernameError ? "border-red-500" : "border-gray-300"
            }`}
        />
        <p className="text-red-500 text-sm mb-2">{usernameError}</p>


        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          onBlur={checkEmail}
          className={`w-full p-2 mb-1 border rounded ${emailError ? "border-red-500" : "border-gray-300"
            }`}
        />
        <p className="text-red-500 text-sm mb-2">{emailError}</p>


        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className={`w-full p-2 mb-1 border rounded ${passwordError ? "border-red-500" : "border-gray-300"
            }`}
        />
        <p className="text-red-500 text-sm mb-2">{passwordError}</p>


        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded"
        >
          Submit
        </button>


        {successMsg && (
          <p className="text-green-600 text-sm mt-2 text-center">
            {successMsg}
          </p>
        )}
      </form>
    </div>
  );
}