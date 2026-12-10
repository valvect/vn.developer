import { marquee } from '../data'
export default function Marquee() {
  return (
    <div className="mq"><div>
      {Array.from({ length: 4 }).flatMap((_, k) => marquee.map((x, i) => <span key={k + '-' + i}>{x}<span><i>→</i></span></span>))}
    </div></div>
  )
}
