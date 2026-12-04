import type { ReactNode } from "react";

export type CaseInfo = {
  index: string;
  year: string;
  stack: string;
  title: string;
  sector: string;
  body: string;
  steps: [string, string, string];
};

// Shared layout for a featured case: text and actions on the left, the drawn plate on the right.
export default function CaseLayout({ info, actions, plate }: { info: CaseInfo; actions: ReactNode; plate: ReactNode }) {
  return (
    <article className="case">
      <div className="case-text">
        <div className="meta mono">
          <span>
            {info.index} / {info.year}
          </span>
          <span>{info.stack}</span>
        </div>
        <h3>{info.title}</h3>
        <p className="sector mono">{info.sector}</p>
        <p className="body">{info.body}</p>
        <div className="acts">{actions}</div>
        <ol className="steps">
          {info.steps.map((s, i) => (
            <li key={s}>
              <small>0{i + 1}</small>
              {s}
            </li>
          ))}
        </ol>
      </div>
      <figure className="plate">{plate}</figure>
    </article>
  );
}

export function ActionButton({ onClick, children, icon = "→" }: { onClick: () => void; children: ReactNode; icon?: string }) {
  return (
    <button className="btn" type="button" onClick={onClick} data-magnetic>
      {children}{" "}
      <span className="ar" aria-hidden="true">
        {icon}
      </span>
    </button>
  );
}
