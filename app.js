(function () {
  "use strict";

  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  var EMBED_BASE = "https://tally.so/embed/X5GAkY?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";
  var FALLBACK_BASE = "https://tally.so/r/X5GAkY";

  function readUtms() {
    var incoming = new URLSearchParams(window.location.search);
    var utm = new URLSearchParams();
    UTM_KEYS.forEach(function (key) {
      var value = incoming.get(key);
      if (value) utm.append(key, value);
    });
    return utm;
  }

  function withUtms(base, utm) {
    var url = new URL(base);
    utm.forEach(function (value, key) {
      url.searchParams.set(key, value);
    });
    return url.toString();
  }

  var utm = readUtms();
  var iframe = document.getElementById("early-access-form");
  var fallback = document.getElementById("early-access-fallback");

  if (iframe) {
    iframe.src = withUtms(EMBED_BASE, utm);
  }
  if (fallback) {
    fallback.href = withUtms(FALLBACK_BASE, utm);
  }

  function track(name) {
    var sent = false;
    function send() {
      if (sent) return true;
      if (!window.goatcounter || typeof window.goatcounter.count !== "function") return false;
      try {
        window.goatcounter.count({ path: name, event: true });
        sent = true;
        return true;
      } catch (err) {
        return false;
      }
    }
    if (send()) return;
    var tries = 0;
    var timer = window.setInterval(function () {
      tries += 1;
      if (send() || tries >= 25) window.clearInterval(timer);
    }, 200);
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    var link = target && target.closest ? target.closest("[data-event]") : null;
    if (!link) return;
    var name = link.getAttribute("data-event");
    if (name) track(name);
  });

  var waitlist = document.getElementById("waitlist");
  if (!waitlist) return;

  var viewed = false;
  function markViewed() {
    if (viewed) return;
    viewed = true;
    track("form-view");
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        markViewed();
        observer.disconnect();
      });
    });
    observer.observe(waitlist);
  } else {
    markViewed();
  }
})();
