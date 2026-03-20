import { useState, useEffect, useRef } from "react";
import { Play, X, Copy, Check } from "lucide-react";
import coverImg from "@/assets/cover.png";

type Video = { title: string; videoId: string };

const cursoCompleto: Video[] = [
  { title: "Sousplat Redondo Florescer", videoId: "nTrO_wQgKWQ" },
  { title: "Sousplat Lie", videoId: "vsOkz7Guz6g" },
  { title: "Sousplat Margarida", videoId: "vsOkz7Guz6g" },
  { title: "Sousplat Coração Tulipas", videoId: "kesUBQLpPQE" },
  { title: "Sousplat Borboleta", videoId: "CcD8Dd0_92Y" },
  { title: "Sousplat Flor Real", videoId: "iiJ0a5eXWzU" },
  { title: "Sousplat Tulipas", videoId: "Xr_S7WFNOxU" },
  { title: "Sousplat Rendinha", videoId: "gSMjqFw47_U" },
  { title: "Sousplat Primavera", videoId: "0i1tT5olJY8" },
  { title: "Sousplat Magia do Natal", videoId: "6NeLFv5huPQ" },
];

const aulasIniciais: Video[] = [
  { title: "Sousplat Redondo Florescer", videoId: "nTrO_wQgKWQ" },
  { title: "Sousplat Lie", videoId: "vsOkz7Guz6g" },
  { title: "Sousplat Margarida", videoId: "vsOkz7Guz6g" },
  { title: "Sousplat Coração Tulipas", videoId: "kesUBQLpPQE" },
  { title: "Sousplat Borboleta", videoId: "CcD8Dd0_92Y" },
  { title: "Sousplat Flor Real", videoId: "iiJ0a5eXWzU" },
  { title: "Crochê para Iniciantes", videoId: "lgAarivNLJU" },
  { title: "Laçada Inicial e Correntinha", videoId: "-64W_E0iMjo" },
  { title: "Ponto Baixo", videoId: "J5vof2o91yM" },
  { title: "Ponto Alto", videoId: "voNB2MvNxLU" },
  { title: "Meio Ponto Alto", videoId: "KETfpt3qopo" },
  { title: "Ponto Baixíssimo", videoId: "v12Q32402_c" },
];

const PixCard = () => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText("33999811231");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="rounded-2xl px-4 py-3 flex items-center justify-between gap-3"
         style={{ background: "linear-gradient(135deg, hsl(15,55%,48%), hsl(15,55%,36%))", boxShadow: "0 4px 16px hsl(15,55%,45%,0.3), inset 0 1px 0 hsl(15,40%,60%)" }}>
      <div className="min-w-0">
        <p className="text-[hsl(35,40%,96%)] text-xs font-medium opacity-80">Chave PIX</p>
        <p className="text-[hsl(35,40%,96%)] text-sm font-bold tracking-wide">33999811231</p>
        <p className="text-[hsl(35,40%,96%)] text-xs opacity-70">Elenilda Maria Braga</p>
      </div>
      <button onClick={handleCopy} className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 active:scale-95"
              style={{ background: "hsl(35,40%,96%,0.2)", backdropFilter: "blur(4px)" }}>
        {copied ? <Check className="w-5 h-5 text-[hsl(35,40%,96%)]" /> : <Copy className="w-5 h-5 text-[hsl(35,40%,96%)]" />}
      </button>
    </div>
  );
};

