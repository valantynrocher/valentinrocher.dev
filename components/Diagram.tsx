import type fr from "../content/fr.json";
import type { Story } from "../content/site";

type Copy = typeof fr;
export function Diagram({ story, t }: { story: Story; t: Copy }) {
  if (story === "budget")
    return (
      <div className="drawing budget">
        <table>
          <caption>{t.fiction}</caption>
          <thead>
            <tr>
              {[t.item, t.plan, t.actual, t.diff].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              [t.travel, 40, 60, "+20"],
              [t.supplies, 60, 40, "−20"],
              ["Total", 100, 100, 0],
            ].map(([label, ...row]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {row.map((v, i) => (
                  <td key={String(i)}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  if (story === "data")
    return (
      <div className="drawing data" role="img" aria-label={t.dataLesson}>
        <svg
          viewBox="0 0 480 262"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path d="M240 65V90H126V118M240 90H354V118" />
          <circle cx="240" cy="90" r="5" fill="currentColor" />
          <rect x="150" y="12" width="180" height="54" rx="27" fill="var(--pink)" />
          <text x="240" y="46" fontSize="20" textAnchor="middle" fill="currentColor" stroke="none">
            {t.definition}
          </text>
          {[t.rooms, t.tools].map((label, i) => (
            <g key={label} transform={`translate(${32 + i * 228} 114)`}>
              <rect x="6" y="6" width="188" height={i ? 90 : 130} fill="currentColor" rx="8" />
              <rect width="188" height={i ? 90 : 130} fill="var(--paper)" rx="8" />
              <path d="M0 44H188M0 84H188" strokeDasharray="4 4" />
              <circle cx="22" cy="22" r="9" fill={i ? "var(--coral)" : "var(--yellow)"} />
              <g fill="currentColor" stroke="none" fontSize="19">
                <text x="42" y="29">
                  {label}
                </text>
                <text x="18" y="71">
                  {t.nameField}
                </text>
                {!i && (
                  <text x="18" y="113">
                    {t.capacityField}
                  </text>
                )}
              </g>
            </g>
          ))}
        </svg>
      </div>
    );
  if (story === "agents")
    return (
      <div className="drawing agents" role="img" aria-label={t.agentsLesson}>
        <svg
          viewBox="0 0 480 262"
          strokeWidth="2.5"
          stroke="currentColor"
          fill="none"
          aria-hidden="true"
        >
          <path d="M119 134H350M397 179V217H79V179M71 187L79 179 87 187M339 126L349 134 339 142M173 126L183 134 173 142" />
          <path d="M79 88V45H398V88" strokeDasharray="5 6" />
          <rect x="27" y="93" width="104" height="82" rx="12" fill="var(--pink)" />
          <path d="M62 121L46 134 62 147M96 121L112 134 96 147M86 113L72 155" strokeWidth="4" />
          <path d="M240 76 295 134 240 192 185 134Z" fill="var(--yellow)" />
          <circle cx="398" cy="134" r="45" fill="var(--coral)" />
          <circle cx="398" cy="122" r="14" />
          <path d="M372 157Q398 128 424 157" />
          <g fill="currentColor" stroke="none" fontSize="19" textAnchor="middle">
            <text x="79" y="32">
              {t.agentLabel}
            </text>
            <text x="240" y="140">
              {t.test}
            </text>
            <text x="398" y="32">
              {t.human}
            </text>
            <text x="240" y="248">
              {t.review}
            </text>
          </g>
        </svg>
      </div>
    );
  const labels = {
    access: [t.invite, t.seatField, t.active],

    modules: ["App A", t.shared, "App B"],
  }[story];
  const fork = story === "modules";
  return (
    <div
      className={`drawing ${story}`}
      role="img"
      aria-label={[labels[0], fork ? "←" : "→", labels[1], "→", labels[2]].join(" ")}
    >
      <svg
        viewBox="0 0 480 242"
        stroke="currentColor"
        strokeWidth="2.8"
        fill="none"
        aria-hidden="true"
      >
        <path strokeDasharray="4 6" d="M22 117H458M240 16V220" />
        {[82, 240, 398].map((x, i) => (
          <g key={x} transform={`translate(${x} 117)`}>
            <rect
              x="-52"
              y="-49"
              width="114"
              height="114"
              rx={i === 1 ? 57 : 19}
              fill="currentColor"
            />
            <rect
              x="-57"
              y="-57"
              width="114"
              height="114"
              rx={i === 1 ? 57 : 19}
              fill={["var(--pink)", "var(--yellow)", "var(--coral)"][i]}
            />
            <g strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
              {story === "access" ? (
                i === 0 ? (
                  <path d="M-30-19H30V20H-30ZM-30-19 0 4 30-19" />
                ) : i === 1 ? (
                  <path d="M-22 5V-25H22V5M-28 5H28V17H-28ZM-21 17V30M21 17V30" />
                ) : (
                  <path d="M-28 1-9 20 29-20" />
                )
              ) : i === 1 ? (
                <path d="M-25-23H25V23H-25ZM-25-7H25M-11-7V23M-11 8H25" />
              ) : (
                <>
                  <rect x="-34" y="-26" width="68" height="52" rx="6" fill="var(--paper)" />
                  <path d="M-34-12H34" />
                  <path fill="var(--yellow)" d="M-22-3H22V15H-22ZM8 4 12 9 16 4" />
                </>
              )}
            </g>
          </g>
        ))}
        <path
          d="M149 117H174L165 108M174 117 165 126"
          transform={fork ? "translate(323 0) scale(-1 1)" : undefined}
        />
        <path d="M307 117H332L323 108M332 117 323 126" />
        <g fill="currentColor" stroke="none" fontSize="16" textAnchor="middle">
          {labels.map((l, i) => (
            <text key={l} x={82 + 158 * i} y="216">
              {l}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
}
