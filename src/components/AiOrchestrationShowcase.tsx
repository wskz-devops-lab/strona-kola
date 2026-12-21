import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Cloud,
  Cpu,
  Plug,
  FileCode2,
  ArrowUpRight,
  BookOpen,
  Layers,
} from 'lucide-react';
import { MKDOCS_BASE_URL } from '../data/projectsData';

type TabKey = 'cloud' | 'mcp-science' | 'local-roo' | 'rules';

interface TabDef {
  id: TabKey;
  code: string;
  label: string;
  icon: typeof Cloud;
  accent: string;
}

const TABS: TabDef[] = [
  { id: 'cloud', code: '01', label: 'Chmura & Skille', icon: Cloud, accent: 'text-cyanic' },
  { id: 'mcp-science', code: '02', label: 'MCP & Nauka', icon: Plug, accent: 'text-violet' },
  { id: 'local-roo', code: '03', label: 'Lokalny Zoo Code', icon: Cpu, accent: 'text-neon' },
  { id: 'rules', code: '04', label: 'Pliki Sterujące', icon: FileCode2, accent: 'text-amber' },
];

const CLOUD_SKILLS = [
  {
    name: 'Antigravity: Orchestrator + Neon / Carbon / Hydrogen',
    desc: 'Tryb dwumodelowy (planer Neon/Carbon + szybki wykonawca Hydrogen), poziomy myślenia oraz komendy /plan, /boost, /teamwork i /goal.',
  },
  {
    name: 'Claude Code: /, /reload-skills i /skill-doctor',
    desc: 'Skille w ~/.claude/skills/ i ~/.agents/skills/ wywoływane przez /nazwa-skilla, szybkie przeładowanie i diagnostyka bez restartu.',
  },
  {
    name: 'design-taste-frontend (tasteskill 2.5.1)',
    desc: 'Pilnuje autorskiego projektu strony bez szablonowego wyglądu generatorów AI i weryfikuje efekt w prawdziwej przeglądarce.',
  },
  {
    name: 'no-ai-slop, humanizer & unlazy / GSD',
    desc: 'Usuwają typowe naleciałości tekstów z LLM oraz wymuszają dowiezienie pełnego rozwiązania od planu po testy.',
  },
  {
    name: 'agent-browser, playwright-cli & mcp-builder',
    desc: 'Sterowanie prawdziwą przeglądarką (testy E2E, zrzuty ekranu, konsola) oraz budowanie własnych serwerów MCP w Pythonie/TS.',
  },
  {
    name: 'Pakiet SEO / GEO, image-to-code & auditkit',
    desc: 'Blisko 30 skilli SEO/GEO (seo-audit, seo-geo pod wyszukiwarki AI, seo-schema, seo-technical) oraz szybki audyt repozytorium.',
  },
];

const MCP_CONNECTORS = [
  {
    name: 'davinci.ai MCP',
    tag: 'FOTO / WIDEO / AUDIO',
    desc: 'Zdalny serwer mcp.davinci.ai łączący 50-80 modeli (Flux, Kling, Veo, audio) bezpośrednio z czatem Claude / Codex.',
  },
  {
    name: 'DaVinci Resolve Studio MCP',
    tag: 'MONTAŻ WIDEO',
    desc: 'Lokalne API montażowe (Studio 18+): układanie osi czasu, Media Pool, cięcie ciszy i znaczniki prosto z agenta.',
  },
  {
    name: 'Voice Studio & ElevenLabs MCP',
    tag: 'TTS / PROJEKT KOŁA',
    desc: 'Lokalny serwer Voice Studio (świetny projekt studencki) oraz chmurowe ElevenLabs do lektora i efektów audio.',
  },
  {
    name: 'ComfyUI & Context7 MCP',
    tag: 'GPU / DOCS',
    desc: 'Lokalne grafy generowania na własnym GPU (comfy-mcp + Pinokio) oraz aktualna dokumentacja bibliotek przez Context7.',
  },
];

