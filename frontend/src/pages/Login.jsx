export default function Login() {
  return (
    <div className="flex justify-center items-center mt-16">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-semibold text-primary mb-6 text-center">Login</h2>
        <form className="space-y-4">
          <input type="email" placeholder="Email" className="w-full border border-gray-300 rounded-lg p-3" required />
          <input type="password" placeholder="Password" className="w-full border border-gray-300 rounded-lg p-3" required />
          <button className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-accent transition">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
