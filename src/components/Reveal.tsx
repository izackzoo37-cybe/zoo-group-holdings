import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * Scroll reveal without hiding content from no-JS users, crawlers, print or slow hydration.
 * Visibility is driven by CSS (.reveal / html.js) plus the small observer in RevealScript.
 */
export function Reveal({ children, delay = 0, y = 24, className = "", as: Tag = "div" }: {
  children: ReactNode; delay?: number; y?: number; className?: string; as?: ElementType;
}) {
  const style = { "--reveal-delay": `${Math.round(delay * 1000)}ms`, "--reveal-y": `${y}px` } as CSSProperties;
  return <Tag className={`reveal ${className}`} style={style} suppressHydrationWarning>{children}</Tag>;
}

export function GoldLine({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`reveal reveal-line block h-px w-20 bg-gold ${className}`} suppressHydrationWarning />;
}

/** Inline, framework-independent observer. Runs before hydration and watches for new nodes on client navigation. */
const revealJs = `(function(){var d=document.documentElement;d.classList.add('js');
var show=function(el){el.classList.add('is-in')};
if(!('IntersectionObserver' in window)){var all=function(){document.querySelectorAll('.reveal').forEach(show)};document.addEventListener('DOMContentLoaded',all);return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -60px 0px'});
var scan=function(){document.querySelectorAll('.reveal:not(.is-in):not([data-ro])').forEach(function(el){el.setAttribute('data-ro','');io.observe(el)})};
var start=function(){scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();})();`;

export function RevealScript() {
  return <script dangerouslySetInnerHTML={{ __html: revealJs }} />;
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  return <span>{to}{suffix}</span>;
}
