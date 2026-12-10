import { DOCS } from "../legal";

const fill = (s) =>
  s.split(/(\{\{.+?\}\})/g).map((x, i) =>
    /^\{\{.+\}\}$/.test(x) ? (
      <mark key={i} className="todo">
        [{x.slice(2, -2)}]
      </mark>
    ) : (
      x
    ),
  );

export default function LegalPage({ doc }) {
  const d = DOCS[doc];
  const other = Object.entries(DOCS).filter(([k]) => k !== doc);
  return (
    <section className="page legal">
      <div className="wrap">
        <div className="mono crumbs">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              history.replaceState(null, "", location.pathname);
              dispatchEvent(new HashChangeEvent("hashchange"));
            }}
          >
            Главная
          </a>{" "}
          / Документы
        </div>
        <h1>{d.title}</h1>
        <p className="sub">{d.sub}</p>
        <div className="doc">
          {d.sections.map(([h, body]) => (
            <div key={h}>
              <h2>{h}</h2>
              {body.map((b, i) =>
                typeof b === "string" ? (
                  <p key={i}>{fill(b)}</p>
                ) : (
                  <ul key={i}>
                    {b.ul.map((li, j) => (
                      <li key={j}>{fill(li)}</li>
                    ))}
                  </ul>
                ),
              )}
            </div>
          ))}
        </div>
        <div
          className="docnav mono"
          role="navigation"
          aria-label="Другие документы"
        >
          {other.map(([k, v]) => (
            <a key={k} href={"#" + k}>
              {v.title}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
