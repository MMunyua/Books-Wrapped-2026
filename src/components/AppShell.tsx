import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CircleUser,
  Home,
  RotateCcw,
} from "lucide-react";

type Props = {
  current: number;
  total: number;
  onNext: () => void;
  onPrevious: () => void;
  onRestart: () => void;
  onHome: () => void;
  children: React.ReactNode;
};

export default function AppShell({
  current,
  total,
  onNext,
  onPrevious,
  onRestart,
  onHome,
  children,
}: Props) {
  return (
    <main className="app-shell">
      <header className="topbar">
        <button
          className="brand"
          onClick={onHome}
          aria-label="Go to introduction"
        >
          <span className="brand-mark">
            <BookOpen size={17} />
          </span>
          <span>
            BOOKS <b>WRAPPED</b>
          </span>
        </button>
        <div className="topbar-right">
          <span className="edition">YOUR COLLECTION · 2026</span>
          <button
            className="icon-button help-button"
            title="About this experience"
            onClick={() =>
              window.alert(
                "Books Wrapped is a personal retrospective of your current book collection. It does not infer reading dates from record creation dates.",
              )
            }
          >
            <CircleUser size={18} />
          </button>
        </div>
      </header>

      <div
        className="progress-track"
        aria-label={`Slide ${current + 1} of ${total}`}
      >
        {Array.from({ length: total }).map((_, index) => (
          <span
            key={index}
            className={`progress-segment ${index <= current ? "active" : ""}`}
          />
        ))}
      </div>

      <div className="stage">{children}</div>

      <footer className="controls">
        <button className="control-button secondary" onClick={onRestart}>
          <RotateCcw size={15} /> Restart
        </button>
        <div className="control-center">
          <button
            className="round-button"
            onClick={onPrevious}
            disabled={current === 0}
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="slide-count">
            {String(current + 1).padStart(2, "0")} <i>/</i>{" "}
            {String(total).padStart(2, "0")}
          </span>
          <button
            className="round-button next"
            onClick={onNext}
            disabled={current === total - 1}
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <button
          className="control-button secondary home-button"
          onClick={onHome}
        >
          <Home size={15} /> Intro
        </button>
      </footer>
    </main>
  );
}