const SCIENCE_SKILLS = [
  'literature-search-arxiv & openalex — wyszukiwanie prac naukowych, DOI i cytowań',
  'citation-checker — wykrywanie halucynacji bibliograficznych i weryfikacja twierdzeń na PDF',
  'dataset-curator — ekstrakcja ustrukturyzowanych pomiarów z artykułów do JSON/CSV/XLSX',
  'paper-finder & paper-processing — pobieranie pełnych tekstów, tabel i figur z prac badawczych',
];

const ROO_MODES = [
  {
    mode: 'Orchestrator',
    role: 'Dzieli złożony cel na etapy, koordynuje równoległe podzadania (parent/child) i izoluje okna kontekstu.',
  },
  {
    mode: 'Architect / Code / Debug',
    role: 'Wyspecjalizowane tryby z własnymi profilami modeli (np. mocny model do planu, lokalna Ollama do kodu).',
  },
  {
    mode: 'Semble Codebase',
    role: 'Semantyczne indeksowanie i wyszukiwanie w repozytorium (z lokalnym Qdrantem) bez ręcznego wklejania plików.',
  },
  {
    mode: 'Destructive Command Guard',
    role: 'Bezpiecznik DCG chroniący terminal podczas dłuższych sesji autonomicznych przed ryzykownymi komendami.',
  },
];

const RULES_FILES = [
  { file: 'AGENTS.md', tool: 'Otwarty standard', role: 'Uniwersalna instrukcja repozytorium: komendy testów, architektura i twarde zasady bezpieczeństwa.' },
  { file: 'CLAUDE.md', tool: 'Claude Code', role: 'Pamięć projektu i zasady pracy czytane automatycznie na starcie sesji Claude.' },
  { file: 'GEMINI.md / .agents/rules/', tool: 'Antigravity / Gemini', role: 'Reguły projektu oraz globalne preferencje stylu i bezpieczeństwa.' },
  { file: 'Zoo Code Rules & Modes', tool: 'Zoo Code (VS Code)', role: 'Reguły workspace (w tym AGENTS.md), granice dostępu multi-root oraz własne tryby robocze.' },
  { file: '.agents/skills/*/SKILL.md', tool: 'Skille (YAML + MD)', role: 'Reużywalne procedury ładowane na żądanie (progressive disclosure), gdy zadanie pasuje do opisu.' },
];