const VideoCard = ({ video, onClick, index }: { video: Video; onClick: () => void; index: number }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <button
      ref={ref}
      onClick={onClick}
      className={`group w-full text-left transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: `${Math.min(index * 80, 400)}ms` }}
    >
      <div className="relative rounded-2xl overflow-hidden shadow-[0_4px_20px_hsl(15,55%,45%,0.15),0_1px_3px_hsl(20,25%,15%,0.1)] border-2 border-[hsl(25,30%,80%)] hover:shadow-[0_8px_30px_hsl(15,55%,45%,0.25),0_2px_6px_hsl(20,25%,15%,0.15)] transition-all duration-300 active:scale-[0.97]"
           style={{ background: "linear-gradient(145deg, hsl(30,25%,94%), hsl(30,20%,88%))", boxShadow: "inset 0 1px 0 hsl(30,30%,96%), 0 4px 16px hsl(15,55%,45%,0.12), 0 2px 4px hsl(20,25%,15%,0.08)" }}>
        {/* Thumbnail */}
        <div className="relative aspect-video bg-[hsl(25,20%,82%)] overflow-hidden">
          <img
            src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Play overlay */}
          <div className="absolute inset-0 bg-[hsl(20,25%,15%,0.3)] group-hover:bg-[hsl(20,25%,15%,0.15)] transition-colors duration-300 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                 style={{ background: "linear-gradient(135deg, hsl(15,55%,50%), hsl(15,55%,38%))", boxShadow: "0 4px 15px hsl(15,55%,45%,0.5), inset 0 1px 0 hsl(15,40%,65%)" }}>
              <Play className="w-6 h-6 text-[hsl(35,40%,96%)] ml-1" fill="currentColor" />
            </div>
          </div>
        </div>
        {/* Title */}
        <div className="px-4 py-3">
          <h3 className="text-sm font-semibold text-foreground leading-tight" style={{ fontFamily: "'Lora', serif" }}>
            {video.title}
          </h3>
        </div>
      </div>
    </button>
  );
};

const Index = () => {
  const [category, setCategory] = useState<"completo" | "iniciais">("completo");
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
  }, []);

  const videos = category === "completo" ? cursoCompleto : aulasIniciais;

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto relative">
      {/* Cover / Hero */}
      <div className={`relative transition-all duration-700 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="relative overflow-hidden rounded-b-3xl shadow-[0_8px_30px_hsl(15,55%,45%,0.2)]">
          <img src={coverImg} alt="Ateliê Maria Elena – Cursos de Crochê e Sousplat" className="w-full object-cover" />
        </div>
      </div>

      {/* PIX */}
      <div className={`px-4 pt-4 transition-all duration-600 delay-150 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        <PixCard />
      </div>

      {/* Category Tabs */}
      <div className={`px-4 pt-6 pb-2 transition-all duration-600 delay-200 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        <div className="flex gap-3">
          {(["completo", "iniciais"] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 active:scale-[0.96] ${
                  active
                    ? "text-primary-foreground shadow-[0_4px_15px_hsl(15,55%,45%,0.35),inset_0_1px_0_hsl(15,40%,60%)]"
                    : "text-muted-foreground border-2 border-border hover:border-[hsl(15,55%,45%,0.3)]"
                }`}
                style={active ? {
                  background: "linear-gradient(135deg, hsl(15,55%,50%), hsl(15,55%,38%))",
                  fontFamily: "'Lora', serif",
                } : { fontFamily: "'Lora', serif" }}
              >
                {cat === "completo" ? "Curso Completo" : "Aulas Iniciais"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Video Grid */}
      <div className="px-4 py-4 grid grid-cols-2 gap-3 pb-8">
        {videos.map((v, i) => (
          <VideoCard key={`${category}-${i}`} video={v} index={i} onClick={() => setActiveVideo(v)} />
        ))}
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[hsl(20,25%,8%,0.85)] backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setActiveVideo(null)}>
          <div
            className="w-full max-w-lg rounded-2xl overflow-hidden animate-in zoom-in-95 duration-300"
            style={{ boxShadow: "0 0 0 3px hsl(15,55%,45%), 0 0 0 6px hsl(25,30%,80%), 0 20px 60px hsl(20,25%,8%,0.6)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Player header */}
            <div className="flex items-center justify-between px-4 py-3" style={{ background: "linear-gradient(135deg, hsl(15,55%,42%), hsl(15,55%,32%))" }}>
              <h3 className="text-primary-foreground text-sm font-semibold truncate pr-4" style={{ fontFamily: "'Lora', serif" }}>
                {activeVideo.title}
              </h3>
              <button onClick={() => setActiveVideo(null)} className="text-primary-foreground/80 hover:text-primary-foreground transition-colors active:scale-95">
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Embed — CSS hides YouTube logo watermark */}
            <div className="relative aspect-video bg-[hsl(20,25%,8%)] overflow-hidden">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?autoplay=1&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=0&fs=1&controls=1&cc_load_policy=0`}
                className="absolute inset-0 w-full h-full"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                title={activeVideo.title}
                style={{ border: "none" }}
              />
              {/* Cover bottom-right YouTube logo */}
              <div className="absolute bottom-[38px] right-2 w-[78px] h-[20px] rounded-sm pointer-events-none"
                   style={{ background: "hsl(20,25%,8%)" }} />
              {/* Cover top-right YouTube watermark */}
              <div className="absolute top-2 right-2 w-[40px] h-[28px] rounded-sm pointer-events-none"
                   style={{ background: "hsl(20,25%,8%)" }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
