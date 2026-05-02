import { useState, useEffect } from "react";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [msg, setMsg] = useState("");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    checkDark();

    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("Login successful");
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <form
        onSubmit={handleSubmit}
        className={`
          w-96 p-6 rounded-xl shadow-lg space-y-4
          ${isDark ? "bg-gray-700 text-white" : "bg-white text-black"}
        `}
      >
        <h2 className="text-2xl font-bold text-center">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          required
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          className={`
            w-full p-2 border rounded
            ${isDark
              ? "bg-gray-600 text-white border-gray-500"
              : "bg-white text-black border-gray-300"}
          `}
        />

        <input
          type="password"
          placeholder="Password"
          required
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          className={`
            w-full p-2 border rounded
            ${isDark
              ? "bg-gray-600 text-white border-gray-500"
              : "bg-white text-black border-gray-300"}
          `}
        />

        <button
          type="submit"
          className="w-full py-2 rounded bg-blue-600 text-white hover:bg-blue-500"
        >
          Login
        </button>

        {msg && (
          <p className="text-center text-green-500 font-semibold">
            {msg}
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;