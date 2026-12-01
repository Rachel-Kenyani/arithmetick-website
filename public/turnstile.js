/* Runs Cloudflare Turnstile for the ArithmeTick app and posts each result to the app's web view.
 * The app opens /turnstile?sitekey=... in a web view. iOS only lets the check finish on a real page, not on HTML the
 * app passes in, which is why this page lives on the website. */
(function () {
  function post(message) {
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(message));
  }
  window.arithmetickStart = function () {
    var siteKey = new URLSearchParams(window.location.search).get("sitekey") || "";
    window.turnstile.render("#widget", {
      sitekey: siteKey,
      appearance: "interaction-only",
      callback: function (token) { post({ type: "token", token: token }); },
      "error-callback": function (code) { post({ type: "error", code: String(code) }); },
      "expired-callback": function () { post({ type: "error", code: "expired" }); },
      "before-interactive-callback": function () { post({ type: "show" }); },
      "after-interactive-callback": function () { post({ type: "hide" }); }
    });
  };
})();
