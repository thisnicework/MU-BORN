import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import mediaManifest from "@/data/media-manifest.json";
import { DINOZ_WORK, SEMOKKEUT_WORK, ADVISOR_MESSAGES } from "@/data/content";
import { LOGOS } from "@/data/logos";
import { SectionFolio } from "@/components/CuteArt";

type TabKey = "dinoz" | "semokkeut" | "advisors" | "credits";

interface TeamMember {
  order: number;
  role: string;
  name: string;
  image: string;
}

const ADVISORS: TeamMember[] = mediaManifest.dinozCreative.filter(
  (m) => m.role === "지도교수"
);
const DINOZ_STAFF: TeamMember[] = mediaManifest.dinozCreative.filter(
  (m) => m.role !== "지도교수"
);
const SEMOKKEUT_STAFF: TeamMember[] = mediaManifest.semokkeutCreative.filter(
  (m) => m.role !== "지도교수"
);

const DEPT_FILTERS = [
  { key: "ALL", label: "전체" },
  { key: "기획", label: "기획" },
  { key: "창작", label: "작가·작곡·연출" },
  { key: "음악안무", label: "음악·안무" },
  { key: "무대기술", label: "무대·조명·음향·영상" },
  { key: "비주얼", label: "의상·분장·사진·디자인·SW" },
  { key: "홍보영상", label: "홍보영상" },
  { key: "세션", label: "세션" },
];

function matchDept(role: string, filterKey: string): boolean {
  if (filterKey === "ALL") return true;
  if (filterKey === "기획") return role.includes("기획");
  if (filterKey === "창작")
    return role.includes("작") || role.includes("연출") || role.includes("드라마터그");
  if (filterKey === "음악안무")
    return role.includes("음악") || role.includes("편곡") || role.includes("안무");
  if (filterKey === "무대기술")
    return (
      role.includes("무대") ||
      role.includes("조명") ||
      role.includes("음향") ||
      role.includes("영상오퍼") ||
      role.includes("레이저")
    );
  if (filterKey === "비주얼")
    return (
      role.includes("의상") ||
      role.includes("분장") ||
      role.includes("사진") ||
      role.includes("디자인") ||
      role.includes("소프트웨어")
    );
  if (filterKey === "홍보영상") return role.includes("홍보영상");
  if (filterKey === "세션") return role.includes("세션");
  return true;
}

