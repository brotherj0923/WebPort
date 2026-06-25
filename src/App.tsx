import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import entranceClosed from "./assets/images/web/entrance-closed.jpg";
import entranceOpen from "./assets/images/web/entrance-open.jpg";
import admissionTicket from "./assets/images/web/admission-ticket.jpg";
import exitHall from "./assets/images/web/exit-hall.jpg";
import projectPopick from "./assets/images/project-popick.png";
import projectWannabe from "./assets/images/web/project-wannabe.jpg";
import projectBanpick from "./assets/images/project-banpick.png";

type SectionId = "about" | "projects" | "behind" | "lab" | "exit";

type Project = {
  id: string;
  exhibit: string;
  title: string;
  subtitle: string;
  role: string;
  stack: string;
  contribution: string;
  image: string;
};

const journeyStops: Array<{ id: SectionId; number: string; label: string }> = [
  { id: "about", number: "02", label: "About HJ" },
  { id: "projects", number: "03", label: "Project Hall" },
  { id: "behind", number: "04", label: "Behind" },
  { id: "lab", number: "05", label: "Lab Notes" },
  { id: "exit", number: "06", label: "Exit" },
];

const resumePanels = [
  {
    title: "Identity",
    kicker: "First Room",
    // TODO copy: 본인을 한 문장으로 소개하는 실제 카피가 들어갑니다.
    body: "사용자의 시선과 반응을 따라 화면 경험을 설계하는 프론트엔드 개발자입니다.",
  },
  {
    title: "Strengths",
    kicker: "Core Labels",
    // TODO copy: 실제 강점 키워드와 짧은 설명으로 교체합니다.
    body: "문제 정의, 상호작용 설계, 데이터 기반 개선, 협업 커뮤니케이션.",
  },
  {
    title: "Stack",
    kicker: "Tools",
    // TODO copy: 실제 기술 스택과 숙련도를 정리합니다.
    body: "React, TypeScript, Tailwind CSS, Firebase, GA4, Git, Figma, Motion.",
  },
  {
    title: "Experience",
    kicker: "Growth",
    // TODO copy: 프로젝트 경험과 성장 방향을 구체 문장으로 교체합니다.
    body: "작은 실험을 실제 사용자가 만지는 화면으로 옮기며 경험을 축적하고 있습니다.",
  },
];

const projects: Project[] = [
  {
    id: "popick",
    exhibit: "Exhibit 01",
    title: "POPICK Slot Machine",
    subtitle: "데이트 장소 선택을 돕는 슬롯머신형 인터랙션",
    role: "Frontend / Interaction / Analytics",
    stack: "React, Tailwind CSS, Firebase, GA4",
    // TODO copy: 실제 담당 기여와 수치, 문제 해결 내용을 넣습니다.
    contribution: "선택 피로를 줄이기 위해 가벼운 결과 흐름과 명확한 행동 버튼을 설계했습니다.",
    image: projectPopick,
  },
  {
    id: "wannabe",
    exhibit: "Exhibit 02",
    title: "Wannabe Exercise Part",
    subtitle: "운동 기록 중심의 건강관리 서비스",
    role: "Frontend / Backend",
    stack: "React, Node.js, MySQL, Sequelize",
    // TODO copy: 운동 파트에서 맡은 기능과 구현 포인트를 넣습니다.
    contribution: "운동 기록과 상태 확인을 빠르게 반복할 수 있는 모바일 중심 화면을 구성했습니다.",
    image: projectWannabe,
  },
  {
    id: "banpick",
    exhibit: "Exhibit 03",
    title: "BanPick Site",
    subtitle: "팀 조합과 경기 흐름을 다루는 인터랙티브 도구",
    role: "Planning / Frontend",
    stack: "React, Dashboard UI, Interaction Flow",
    // TODO copy: BanPick의 문제 정의와 기획 의도를 넣습니다.
    contribution: "복잡한 조합 정보를 한 화면에서 비교하고 조정할 수 있도록 전시형 대시보드로 정리했습니다.",
    image: projectBanpick,
  },
];

const behindEntries = [
  {
    title: "왜 이 흐름을 선택했는가",
    // TODO copy: 프로젝트별 UX 판단을 기사 제목처럼 짧게 교체합니다.
    summary: "사용자가 다음 행동을 고민하지 않도록 화면의 시선 흐름을 먼저 설계했습니다.",
  },
  {
    title: "버린 선택지",
    // TODO copy: 실제로 제외한 UI나 기능 대안을 넣습니다.
    summary: "화려하지만 목적을 흐리는 장식은 줄이고 상호작용의 이유가 보이는 요소만 남겼습니다.",
  },
  {
    title: "상호작용의 온도",
    // TODO copy: 클릭, 드래그, 전환 등 인터랙션 의도를 설명합니다.
    summary: "클릭은 단순 이동이 아니라 전시물을 열어보는 행위처럼 느껴지도록 다듬었습니다.",
  },
  {
    title: "사용자 흐름 개선",
    // TODO copy: 사용자 행동이나 피드백 기반 개선 내용을 넣습니다.
    summary: "정보를 한 번에 쏟지 않고 발견과 확장의 리듬으로 나누었습니다.",
  },
];

