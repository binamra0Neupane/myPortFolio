const reportButton = document.querySelector(".report-button");
const report = document.querySelector("#project-report");

reportButton.addEventListener("click", () => report.showModal());
report.addEventListener("close", () => reportButton.focus({ preventScroll: true }));
reportButton.hidden = false;
