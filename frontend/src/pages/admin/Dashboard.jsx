import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Trash2, Pencil, Plus, LogOut, ExternalLink } from "lucide-react";
import { adminApi, tokenStore, formatApiError } from "@/lib/auth";

const CATEGORIES = [
  { value: "yt-videos", label: "YouTube Videos" },
  { value: "reels", label: "Reels" },
  { value: "thumbnails", label: "Thumbnails" },
  { value: "websites", label: "Websites" },
];

const EMPTY = { title: "", category: "yt-videos", image_url: "", link: "", description: "", featured: false, order: 0 };

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!tokenStore.get()) return <Navigate to="/admin/login" replace />;

  const load = async () => {
    try {
      const { data } = await adminApi.get("/portfolio");
      setItems(data);
    } catch (err) {
      toast.error("Failed to load portfolio.");
    }
  };

  useEffect(() => {
    adminApi.get("/admin/me").catch(() => {});
    load();
  }, []);

  const logout = () => {
    tokenStore.clear();
    navigate("/admin/login");
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, order: Number(form.order) || 0 };
      if (editingId) {
        await adminApi.put(`/portfolio/${editingId}`, payload);
        toast.success("Updated.");
      } else {
        await adminApi.post("/portfolio", payload);
        toast.success("Added.");
      }
      setForm(EMPTY);
      setEditingId(null);
      load();
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || "Save failed.");
    } finally {
      setLoading(false);
    }
  };

  const edit = (it) => {
    setEditingId(it.id);
    setForm({
      title: it.title, category: it.category, image_url: it.image_url,
      link: it.link || "", description: it.description || "",
      featured: !!it.featured, order: it.order || 0,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      await adminApi.delete(`/portfolio/${id}`);
      toast.success("Deleted.");
      load();
    } catch {
      toast.error("Delete failed.");
    }
  };

  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);

  return (
    <div className="min-h-screen bg-[--bg] text-white pt-28 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="overline mb-2">FRAMEVORA · Admin</p>
            <h1 className="font-display text-4xl md:text-5xl tracking-tighter">Portfolio.</h1>
          </div>
          <button onClick={logout} data-testid="admin-logout" className="btn-ghost text-sm">
            <LogOut size={16} /> Logout
          </button>
        </div>

        <form onSubmit={submit} data-testid="portfolio-form" className="surface rounded-3xl p-7 md:p-8 grid gap-4 mb-10">
          <h2 className="font-display text-2xl">{editingId ? "Edit item" : "Add new item"}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Inp label="Title" value={form.title} onChange={(v) => setForm({ ...form, title: v })} testid="pf-title" required />
            <Sel label="Category" value={form.category} onChange={(v) => setForm({ ...form, category: v })} options={CATEGORIES} testid="pf-category" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Inp label="Image URL (cover)" value={form.image_url} onChange={(v) => setForm({ ...form, image_url: v })} testid="pf-image" required placeholder="https://..." />
            <Inp label="Link (YouTube / Reel / Website URL)" value={form.link} onChange={(v) => setForm({ ...form, link: v })} testid="pf-link" placeholder="https://..." />
          </div>
          <Inp label="Description (optional)" value={form.description} onChange={(v) => setForm({ ...form, description: v })} testid="pf-desc" />
          <div className="grid md:grid-cols-[140px_140px_1fr] gap-4 items-end">
            <Inp label="Order" type="number" value={form.order} onChange={(v) => setForm({ ...form, order: v })} testid="pf-order" />
            <label className="flex items-center gap-2 text-white/70 text-sm pb-3">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} data-testid="pf-featured" />
              Featured
            </label>
            <div className="flex gap-2 justify-end">
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="btn-ghost">Cancel</button>
              )}
              <button type="submit" disabled={loading} data-testid="pf-submit" className="btn-primary">
                <Plus size={16} /> {loading ? "Saving…" : editingId ? "Update item" : "Add item"}
              </button>
            </div>
          </div>
        </form>

        <div className="flex flex-wrap gap-2 mb-6">
          {[{ value: "all", label: "All" }, ...CATEGORIES].map((c) => (
            <button
              key={c.value}
              onClick={() => setFilter(c.value)}
              className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                filter === c.value ? "bg-white text-black border-white" : "border-white/15 text-white/70 hover:border-white/40"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((it) => (
            <article key={it.id} className="surface rounded-2xl overflow-hidden">
              <div className="aspect-[16/10] bg-black/40">
                <img src={it.image_url} alt={it.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start gap-2">
                  <p className="font-display text-lg">{it.title}</p>
                  {it.featured && <span className="overline text-[--secondary]">Featured</span>}
                </div>
                <p className="text-white/45 text-xs uppercase tracking-widest mt-1">
                  {CATEGORIES.find((c) => c.value === it.category)?.label}
                </p>
                {it.link && (
                  <a href={it.link} target="_blank" rel="noreferrer" className="text-[--secondary] text-sm mt-2 inline-flex items-center gap-1 hover:underline">
                    Open <ExternalLink size={12} />
                  </a>
                )}
                <div className="flex gap-2 mt-4">
                  <button onClick={() => edit(it)} className="btn-ghost text-xs !py-2 !px-3"><Pencil size={12} /> Edit</button>
                  <button onClick={() => remove(it.id)} className="btn-ghost text-xs !py-2 !px-3 text-red-300 border-red-400/30 hover:bg-red-500/10"><Trash2 size={12} /> Delete</button>
                </div>
              </div>
            </article>
          ))}
          {visible.length === 0 && <p className="text-white/55">No items yet — add your first above.</p>}
        </div>
      </div>
    </div>
  );
}

function Inp({ label, value, onChange, testid, type = "text", required, placeholder }) {
  return (
    <label className="block">
      <span className="text-xs text-white/45 block mb-2">{label}</span>
      <input
        type={type} value={value} onChange={(e) => onChange(e.target.value)}
        required={required} placeholder={placeholder} data-testid={testid}
        className="w-full bg-transparent border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[--primary]"
      />
    </label>
  );
}
function Sel({ label, value, onChange, options, testid }) {
  return (
    <label className="block">
      <span className="text-xs text-white/45 block mb-2">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} data-testid={testid}
        className="w-full bg-[#171717] border border-white/15 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-[--primary]">
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}
