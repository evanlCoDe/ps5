// Apply the same narrow draw hooks to the checked-in Vite releases and rebuilds.
// Fail on upstream changes instead of silently losing pacing or simulation ticks.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const game = process.argv[2];
const dir = new URL("../public/" + game + "/assets/", import.meta.url);
const file = new URL(readdirSync(dir).find(name => /^index-.*\.js$/.test(name)), dir);
let src = readFileSync(file, "utf8");
function edit(from, to) {
  if (src.split(from).length !== 2) throw Error("Review game hook " + from);
  src = src.replace(from, () => to);
}
function draw(canvas, render, skipped = "") {
  return `(()=>{if(!window.__interpolation && navigator.gpu){
    window.__interpolation={stop(){window.__interpolation=null}};
    import("../../framegen/session.js").then(({start})=>{
      if(window.__interpolation) window.__interpolation=start(${canvas})
    }).catch(()=>{});
  }
  if(window.__interpolation?.present?.()){${skipped}return}
  ${render};
  window.__interpolation?.capture?.()
})()`;
}
const cleanup = "window.__interpolation?.stop(),";
if (game === "times-square") {
  // The standard renderer applies its own scene scaling at DPR >= 1.5.
  // The baseline renderer has no equivalent internal upscaler.
  edit("q:`low`,pipe:`base`", "q:`high`,pipe:devicePixelRatio>=1.5?void 0:`base`");
  edit("assets:p_(s)", "assets:p_(!1)");
  edit("s?1:2,Math.sqrt((s?105e4:42e5)", "2,Math.sqrt((42e5)");
  edit("e<b&&(b=e,x())", "!s&&e<b&&(b=e,x())");
  edit("h.render.frame(n)", "s&&window.__ready&&!m?" + draw("h.renderer.domElement","h.render.frame(n)") + ":h.render.frame(n)");
  edit("s1=!0,c1?.()", "s1=!0," + cleanup + "c1?.()");
} else if (game === "hillbomb-sf") {
  edit("try{t(s,m)}", "try{m&&w===30&&window.__G?.state===`play`?" + draw("f.domElement","t(s,m)","t(s,false);") + ":(m&&w===30&&window.__interpolation?.pause?.(),t(s,m))}");
  edit("d=!0,S?.()", "d=!0," + cleanup + "S?.()");
} else if (game === "horizon-remade") {
  // The adaptive scaler treats anything below 48 FPS as overload.
  const render = "this.post.render(this.scene,this.camera,t)";
  edit("this.updateDynamicRes(t)," + render, "xk>30?(this.state===`title`?(window.__interpolation?.pause?.(),"+render+"):"+draw("this.renderer.domElement",render)+"):(this.updateDynamicRes(t),"+render+")");
  edit("Tk=!0,Sk.abort()", "Tk=!0," + cleanup + "Sk.abort()");
} else throw Error(game);
writeFileSync(file, src);
