/* =========================================================
   table.js — click-to-sort data tables
   ========================================================= */

const Tables = (() => {
  function parseCellValue(text, type) {
    if (type === 'number') {
      const num = parseFloat(text.replace(/[^0-9.\-]/g, ''));
      return isNaN(num) ? 0 : num;
    }
    return text.trim().toLowerCase();
  }

  function sortTable(table, columnIndex, type, direction) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));

    rows.sort((a, b) => {
      const aText = a.children[columnIndex].textContent;
      const bText = b.children[columnIndex].textContent;
      const aVal = parseCellValue(aText, type);
      const bVal = parseCellValue(bText, type);

      if (aVal < bVal) return direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    rows.forEach(row => tbody.appendChild(row));
  }

  function bindTable(table) {
    const headers = Array.from(table.querySelectorAll('thead th'));

    headers.forEach((th, index) => {
      const type = th.dataset.sort;
      if (type === 'none') return;

      th.addEventListener('click', () => {
        const isAsc = th.classList.contains('is-sorted-asc');
        headers.forEach(h => h.classList.remove('is-sorted-asc', 'is-sorted-desc'));

        const direction = isAsc ? 'desc' : 'asc';
        th.classList.add(isAsc ? 'is-sorted-desc' : 'is-sorted-asc');
        sortTable(table, index, type, direction);
      });
    });
  }

  function init() {
    Utils.qsa('.data-table').forEach(bindTable);
  }

  return { init };
})();
