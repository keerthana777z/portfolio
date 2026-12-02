const kickCss = `
.tkd * { transform-box: view-box; }
.tkd .thigh { transform-origin: 52px 60px; animation: tkd-thigh var(--tkd-speed, 1.8s) cubic-bezier(.3,.7,.3,1) infinite; }
.tkd .shin  { transform-origin: 58px 86px; animation: tkd-shin  var(--tkd-speed, 1.8s) cubic-bezier(.3,.7,.3,1) infinite; }
.tkd .torso { transform-origin: 52px 60px; animation: tkd-torso var(--tkd-speed, 1.8s) ease-in-out infinite; }
.tkd .burst { opacity: 0; animation: tkd-burst var(--tkd-speed, 1.8s) linear infinite; }
.tkd .pad   { transform-origin: 112px 8px; animation: tkd-pad var(--tkd-speed, 1.8s) ease-out infinite; }
@keyframes tkd-thigh { 0%,15% {transform: rotate(0)} 35% {transform: rotate(-75deg)} 50%,62% {transform: rotate(-100deg)} 80% {transform: rotate(-55deg)} 100% {transform: rotate(0)} }
@keyframes tkd-shin  { 0%,15% {transform: rotate(0)} 35% {transform: rotate(100deg)} 50%,62% {transform: rotate(-5deg)} 80% {transform: rotate(75deg)} 100% {transform: rotate(0)} }
@keyframes tkd-torso { 0%,15% {transform: rotate(0)} 50%,62% {transform: rotate(-14deg)} 100% {transform: rotate(0)} }
@keyframes tkd-burst { 0%,47% {opacity:0} 52% {opacity:1} 64%,100% {opacity:0} }
@keyframes tkd-pad   { 0%,48% {transform: rotate(0)} 54% {transform: rotate(16deg)} 70% {transform: rotate(-5deg)} 80%,100% {transform: rotate(0)} }
`;

/** Stick figure in a black belt doing a looping roundhouse kick into a pad. */
const TaekwondoKick = ({ fast = false, className }: { fast?: boolean; className?: string }) => (
  <>
    <style>{kickCss}</style>
    <svg
      viewBox="0 0 140 120"
      className={`tkd ${className ?? ""}`}
      style={{ ["--tkd-speed" as string]: fast ? "0.7s" : "1.8s" }}
      fill="none"
      stroke="hsl(var(--foreground))"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Animated figure doing a Taekwondo roundhouse kick"
    >
      <line x1="16" y1="112" x2="130" y2="112" stroke="hsl(var(--primary) / 0.35)" strokeWidth="1.5" />
      <g className="pad">
        <line x1="112" y1="4" x2="112" y2="22" stroke="hsl(var(--muted-foreground))" strokeWidth="1.5" />
        <rect x="105" y="22" width="14" height="34" rx="6" fill="hsl(var(--accent) / 0.25)" stroke="hsl(var(--accent))" />
      </g>
      <g className="burst" stroke="hsl(var(--primary))" strokeWidth="2">
        <line x1="96" y1="28" x2="92" y2="22" />
        <line x1="94" y1="40" x2="86" y2="40" />
        <line x1="96" y1="51" x2="91" y2="57" />
      </g>
      <polyline points="52,60 46,86 44,110 36,111" />
      <g className="torso">
        <line x1="52" y1="60" x2="50" y2="29" />
        <circle cx="49" cy="19" r="8.5" fill="hsl(var(--background))" />
        <polyline points="50,35 40,44 42,32" />
        <polyline points="50,35 60,43 58,31" />
        <line x1="44" y1="57" x2="60" y2="57" stroke="hsl(var(--primary))" strokeWidth="6" />
        <line x1="44" y1="57" x2="60" y2="57" stroke="#05070d" strokeWidth="3.5" />
        <polyline points="47,58 44,66" stroke="#05070d" strokeWidth="2.5" />
        <polyline points="49,58 49,67" stroke="#05070d" strokeWidth="2.5" />
      </g>
      <g className="thigh">
        <line x1="52" y1="60" x2="58" y2="86" />
        <g className="shin">
          <polyline points="58,86 62,110 70,111" stroke="hsl(var(--primary))" />
        </g>
      </g>
    </svg>
  </>
);

export default TaekwondoKick;
