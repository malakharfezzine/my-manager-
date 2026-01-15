const entity = localStorage.getItem("details_entity") || "Entity";
const item = JSON.parse(localStorage.getItem("details_item") || "{}");

document.getElementById("detailsTitle").textContent = `${entity} - Details`;
document.getElementById("detailsContent").textContent = JSON.stringify(item, null, 2);

document.getElementById("backBtn").addEventListener("click", () => {
  window.history.back();
});

// Export PDF (browser print -> Save as PDF)
document.getElementById("pdfBtn").addEventListener("click", () => {
  window.print();
});
