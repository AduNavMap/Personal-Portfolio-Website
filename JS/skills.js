document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".skill-level").forEach(function (bar) {
    const percent = bar.getAttribute("data-percent");
    bar.style.width = "0";
    setTimeout(() => {
      bar.style.width = percent + "%";
    }, 400);
  });
});