export default function CreativeTeamPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get("tab") as TabKey) || "dinoz";
  const [tab, setTab] = useState<TabKey>(
    ["dinoz", "semokkeut", "advisors", "credits"].includes(initialTab) ? initialTab : "dinoz"
  );
  const [dept, setDept] = useState("ALL");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<TeamMember | null>(null);

  const switchTab = (next: TabKey) => {
    setTab(next);
    setDept("ALL");
    setQuery("");
    setSearchParams({ tab: next }, { replace: true });
  };

  const list: TeamMember[] =
    tab === "dinoz" ? DINOZ_STAFF : tab === "semokkeut" ? SEMOKKEUT_STAFF : ADVISORS;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter((m) => {
      if (!matchDept(m.role, dept)) return false;
      if (!q) return true;
      return m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q);
    });
  }, [list, dept, query]);

  return (
    <div className="pt-16 md:pt-[68px] min-h-screen bg-[#FAF9F4] text-[#1D3C63]">
      {/* Program Book Cover */}
      <section className="bg-[#1D3C63] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
          <SectionFolio index="00" title="CREDITS & STAFF" meta="MU:BORN 2026" dark />

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-2xl sm:text-3xl font-light text-white/85">
              <span>(</span>
              <img
                src={LOGOS.mubornBlackWhiteOutline}
                alt="MU:BORN"
                className="h-8 sm:h-10 w-auto object-contain"
              />
              <span>)</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em]">
              CREATIVE TEAM
            </h1>
          </div>
        </div>
      </section>

      {/* Editorial Underline Tab Bar */}
      <div className="sticky top-16 md:top-[68px] z-30 bg-white/95 backdrop-blur-md border-b border-[#1D3C63]/16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-5 sm:gap-6 overflow-x-auto">
            {[
              { key: "dinoz" as TabKey, label: `다이노즈 (${DINOZ_STAFF.length})` },
              {
                key: "semokkeut" as TabKey,
                label: `세상 모든 이야기의 끝 (${SEMOKKEUT_STAFF.length})`,
              },
              { key: "advisors" as TabKey, label: `지도교수 (${ADVISORS.length})` },
              { key: "credits" as TabKey, label: "전체 CREDIT" },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => switchTab(item.key)}
                className={`relative py-4 text-xs sm:text-sm whitespace-nowrap transition-colors ${tab === item.key
                  ? "text-[#1D3C63] font-bold"
                  : "text-[#1D3C63]/55 hover:text-[#1D3C63] font-medium"
                  }`}
              >
                {item.label}
                {tab === item.key && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1D3C63]" />
                )}
              </button>
            ))}
          </div>

          {(tab === "dinoz" || tab === "semokkeut") && (
            <div className="relative w-full sm:w-60 py-2">
              <Search className="w-3.5 h-3.5 text-[#1D3C63]/45 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="이름 또는 파트 검색"
                className="w-full pl-8 pr-3 py-1.5 border-b border-[#1D3C63]/25 bg-transparent text-xs sm:text-sm text-[#1D3C63] focus:outline-none focus:border-[#1D3C63]"
              />
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {tab === "advisors" ? (
          <div className="space-y-12">
            <div className="pb-6 border-b border-[#1D3C63]/16 space-y-2">
              <span className="print-eyebrow text-[#1D3C63]/50">
                ADVISING PROFESSORS · 2026 MU:BORN
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D3C63] print-display">
                지도교수
              </h2>
            </div>

            <div className="space-y-8">
              {ADVISOR_MESSAGES.map((advisor, idx) => (
                <article
                  key={`advisor-${advisor.id}`}
                  className="bg-white border border-[#1D3C63]/16 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start"
                >
                  <div className="md:col-span-4 lg:col-span-3 space-y-3">
                    <button
                      type="button"
                      onClick={() =>
                        setSelected({
                          order: idx + 1,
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
                        <h3 className="text-xl sm:text-2xl font-bold text-[#1D3C63] print-display">
                          「{advisor.title}」
                        </h3>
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
          </div>
        ) : tab !== "credits" ? (
          <div className="space-y-12">
            {/* Title + Dept Filter Bar */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#1D3C63]/16">
              <div className="space-y-2">
                <span className="print-eyebrow text-[#1D3C63]/50">CREATIVE TEAM · PROFILES</span>
                <img
                  src={tab === "dinoz" ? LOGOS.dinozKrBlack : LOGOS.semokkeutBlack}
                  alt={tab}
                  className={tab === "dinoz" ? "h-9 w-auto" : "h-13 w-auto"}
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {DEPT_FILTERS.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setDept(f.key)}
                    className={`px-3 py-1.5 text-xs border transition-colors ${dept === f.key
                      ? "bg-[#1D3C63] border-[#1D3C63] text-[#FCF686] font-bold"
                      : "bg-white border-[#1D3C63]/16 text-[#1D3C63]/70 hover:border-[#1D3C63]"
                      }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20 text-[#1D3C63]/50 text-sm">
                검색 조건에 해당하는 창작진이 없습니다.
              </div>
            ) : (
              /* Sharp Program-Book Plate Grid matching image8.png */
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-7 gap-y-11">
                {filtered.map((member) => (
                  <button
                    key={`${tab}-${member.order}-${member.name}`}
                    type="button"
                    onClick={() => setSelected(member)}
                    className="group text-left focus:outline-none"
                  >
                    <div className="aspect-[4/4.6] w-full overflow-hidden bg-neutral-200 border border-[#1D3C63]/12">
                      <img
                        src={member.image}
                        alt={`${member.role} ${member.name}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-[#1D3C63]/16 flex items-baseline justify-between gap-2">
                      <span className="text-xs text-[#1D3C63]/60 font-medium truncate">
                        {member.role}
                      </span>
                      <span className="text-[15px] font-bold text-[#1D3C63] shrink-0">
                        {member.name}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-16">
            {/* Highlighted Advising Professors Band */}
            <div className="bg-[#FCF686] border border-[#1D3C63]/20 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="print-eyebrow text-[#1D3C63]/60">
                  ADVISING PROFESSORS · 2026 MU:BORN
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#1D3C63]">지도교수</h3>
              </div>
              <div className="text-base sm:text-lg font-bold text-[#1D3C63] tracking-wide">
                이유리 · 우진하 · 신은경
              </div>
            </div>

            <div className="bg-[#4A4A4A] text-white border border-[#1D3C63]/16">
              <img
                src={DINOZ_WORK.creditImage}
                alt="창작뮤지컬 <다이노즈> 공식 크레딧"
                className="w-full h-auto"
              />
              <div className="p-7 sm:p-11 bg-[#1D3C63]">
                <h3 className="print-eyebrow text-[#FCF686] mb-6">DINOZ — FULL CREDITS</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-2.5 text-[13.5px] leading-[1.65]">
                  {DINOZ_WORK.credits
                    .filter((c) => c.role !== "지도교수")
                    .map((c) => (
                      <div key={c.role} className="grid grid-cols-12 gap-3 py-1.5 border-b border-white/10">
                        <span className="col-span-5 text-right font-semibold text-white/95 pr-1">
                          {c.role}
                        </span>
                        <span className="col-span-7 text-white/75">{c.names}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            <div className="bg-[#4A4A4A] text-white border border-[#1D3C63]/16">
              <img
                src={SEMOKKEUT_WORK.creditImage}
                alt="창작뮤지컬 <세상 모든 이야기의 끝> 공식 크레딧"
                className="w-full h-auto"
              />
              <div className="p-7 sm:p-11 bg-[#1D3C63]">
                <h3 className="print-eyebrow text-[#FCF686] mb-6">
                  THE END OF EVERY STORY — FULL CREDITS
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-2.5 text-[13.5px] leading-[1.65]">
                  {SEMOKKEUT_WORK.credits
                    .filter((c) => c.role !== "지도교수")
                    .map((c) => (
                      <div key={c.role} className="grid grid-cols-12 gap-3 py-1.5 border-b border-white/10">
                        <span className="col-span-5 text-right font-semibold text-white/95 pr-1">
                          {c.role}
                        </span>
                        <span className="col-span-7 text-white/75">{c.names}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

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
            <div className="aspect-[4/4.8] bg-neutral-200">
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
