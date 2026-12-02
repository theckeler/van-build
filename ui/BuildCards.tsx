import { BUILD_CARDS, BUILD_HEADING, REPO_LABEL, type Part } from "@/data/build";

const LINK =
  "underline decoration-accent/55 decoration-[1.5px] underline-offset-[3px] hover:text-accent hover:decoration-accent";

function renderPart(part: Part, index: number) {
  if (typeof part === "string") return part;
  return (
    <a key={index} href={part.href} target="_blank" rel="noopener" className={LINK}>
      {part.text}
    </a>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}

export function BuildCards() {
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
    </section>
  );
}
