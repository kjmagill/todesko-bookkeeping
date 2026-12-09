(function () {
  var link = document.getElementById("badge-viewer-trigger");
  var viewer = document.getElementById("badge-viewer");
  var image = viewer && viewer.querySelector("img");
  if (!link || !viewer || typeof viewer.showModal !== "function") return;

  link.setAttribute("aria-haspopup", "dialog");
  link.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (image) image.loading = "eager";
    viewer.showModal();
    event.preventDefault();
  });
  viewer.addEventListener("close", function () {
    link.focus({ preventScroll: true });
  });
})();
