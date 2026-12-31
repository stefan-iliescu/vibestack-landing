// Install-click tracking for Google Analytics
document.addEventListener('click', function (e) {
  var link = e.target.closest('a[href*="apps.shopify.com"]');
  if (link && window.gtag) {
    var url = new URL(link.href);
    gtag('event', 'install_click', {
      campaign: url.searchParams.get('utm_campaign') || 'unknown',
      page_path: window.location.pathname
    });
  }
});

// Homepage example purchase order. Same formula as the reorder guide:
// daily sales x (lead time + safety days + days to cover) - stock on hand
(function () {
  var slider = document.getElementById('leadtime');
  if (!slider) return;
  var SAFETY = 7, COVER = 30;
  function draw() {
    var lead = +slider.value, units = 0, lines = 0;
    document.getElementById('leadout').textContent = lead + ' days';
    document.querySelectorAll('#lines tr').forEach(function (row) {
      var stock = +row.dataset.stock, perDay = +row.dataset.perday;
      var left = Math.floor(stock / perDay), wait = left - lead - SAFETY;
      var qty = Math.max(0, Math.ceil(perDay * (lead + SAFETY + COVER)) - stock);
      row.cells[2].textContent = left;
      row.cells[2].className = left < lead ? 'low' : '';
      row.cells[3].className = wait > 0 ? 'wait' : '';
      row.cells[3].textContent = wait > 0 ? 'in ' + wait + (wait === 1 ? ' day' : ' days') : qty;
      if (wait <= 0) { units += qty; lines++; }
    });
    document.getElementById('linecount').textContent = lines + (lines === 1 ? ' product' : ' products') + ' to order now';
    document.getElementById('unitcount').textContent = units.toLocaleString('en-US') + ' units';
  }
  slider.addEventListener('input', draw);
  draw();
})();
