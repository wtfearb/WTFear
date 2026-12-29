const WORDS = ['Ask.', 'Plan.', 'Build.', 'Run.'] as const;

/**
 * The opening: a count to 100, then the dark sheet leaves in steps. Once per visit.
 *
 * It is written into the HTML, right after the sheet, so it starts with the first paint and never
 * waits for the page script. Someone who has already waited on a slow line gets a short count
 * (0.4 s instead of 1.1 s). Late fonts may hold the last step back, never past 1.1 s.
 */
export const OPENING = `(function(){
var r=document.documentElement.classList,s=document.querySelector('.lv-pre');
function done(){r.add('lv-ready');try{sessionStorage.setItem('lv-seen','1')}catch(e){}}
if(!s||r.contains('lv-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){if(s)s.hidden=true;done();return}
var n=s.querySelector('b'),w=s.querySelector('em'),i=s.querySelector('i'),W=${JSON.stringify(WORDS)},t0=0;
var d=Math.max(400,Math.min(1100,2200-performance.now()));
function step(t){t0=t0||t||1;var a=t-t0,p=Math.min(1,Math.max(0,a/d)),e=1-Math.pow(1-p,3);
var wait=p===1&&1100>a&&document.fonts&&document.fonts.status==='loading';
n.textContent=('00'+Math.round(e*(wait?99:100))).slice(-3);w.textContent=W[Math.min(3,Math.floor(p*4))];i.style.transform='scaleX('+e+')';
if(p!==1||wait)return requestAnimationFrame(step);
s.dataset.out='';done();setTimeout(function(){s.hidden=true},1000)}
requestAnimationFrame(step)})()`;
