// Framer pages (Home, Services, How Our Services Work): add a Privacy Policy link to the
// footer and a consent note under the "Let's Talk!" form. Framer redraws these parts,
// so the additions are re-applied whenever they go missing.
(() => {
  const URL = (window.__PB || "") + "/privacy-policy/";
  const linkStyle = "color:#a8a8a8;font:400 14px Satoshi,Inter,sans-serif;text-decoration:none";

  const apply = () => {
    // Own line below everything, outside Framer's layout (inside the footer it squeezes the columns).
    if (document.querySelector("footer") && !document.getElementById("prisim-legal")) {
      const line = document.createElement("div");
      line.id = "prisim-legal";
      line.style.cssText = "display:flex;justify-content:center;padding:18px 16px 96px;background:#0a0a0a";
      const base = window.__PB || "";
      line.style.cssText += ";flex-wrap:wrap;gap:8px 12px;color:#5a5a5a;font-size:14px";
      line.innerHTML = `<a href="${URL}" style="${linkStyle}">Privacy Policy</a><span aria-hidden="true">·</span>`
        + `<a href="${base}/terms/" style="${linkStyle}">Terms &amp; Conditions</a><span aria-hidden="true">·</span>`
        + `<a href="${base}/refund-policy/" style="${linkStyle}">Refund Policy</a>`;
      document.body.appendChild(line);
    }
    document.querySelectorAll("form[data-framer-form]").forEach((form) => {
      if (form.querySelector(".prisim-consent")) return;
      const button = form.querySelector('button[type="submit"]');
      if (!button) return;
      const note = document.createElement("p");
      note.className = "prisim-consent";
      note.style.cssText = "margin:10px 0 0;color:#8a8a8a;font:400 13px/1.5 Satoshi,Inter,sans-serif";
      note.innerHTML = `By sending, you agree to our <a href="${URL}" style="color:#ffad45">Privacy Policy</a>.`;
      (button.closest("div") && button.closest("div") !== form ? button.closest("div") : button).after(note);
    });
  };

  const start = () => {
    apply();
    let t;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(apply, 300); })
      .observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
})();
