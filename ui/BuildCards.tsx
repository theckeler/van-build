import { BUILD_CARDS, BUILD_HEADING, REPO_LABEL, type Part } from "@/data/build";
import { ExternalIcon } from "./ExternalIcon";
import { GitHubIcon } from "./GitHubIcon";

const LINK =
  "underline decoration-accent/55 decoration-[1.5px] underline-offset-[3px] hover:text-accent hover:decoration-accent";

function renderPart(part: Part, index: number) {
  if (typeof part === "string") return part;
  return (
    <a key={index} href={part.href} target="_blank" rel="noopener" className={LINK}>
      {part.text}
      <ExternalIcon />
    </a>
  );
}

/** children sits below the cards, inside the same section. */
export function BuildCards({ children }: { children?: React.ReactNode }) {
  return (
    <section data-vb="build-cards" id="build" className="vb-build-cards px-(--pad) py-[clamp(40px,6vw,80px)]">
      <h2 className="mb-6">{BUILD_HEADING}</h2>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {BUILD_CARDS.map((card) => (
          <article key={card.title} className="relative rounded-base border border-line bg-card px-5.5 py-5">
            <h3 className={`mb-3 text-[23px] text-accent ${card.repoUrl ? "pr-14" : ""}`}>{card.title}</h3>
            <ul className="list-none pl-4">
              {card.items.map((parts, i) => (
                <li key={i} className="py-[3px] text-ink">
                  {parts.map(renderPart)}
                </li>
              ))}
            </ul>
            {card.repoUrl && (
              <a
                href={card.repoUrl}
                target="_blank"
                rel="noopener"
                aria-label={REPO_LABEL}
                title="View the code on GitHub"
                className="absolute top-4 right-4 grid size-tap place-items-center rounded-full border-[1.5px] border-accent text-muted hover:bg-soft hover:text-accent focus-visible:bg-soft focus-visible:text-accent"
              >
                <GitHubIcon />
              </a>
            )}
          </article>
        ))}
      </div>
      {children}
    </section>
  );
}
