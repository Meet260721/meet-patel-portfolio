import type { YearMonth } from "@/data/types";
import { currentMonth, formatMonths, monthsBetween } from "@/lib/dates";

/**
 * Length of a role, e.g. "2 yrs 5 mos".
 * For a current role (end = null) the build-time value is replaced in the
 * visitor's browser by a tiny inline script, so it never goes stale between
 * deploys. `suppressHydrationWarning` lets React keep the corrected text.
 */
export function Duration({ id, start, end }: { id: string; start: YearMonth; end: YearMonth | null }) {
  const text = formatMonths(monthsBetween(start, end ?? currentMonth()));
  if (end) return <span>{text}</span>;

  const [sy, sm] = start.split("-").map(Number);
  const script = `(function(){var e=document.getElementById(${JSON.stringify(id)});if(!e)return;var n=new Date(),t=(n.getFullYear()-${sy})*12+(n.getMonth()+1-${sm})+1;if(t<1)t=1;var y=Math.floor(t/12),m=t%12,p=[];if(y)p.push(y+" yr"+(y>1?"s":""));if(m)p.push(m+" mo"+(m>1?"s":""));e.textContent=p.join(" ")})()`;

  return (
    <>
      <span id={id} suppressHydrationWarning>
        {text}
      </span>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