export default function AiOrchestrationShowcase() {
  const [tab, setTab] = useState<TabKey>('cloud');
  const guideUrl = `${MKDOCS_BASE_URL}/przewodnik/ai-skille-orkiestracja-i-mcp/`;

  return (
    <section id="ai-warsztat" className="px-4 sm:px-6 py-20 border-t border-edge">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="section-coord">DODATEK // WARSZTAT INŻYNIERA AI</span>
              <p className="section-title">// skille, orkiestracja, mcp i pliki sterujące</p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Od czatu do wieloagentowego warsztatu AI
            </h2>
            <p className="mt-4 text-ink-soft max-w-3xl leading-relaxed">
              Osobny przewodnik praktyczny pokazujący, jak pracować z agentami w{' '}
              <span className="text-ink font-semibold">wariancie chmurowym</span> (Claude Code,
              Antigravity, skille jakościowe, naukowe i MCP) oraz{' '}
              <span className="text-ink font-semibold">lokalnym</span> (VS Code +{' '}
              <span className="font-mono text-neon">Zoo Code Orchestrator</span> + Ollama/vLLM) z
              wykorzystaniem plików sterujących <span className="font-mono">AGENTS.md</span>.
            </p>
          </div>

          <a
            href={guideUrl}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-cyanic/40 bg-cyanic/10 text-cyanic font-mono text-xs font-semibold hover:bg-cyanic/15 transition-colors"
          >
            <BookOpen size={15} />
            Pełny poradnik w Bazie Wiedzy
            <ArrowUpRight size={14} />
          </a>
        </motion.div>

        {/* Przełącznik zakładek */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`text-left glass-panel p-4 transition-all duration-200 cursor-pointer ${
                  active ? 'border-cyanic shadow-sm bg-surface/80' : 'hover:border-ink-muted/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className={`font-mono text-xs font-bold ${active ? t.accent : 'text-ink-muted'}`}>
                    MODUŁ {t.code}
                  </span>
                  <Icon size={16} className={active ? t.accent : 'text-ink-muted'} />
                </div>
                <p className={`text-sm font-bold ${active ? 'text-ink' : 'text-ink-soft'}`}>
                  {t.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Treść wybranej zakładki */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="blueprint-card p-6 sm:p-8"
          >
            {tab === 'cloud' && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={16} className="text-cyanic" />
                  <h3 className="text-lg font-bold text-ink">
                    Wariant chmurowy: Claude Code &amp; Antigravity — kluczowe skille
                  </h3>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {CLOUD_SKILLS.map((s) => (
                    <div
                      key={s.name}
                      className="rounded-xl border border-edge bg-surface/50 p-4 flex flex-col gap-2"
                    >
                      <p className="font-mono text-xs font-bold text-cyanic">{s.name}</p>
                      <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'mcp-science' && (
              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7">
                  <h3 className="text-lg font-bold text-ink mb-4 flex items-center gap-2">
                    <Plug size={16} className="text-violet" /> Konektory MCP (Audio, Wideo, Grafika)
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {MCP_CONNECTORS.map((c) => (
                      <div key={c.name} className="rounded-xl border border-edge bg-surface/50 p-4">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-mono text-xs font-bold text-ink">{c.name}</span>
                          <span className="mono-badge text-[10px]">{c.tag}</span>
                        </div>
                        <p className="text-xs text-ink-soft leading-relaxed">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-5 rounded-xl border border-violet/30 bg-violet/5 p-5">
                  <h3 className="text-base font-bold text-ink mb-3 flex items-center gap-2">
                    <Layers size={16} className="text-violet" /> Skille naukowe (Antigravity Science)
                  </h3>
                  <p className="text-xs text-ink-soft mb-3 leading-relaxed">
                    Gotowe narzędzia badawcze do prac dyplomowych, przeglądów literatury i weryfikacji cytowań:
                  </p>
                  <ul className="space-y-2">
                    {SCIENCE_SKILLS.map((item) => (
                      <li key={item} className="text-xs text-ink-soft leading-relaxed flex gap-2">
                        <span className="font-mono text-violet font-bold">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {tab === 'local-roo' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h3 className="text-lg font-bold text-ink flex items-center gap-2">
                    <Cpu size={16} className="text-neon" /> Wariant lokalny: VS Code + Zoo Code (tryb Orchestrator)
                  </h3>
                  <span className="mono-badge text-neon border-neon/30">
                    ZOOCODEORGANIZATION.ZOO-CODE · OLLAMA / vLLM / LM STUDIO
                  </span>
                </div>
                <p className="text-sm text-ink-soft mb-5 max-w-4xl leading-relaxed">
                  Aktywnie rozwijany <span className="font-mono text-neon font-semibold">Zoo Code</span>{' '}
                  (kontynuacja społecznościowa starszego Roo Code) łączy tryb{' '}
                  <span className="font-mono text-neon font-semibold">Orchestrator</span> z równoległą
                  koordynacją podzadań, semantycznym wyszukiwaniem kodu (Semble + Qdrant) i ochroną
                  terminala (Destructive Command Guard).
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {ROO_MODES.map((m) => (
                    <div key={m.mode} className="rounded-xl border border-neon/25 bg-neon/5 p-4">
                      <p className="font-mono text-xs font-bold text-neon mb-1.5">{m.mode}</p>
                      <p className="text-xs text-ink-soft leading-relaxed">{m.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'rules' && (
              <div>
                <h3 className="text-lg font-bold text-ink mb-4 flex items-center gap-2">
                  <FileCode2 size={16} className="text-amber" /> Pliki sterujące agentami (wersjonowane w Git)
                </h3>
                <div className="space-y-2.5">
                  {RULES_FILES.map((r) => (
                    <div
                      key={r.file}
                      className="rounded-xl border border-edge bg-surface/50 px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
                    >
                      <span className="font-mono text-xs font-bold text-amber sm:w-52 shrink-0">
                        {r.file}
                      </span>
                      <span className="mono-badge text-[10px] w-fit shrink-0">{r.tool}</span>
                      <span className="text-xs sm:text-sm text-ink-soft">{r.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
