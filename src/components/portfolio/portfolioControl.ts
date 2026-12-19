export type ProjectCategoryId =
  | "robotics-projects"
  | "ai-ml-projects"
  | "web-projects"
  | "language-projects";

export type PortfolioAction = {
  scrollTo?: string;
  projectCategory?: ProjectCategoryId;
  openProjectsFullScreen?: boolean;
  openCertificationsFullScreen?: boolean;
  openSkillsFullScreen?: boolean;
  openTerminal?: boolean;
  openCV?: boolean;
};

export const PORTFOLIO_ACTION_EVENT = "portfolio-control-action";

function pulseSectionSpotlight(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  el.classList.remove("portfolio-spotlight");
  // Force reflow so repeating the animation on consecutive questions always works
  void el.offsetWidth;
  el.classList.add("portfolio-spotlight");
  window.setTimeout(() => {
    el.classList.remove("portfolio-spotlight");
  }, 1900);
}

export function executePortfolioAction(action?: PortfolioAction) {
  if (!action || typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent<PortfolioAction>(PORTFOLIO_ACTION_EVENT, {
      detail: action,
    })
  );

  if (action.scrollTo) {
    // Small delay allows accordion expansion to start before scrolling into view
    const delay = action.projectCategory ? 80 : 0;
    window.setTimeout(() => {
      const target = document.getElementById(action.scrollTo!);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        pulseSectionSpotlight(action.scrollTo!);
      }
    }, delay);
  }
}
