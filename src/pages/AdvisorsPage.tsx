import { useState } from "react";
import { X } from "lucide-react";
import { ADVISOR_MESSAGES } from "@/data/content";
import { SectionFolio } from "@/components/CuteArt";

interface LightboxPhoto {
  role: string;
  name: string;
  image: string;
}

export default function AdvisorsPage() {
  const [selected, setSelected] = useState<LightboxPhoto | null>(null);

  return (
    <div className="pt-16 md:pt-[68px] min-h-screen bg-[#FAF9F4] text-[#1D3C63]">
      {/* Masthead Band */}
      <section className="bg-[#FCF686] py-14 sm:py-20 border-b border-[#1D3C63]/16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionFolio
            index="00"
            title="ADVISING PROFESSORS"
            meta="SEOUL INSTITUTE OF THE ARTS · 2026 MU:BORN"
          />
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2.5">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1D3C63] print-display">
                지도교수 인사말
              </h1>
              <p className="text-sm text-[#1D3C63]/75">
                2026 MU:BORN 창작뮤지컬 개발 과정을 함께 이끈 지도교수님들의 메시지를 전합니다.
              </p>
            </div>
            <div className="text-xs font-bold text-[#1D3C63]/70 tracking-wide">
              이유리 · 우진하 · 신은경
            </div>
          </div>
        </div>
      </section>

      {/* Professor Messages List */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {ADVISOR_MESSAGES.map((advisor, idx) => (
            <article
              key={advisor.id}
              className="bg-white border border-[#1D3C63]/16 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start"
            >
              <div className="md:col-span-4 lg:col-span-3 space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    setSelected({
                      role: advisor.role,
                      name: advisor.name,
                      image: advisor.image,
                    })
                  }
                  className="group block w-full text-left focus:outline-none"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-neutral-100 border border-[#1D3C63]/12">
                    <img
                      src={advisor.image}
                      alt={`${advisor.role} ${advisor.name}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>
                <div className="pt-2.5 border-t border-[#1D3C63]/16 flex items-baseline justify-between gap-2">
                  <span className="print-num text-[11px] font-semibold text-[#1D3C63]/55">
                    0{idx + 1} · {advisor.role}
                  </span>
                  <span className="text-base font-bold text-[#1D3C63] shrink-0">
                    {advisor.name}
                  </span>
                </div>
              </div>

              <div className="md:col-span-8 lg:col-span-9 space-y-5 md:border-l md:border-[#1D3C63]/12 md:pl-10">
                <div className="space-y-1.5">
                  <span className="print-eyebrow text-[#1D3C63]/45">
                    MESSAGE FROM ADVISOR
                  </span>
                  {advisor.title && (
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1D3C63] print-display">
                      「{advisor.title}」
                    </h2>
                  )}
                </div>
                <div className="print-measure print-body text-[#1D3C63]/85 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.88]">
                  {advisor.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-[100] bg-black/82 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-sm w-full bg-white border border-[#1D3C63]/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 z-10 p-2 bg-black/60 text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[4/5] bg-neutral-200">
              <img
                src={selected.image}
                alt={selected.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-5 flex items-baseline justify-between border-t print-rule">
              <span className="text-xs font-semibold text-[#1D3C63]/60">{selected.role}</span>
              <span className="text-xl font-bold text-[#1D3C63]">{selected.name}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
