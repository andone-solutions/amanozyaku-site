// Shared chapter list, sidebar and pager for every page. Load before MathJax.
window.MathJax = {
  tex: { inlineMath: [["\\(", "\\)"]], displayMath: [["\\[", "\\]"]] },
  svg: { fontCache: "global" },
};

const CHAPTERS = [
  ["index.html", "00", "全体像", "アプリの処理の流れ・単位・モジュール構成"],
  ["frames.html", "01", "座標系・時刻・天体暦", "ECI / ECEF / GMST、太陽と月の位置"],
  ["twobody.html", "02", "二体問題", "軌道要素⇄状態ベクトル、普遍変数による伝播"],
  ["perturb.html", "03", "摂動と数値積分・SGP4", "J2・月・太陽・大気抵抗、DP5(4)、TLE"],
  ["sim.html", "04", "シミュレーションの進め方", "時間ステップ、噴射ノード、落下判定、予測線、最接近探索"],
  ["maneuver.html", "05", "マヌーバと打ち上げ", "PNR座標、ホーマン遷移、円化、上昇軌道、方位角"],
  ["planners.html", "06", "ナビの自動計画", "シューティング法、ランデブー、月フライバイ、狙ったデオービット"],
  ["missions.html", "07", "ミッションと判定", "各ミッションの初期条件・成功条件・理想Δv"],
  ["render.html", "08", "描画に使う物理・精度と限界", "昼夜・影・地表軌跡、近似のまとめとテスト"],
  ["validation.html", "09", "外部ツールとの比較検証", "SGP4・天体暦・数値積分・大気の精度、見つかった誤り"],
  ["precise-model.html", "10", "精密解析：力学モデル", "EGM2008・DE440・NRLMSISE-00・潮汐・輻射圧・相対論"],
  ["precise-plan.html", "11", "精密解析：積分と軌道制御の計画", "使い方、DOP853、噴射、目標の解き方、ランデブーの探索"],
  ["precise-validation.html", "12", "精密解析：検証レポート", "GMAT・Orekit・公式実装・実衛星との比較"],
];

(function () {
  const here = (location.pathname.split("/").pop() || "index.html").replace(/\?.*$/, "");
  const cur = CHAPTERS.findIndex((c) => c[0] === here);
  const idx = cur < 0 ? 0 : cur;

  function build() {
    const nav = document.getElementById("toc");
    if (nav) {
      const items = CHAPTERS.map((c, i) => {
        const on = i === idx;
        let sub = "";
        if (on) {
          const hs = [...document.querySelectorAll("main h2[id]")];
          if (hs.length) sub = '<ul class="onpage">' + hs.map((h) => `<li><a href="#${h.id}">${h.textContent}</a></li>`).join("") + "</ul>";
        }
        return `<li><a href="${c[0]}"${on ? ' aria-current="page"' : ""}><span class="n">${c[1]}</span><span>${c[2]}</span></a>${sub}</li>`;
      }).join("");
      nav.innerHTML = `<div class="brand"><a href="index.html">Amanozyaku 軌道力学ノート</a></div><div class="sub">アプリ内部の計算を読む</div><ol>${items}</ol>`;
    }
    const pager = document.getElementById("pager");
    if (pager) {
      const p = CHAPTERS[idx - 1], n = CHAPTERS[idx + 1];
      pager.innerHTML =
        (p ? `<a class="prev" href="${p[0]}"><span>← ${p[1]}</span>${p[2]}</a>` : "") +
        (n ? `<a class="next" href="${n[0]}"><span>${n[1]} →</span>${n[2]}</a>` : "");
    }
    const cards = document.getElementById("chapter-cards");
    if (cards) {
      cards.innerHTML = CHAPTERS.slice(1).map((c) =>
        `<a href="${c[0]}"><div class="n">${c[1]}</div><div class="t">${c[2]}</div><div class="d">${c[3]}</div></a>`).join("");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
