import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { API, tokenStore, formatApiError } from "@/lib/auth";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // already logged in? redirect
  if (tokenStore.get()) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/admin/login`, { email, password });
      tokenStore.set(data.token);
      toast.success("Welcome back.");
      navigate("/admin", { replace: true });
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-[--bg] text-white px-6 pt-24">
      <form
        onSubmit={submit}
        data-testid="admin-login-form"
        className="surface rounded-3xl p-8 md:p-10 w-full max-w-md"
      >
        <p className="overline mb-3">FRAMEVORA · Admin</p>
        <h1 className="font-display text-4xl mb-8 tracking-tighter">Sign in.</h1>
        <label className="block mb-4">
          <span className="text-xs text-white/45 block mb-2">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            data-testid="admin-email"
            className="w-full bg-transparent border border-white/15 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-[--primary]"
          />
        </label>
        <label className="block mb-6">
          <span className="text-xs text-white/45 block mb-2">Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            data-testid="admin-password"
            className="w-full bg-transparent border border-white/15 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-[--primary]"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          data-testid="admin-login-submit"
          className="btn-primary w-full justify-center"
        >
          {loading ? "Signing in…" : "Sign in →"}
        </button>
      </form>
    </div>
  );
}
