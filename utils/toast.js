function toastHTML(type, message) {
  if (!message) return "";

  const bg = type === "success" ? "text-bg-success" : "text-bg-danger";

  return `
    <div class="toast-container" style="position: fixed; top: 20px; right: 20px; z-index: 9999;">
      <div class="toast align-items-center ${bg} border-0 show" role="alert">
        <div class="d-flex">
          <div class="toast-body">${message}</div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
      </div>
    </div>
  `;
}

module.exports = toastHTML;
