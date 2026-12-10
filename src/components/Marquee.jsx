import { marquee } from "../data";

export default function Marquee() {
  const renderLine = (key, reverse = false) => (
    <div className={reverse ? "mq-line reverse" : "mq-line"} key={key}>
      {Array.from({ length: 6 }).flatMap((_, k) =>
        marquee.map((x, i) => (
          <span key={k + "-" + i}>
            {x.toUpperCase()}
            <i>→</i>
          </span>
        )),
      )}
    </div>
  );

  return (
    <div className="mq">
      {renderLine(0)}
      {renderLine(1, true)}
      {renderLine(2)}
      {renderLine(3, true)}
    </div>
  );
}