const labNotes = [
  {
    tag: "Trouble",
    title: "상태 전환이 어색했던 순간",
    // TODO copy: 실제 오류 해결 기록 또는 구현 메모를 넣습니다.
    body: "컴포넌트 전환 타이밍을 조정하며 자연스러운 입장감을 찾은 기록.",
  },
  {
    tag: "Study",
    title: "작은 모션이 UX에 미치는 영향",
    // TODO copy: 학습 메모나 참고 자료 요약을 넣습니다.
    body: "hover, focus, transition이 사용자의 다음 행동을 어떻게 유도하는지 정리.",
  },
  {
    tag: "Idea",
    title: "전시물처럼 보이는 프로젝트 카드",
    // TODO copy: 앞으로 만들고 싶은 실험 아이디어를 넣습니다.
    body: "유리 케이스와 받침대를 이용해 프로젝트를 작품처럼 보여주는 실험.",
  },
  {
    tag: "Next",
    title: "모바일 입장 연출",
    // TODO copy: 모바일 대응 아이디어를 넣습니다.
    body: "hover 없이도 터치 한 번으로 티켓 등장과 입장을 연결하는 흐름.",
  },
];

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<SectionId>("about");

  useEffect(() => {
    if (!enabled) return;

    const updateActiveSection = () => {
      const viewportAnchor = window.innerHeight * 0.45;
      let closest: { id: SectionId; distance: number } | null = null;

      for (const stop of journeyStops) {
        const section = document.getElementById(stop.id);
        if (!section) continue;

        const rect = section.getBoundingClientRect();
        if (rect.top <= viewportAnchor && rect.bottom >= viewportAnchor) {
          setActive(stop.id);
          return;
        }

        const distance = Math.abs(rect.top - viewportAnchor);
        if (!closest || distance < closest.distance) {
          closest = { id: stop.id, distance };
        }
      }

      if (closest) setActive(closest.id);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [enabled]);

  return active;
}

export function App() {
  const [entered, setEntered] = useState(false);
  const [isEntering, setIsEntering] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);
  const [demoProject, setDemoProject] = useState<Project | null>(null);
  const activeSection = useActiveSection(entered);

  const orderedProjects = useMemo(() => {
    const previous = (activeProject - 1 + projects.length) % projects.length;
    const next = (activeProject + 1) % projects.length;
    return [
      { project: projects[previous], position: "side" },
      { project: projects[activeProject], position: "center" },
      { project: projects[next], position: "side" },
    ];
  }, [activeProject]);

  const enterGallery = () => {
    if (isEntering || entered) return;

    setIsEntering(true);
    window.setTimeout(() => {
      setEntered(true);
      window.setTimeout(() => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    }, 1150);
  };

  const changeProject = (direction: number) => {
    setDetailOpen(false);
    setActiveProject((current) => (current + direction + projects.length) % projects.length);
  };

  const selectJourneyStop = (id: SectionId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className={entered ? "site is-entered" : "site"}>
      {!entered && <EntranceGate isEntering={isEntering} onEnter={enterGallery} />}
      {entered && <JourneyMap active={activeSection} onSelect={selectJourneyStop} />}

      <AnimatePresence>
        {entered && (
          <motion.div
            className="gallery-shell"
            initial={{ opacity: 0, y: 64 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <AboutSection />
            <ProjectHall
              orderedProjects={orderedProjects}
              activeProject={projects[activeProject]}
              detailOpen={detailOpen}
              onOpenDetail={() => setDetailOpen(true)}
              onCloseDetail={() => setDetailOpen(false)}
              onPrev={() => changeProject(-1)}
              onNext={() => changeProject(1)}
              onDemo={() => setDemoProject(projects[activeProject])}
            />
            <BehindSection />
            <LabSection />
            <ExitSection />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {demoProject && <DemoModal project={demoProject} onClose={() => setDemoProject(null)} />}
      </AnimatePresence>
    </main>
  );
}

function EntranceGate({ isEntering, onEnter }: { isEntering: boolean; onEnter: () => void }) {
  return (
    <section
      className={isEntering ? "entrance is-entering" : "entrance"}
      aria-label="Entrance"
      onClick={onEnter}
    >
      <img className="entrance-image entrance-image--closed" src={entranceClosed} alt="" />
      <img className="entrance-image entrance-image--open" src={entranceOpen} alt="" />
      <div className="entrance-vignette" />

      <div className="entrance-copy">
        <p className="eyebrow">PRIVATE EXHIBITION</p>
        <h1>HJ&apos;s Work Space</h1>
        {/* TODO copy: 첫 화면 하단에 들어갈 짧은 브랜드 소개 문구를 교체합니다. */}
        <p className="entrance-tagline">웹을 통해 HJ의 작업과 고민을 전시하는 개인 갤러리입니다.</p>
        <p className="entrance-hint">문 위에 머물면 입장권이 나타납니다.</p>
      </div>

      <motion.button
        className="ticket-button"
        type="button"
        data-testid="admission-ticket"
        onClick={(event) => {
          event.stopPropagation();
          onEnter();
        }}
        aria-label="Admission ticket. Enter HJ's Work Space"
        initial={false}
        animate={isEntering ? "tear" : "idle"}
        variants={{
          idle: { scale: 1, rotate: -2, y: 0 },
          tear: { opacity: 0, scale: 1.12, rotate: 5, y: -32 },
        }}
        transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
      >
        <img src={admissionTicket} alt="HJ's Work Space admission pass" />
        <span className="ticket-instruction">Click to enter</span>
      </motion.button>
    </section>
  );
}

function JourneyMap({
  active,
  onSelect,
}: {
  active: SectionId;
  onSelect: (id: SectionId) => void;
}) {
  const activeIndex = journeyStops.findIndex((stop) => stop.id === active);

  return (
    <aside className="journey-map" aria-label="Gallery journey map">
      <p className="journey-label">Visitor Route</p>
      <ol>
        {journeyStops.map((stop, index) => (
          <li
            key={stop.id}
            className={[
              active === stop.id ? "is-active" : "",
              index < activeIndex ? "is-visited" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <a
              href={`#${stop.id}`}
              data-testid={`journey-${stop.id}`}
              onClick={(event) => {
                event.preventDefault();
                onSelect(stop.id);
              }}
            >
              <span className="journey-dot" />
              <span className="journey-number">{stop.number}</span>
              <span className="journey-title">{stop.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section about-section section-bg-bright">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-kicker">02 About HJ</p>
          <h2>첫 번째 전시실, HJ를 소개합니다.</h2>
          {/* TODO copy: About HJ 첫 문단으로 실제 자기소개를 넣습니다. */}
          <p>
            관람자는 이 공간에서 HJ가 어떤 시선으로 문제를 바라보고, 어떤 방식으로 화면 경험을 만드는지 먼저 만나게
            됩니다.
          </p>
        </div>

        <div className="resume-gallery" aria-label="Interactive resume panels">
          {resumePanels.map((panel) => (
            <article className="resume-panel" key={panel.title}>
              <p>{panel.kicker}</p>
              <h3>{panel.title}</h3>
              <span />
              <p>{panel.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectHall({
  orderedProjects,
  activeProject,
  detailOpen,
  onOpenDetail,
  onCloseDetail,
  onPrev,
  onNext,
  onDemo,
}: {
  orderedProjects: Array<{ project: Project; position: string }>;
  activeProject: Project;
  detailOpen: boolean;
  onOpenDetail: () => void;
  onCloseDetail: () => void;
  onPrev: () => void;
  onNext: () => void;
  onDemo: () => void;
}) {
  return (
    <section id="projects" className="section project-section section-bg-exhibit">
      <div className={detailOpen ? "project-stage is-detail-open" : "project-stage"}>
        <div className="section-heading project-heading">
          <p className="section-kicker">03 Project Hall</p>
          <h2>프로젝트를 작품처럼 둘러보는 공간</h2>
          {/* TODO copy: Project Hall 설명 문구를 실제 방향에 맞게 교체합니다. */}
          <p>
            각 프로젝트는 유리관 안에 전시된 작품처럼 배치되고, 선택하면 해설 패널과 체험 버튼이 열립니다.
          </p>
        </div>

        <div className="exhibit-controls" aria-label="Project carousel controls">
          <button type="button" onClick={onPrev} aria-label="Previous exhibit">
            Prev
          </button>
          <button type="button" onClick={onNext} aria-label="Next exhibit">
            Next
          </button>
        </div>

        <div className="exhibit-row">
          {orderedProjects.map(({ project, position }) => (
            <button
              type="button"
              className={`glass-exhibit glass-exhibit--${position}`}
              key={`${project.id}-${position}`}
              data-testid={position === "center" ? "center-exhibit" : undefined}
              onClick={position === "center" ? onOpenDetail : undefined}
              aria-label={`${project.title} exhibit`}
            >
              <span className="glass-dome" />
              <span className="exhibit-art">
                <img src={project.image} alt={`${project.title} thumbnail`} />
              </span>
              <span className="plinth">
                <small>{project.exhibit}</small>
                <strong>{project.title}</strong>
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {detailOpen && (
            <motion.aside
              className="project-detail"
              initial={{ opacity: 0, x: 72 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 48 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <button className="detail-close" type="button" onClick={onCloseDetail}>
                Close
              </button>
              <p className="section-kicker">{activeProject.exhibit}</p>
              <h3>{activeProject.title}</h3>
              <p>{activeProject.subtitle}</p>
              <dl>
                <div>
                  <dt>Role</dt>
                  <dd>{activeProject.role}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>{activeProject.stack}</dd>
                </div>
                <div>
                  <dt>Contribution</dt>
                  <dd>{activeProject.contribution}</dd>
                </div>
              </dl>
              {/* TODO copy: 체험하기 버튼 문구와 연결 URL/데모 방식을 실제 프로젝트에 맞게 바꿉니다. */}
              <button className="primary-action" type="button" data-testid="demo-action" onClick={onDemo}>
                체험하기
              </button>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function BehindSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="behind" className="section behind-section section-bg-arch">
      <div className="section-inner split-layout">
        <div className="section-heading">
          <p className="section-kicker">04 Behind the Exhibit</p>
          <h2>작품 뒤편의 선택과 고민</h2>
          {/* TODO copy: Behind the Exhibit 소개 문구를 실제 톤으로 교체합니다. */}
          <p>
            겉으로는 한 줄 기사처럼 짧게 보이고, 클릭하면 프로젝트 판단과 뒷이야기를 조금 더 깊게 열어주는 해설실입니다.
          </p>
        </div>

        <div className="headline-wall">
          {behindEntries.map((entry, index) => (
            <button
              type="button"
              className={openIndex === index ? "headline-card is-open" : "headline-card"}
              key={entry.title}
              onClick={() => setOpenIndex(index)}
            >
              <span>0{index + 1}</span>
              <strong>{entry.title}</strong>
              <p>{entry.summary}</p>
              {openIndex === index && (
                <em>
                  {/* TODO copy: 클릭 시 열리는 긴 해설 본문을 실제 내용으로 교체합니다. */}
                  이곳에는 선택의 배경, 버린 대안, 구현하면서 배운 점이 더 자세히 들어갑니다.
                </em>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function LabSection() {
  return (
    <section id="lab" className="section lab-section section-bg-bright">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-kicker">05 Lab Notes</p>
          <h2>작업 중 남긴 짧은 기록들</h2>
          {/* TODO copy: Lab Notes의 목적과 카테고리 소개를 교체합니다. */}
          <p>해설보다 더 가볍고 실험에 가까운 개발 메모, 실패, 트러블슈팅을 기록합니다.</p>
        </div>

        <div className="notes-grid">
          {labNotes.map((note) => (
            <article className="note-card" key={note.title}>
              <span>{note.tag}</span>
              <h3>{note.title}</h3>
              <p>{note.body}</p>
              <button type="button">Read note</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExitSection() {
  return (
    <section id="exit" className="section exit-section">
      <img className="exit-image" src={exitHall} alt="" />
      <div className="exit-overlay" />
      <div className="exit-content">
        <div>
          <p className="section-kicker">06 Exit</p>
          <h2>전시는 계속 업데이트됩니다.</h2>
          {/* TODO copy: 방문자에게 남길 마지막 메시지를 실제 문구로 교체합니다. */}
          <p>둘러봐주셔서 감사합니다. 다음 전시에서는 더 나은 화면으로 다시 만나겠습니다.</p>
        </div>

        <aside className="contact-panel" aria-label="Contact Me">
          <p>Contact Me</p>
          {/* TODO copy: 실제 이메일, GitHub, Notion, 이력서 링크로 교체합니다. */}
          <a href="mailto:hello@example.com">hello@example.com</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://notion.so/" target="_blank" rel="noreferrer">
            Notion
          </a>
          <button type="button">Resume</button>
        </aside>
      </div>
    </section>
  );
}

function DemoModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} demo`}
    >
      <motion.div
        className="demo-modal"
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
      >
        <button type="button" onClick={onClose}>
          Close
        </button>
        <img src={project.image} alt={`${project.title} preview`} />
        <div>
          <p className="section-kicker">Interactive Preview</p>
          <h3>{project.title}</h3>
          {/* TODO copy: 실제 체험 기능을 연결하기 전까지 보여줄 준비 중/데모 안내 문구입니다. */}
          <p>
            1차 프로토타입에서는 이곳에 체험 기능 자리만 둡니다. 이후 실제 데모, iframe, 이미지 워크스루, 외부 링크 중
            하나로 연결합니다.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
