// 全アコーディオンのスムーズな挙動とナビゲーション補助
document.addEventListener("DOMContentLoaded", () => {
  // ページ内アンカーリンクのスムーズスクロール
  document.querySelectorAll('.nav-bar a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 全開閉ボタンが存在する場合の処理（original.htmlなど）
  const openAllBtn = document.getElementById('open-all-btn');
  const closeAllBtn = document.getElementById('close-all-btn');
  if (openAllBtn) {
    openAllBtn.addEventListener('click', () => {
      document.querySelectorAll('details').forEach(d => d.open = true);
    });
  }
  if (closeAllBtn) {
    closeAllBtn.addEventListener('click', () => {
      document.querySelectorAll('details').forEach(d => d.open = false);
    });
  }
});
