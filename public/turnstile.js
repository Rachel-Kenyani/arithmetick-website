/* Runs Cloudflare Turnstile for the ArithmeTick app and posts each result to the app's web view.
 * The app opens /turnstile?sitekey=... in a web view. iOS only lets the check finish on a real page, not on HTML the
 * app passes in, which is why this page lives on the website.
 * Turnstile retries on its own after a one-off error, so an error is only passed on if no token arrives within
 * GIVE_UP_MS. Reporting the first error straight away failed sign-ups that the retry would have saved. */
(function () {
  var GIVE_UP_MS = 15000;
  var giveUp = null;
  var done = false;

  function post(message) {
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(message));
  }
  function finish(message) {
    if (done) return;
    done = true;
    if (giveUp) clearTimeout(giveUp);
    post(message);
  }

  window.arithmetickStart = function () {
    var siteKey = new URLSearchParams(window.location.search).get("sitekey") || "";
    window.turnstile.render("#widget", {
      sitekey: siteKey,
      appearance: "interaction-only",
      retry: "auto",
      "retry-interval": 2000,
      callback: function (token) { finish({ type: "token", token: token }); },
      "error-callback": function (code) {
        if (!giveUp && !done) {
          giveUp = setTimeout(function () { finish({ type: "error", code: String(code) }); }, GIVE_UP_MS);
        }
        // Returning true tells Turnstile the error is handled here, so it keeps retrying instead of giving up.
        return true;
      },
      "expired-callback": function () { finish({ type: "error", code: "expired" }); },
      "before-interactive-callback": function () {
        if (giveUp) { clearTimeout(giveUp); giveUp = null; }
        post({ type: "show" });
      },
      "after-interactive-callback": function () { post({ type: "hide" }); }
    });
  };
})();
