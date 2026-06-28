import { useEffect, useState } from "react";
import axios from "axios";
import { Play, ExternalLink } from "lucide-react";
import SplitReveal from "@/components/SplitReveal";
import { API } from "@/lib/auth";

const TABS = [
  { value: "all", label: "All" },
  { value: "yt-videos", label: "YouTube Videos" },
  { value: "reels", label: "Reels" },
  { value: "thumbnails", label: "Thumbnails" },
  { value: "websites", label: "Websites" },
];

export default function Work() {
  const [items, setItems] = useState([]);
  const [tab, setTab] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    axios.get(`${API}/portfolio`).then(({ data }) => setItems(data)).catch(() => {});
  }, []);

  const visible = tab === "all" ? items : items.filter((i) => i.category === tab);

  const open = (it) => {
    if (it.category === "thumbnails") return setLightbox(it);
    if (it.link) window.open(it.link, "_blank", "noopener");
    else setLightbox(it);
  };

  return (
    <div className="bg-[--bg] text-white">
      <section className="pt-40 pb-12 bg-radial-purple relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
          <p className="overline mb-6">Selected work</p>
          <SplitReveal as="h1" className="font-display text-[12vw] md:text-[8vw] leading-[0.95] tracking-tighter">
            The <span className="text-gradient italic">portfolio</span>.
          </SplitReveal>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.value}
              onClick={() => setTab(t.value)}
              data-testid={`work-tab-${t.value}`}
              className={`px-5 py-2 rounded-full text-sm border transition-colors ${
                tab === t.value ? "bg-white text-black border-white" : "border-white/15 text-white/70 hover:border-white/40"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((it) => (
            <article
              key={it.id}
              onClick={() => open(it)}
              data-testid={`work-item-${it.id}`}
              className="surface rounded-3xl overflow-hidden group cursor-pointer"
              data-cursor="hover"
              data-cursor-label={it.category === "thumbnails" ? "View" : "Play"}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={it.image_url} alt={it.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                {it.category !== "thumbnails" && (
                  <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="h-16 w-16 rounded-full glass grid place-items-center">
                      <Play size={22} />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-5">
                <p className="overline text-[--secondary] mb-1">{TABS.find((t) => t.value === it.category)?.label}</p>
                <h3 className="font-display text-xl">{it.title}</h3>
                {it.description && <p className="text-white/55 text-sm mt-2 line-clamp-2">{it.description}</p>}
              </div>
            </article>
          ))}
          {visible.length === 0 && (
            <p className="text-white/55 col-span-full">No items in this category yet.</p>
          )}
        </div>
      </section>

      {lightbox && (
        <div onClick={() => setLightbox(null)} className="fixed inset-0 z-[9995] bg-black/90 backdrop-blur-md grid place-items-center px-6">
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setLightbox(null)} className="absolute -top-12 right-0 h-10 w-10 rounded-full border border-white/20 grid place-items-center text-white">×</button>
            <img src={lightbox.image_url} alt={lightbox.title} className="w-full rounded-2xl" />
            <div className="mt-4">
              <p className="font-display text-2xl text-white">{lightbox.title}</p>
              {lightbox.link && (
                <a href={lightbox.link} target="_blank" rel="noreferrer" className="text-[--secondary] inline-flex items-center gap-1 mt-2 hover:underline">
                  Open original <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
