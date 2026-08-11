import "../config.js";

const toast = document.getElementById("toast");
const feedbackBtn = document.getElementById("feedback-btn");
const reviewedBtn = document.getElementById("reviewed-btn");

const config = window.SPEEDYGO_REVIEW_CONFIG || {};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

if (config.feedbackUrl) {
  feedbackBtn.hidden = false;
  feedbackBtn.href = config.feedbackUrl;
  feedbackBtn.target = "_blank";
  feedbackBtn.rel = "noopener noreferrer";
}

reviewedBtn.addEventListener("click", () => {
  showToast("Thank you — UI/UX review confirmation saved on this device.");
  try {
    localStorage.setItem(
      "speedygo-uiux-reviewed",
      JSON.stringify({ at: new Date().toISOString() })
    );
  } catch {
    /* ignore */
  }
});
