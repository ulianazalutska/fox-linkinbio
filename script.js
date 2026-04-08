// Optional: click animation feedback
document.querySelectorAll('.link').forEach(link => {
  link.addEventListener('click', (e) => {
    link.style.transform = "scale(0.96)";
    setTimeout(() => {
      link.style.transform = "";
    }, 150);
  });
});