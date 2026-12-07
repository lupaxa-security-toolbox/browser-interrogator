/**
 * Fill legal-page mail links with jAntiscrape.
 * The page HTML has an empty slot. The address is assembled in the browser.
 */
(() => {
  "use strict";

  const addresses = {
    compliance: {
      user: "compliance",
      domain: "thelupaxaproject.org",
      linktext: "Lupaxa Compliance Team",
    },
    legal: {
      user: "legal",
      domain: "thelupaxaproject.org",
      linktext: "Lupaxa Legal Team",
    },
  };

  const fill = () => {
    if (!window.jQuery || !window.jQuery.fn.jantiscrape) return;
    const $ = window.jQuery;
    document.querySelectorAll("[data-legal-mail]").forEach((element) => {
      if (element.querySelector("a")) return;
      const spec = addresses[element.getAttribute("data-legal-mail")];
      if (!spec) return;
      $(element).jantiscrape({
        user: spec.user,
        domain: spec.domain,
        linktext: spec.linktext,
      });
    });
  };

  if (window.LupaxaPageLifecycle) {
    window.LupaxaPageLifecycle.onPageRender(fill);
  } else {
    fill();
  }
})();
