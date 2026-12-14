(function () {
  var body = document.body;
  function remember(k, v) { try { localStorage.setItem('ftl_' + k, v); } catch (e) {} }
  function recall(k) { try { return localStorage.getItem('ftl_' + k); } catch (e) { return null; } }
  function setUnits(u) {
    body.dataset.units = u;
    document.querySelectorAll('[data-set-units]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.setUnits === u ? 'true' : 'false'); });
    remember('units', u);
  }
  function setMethod(m) {
    body.dataset.method = m;
    document.querySelectorAll('[data-set-method]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.setMethod === m ? 'true' : 'false'); });
  }
  document.querySelectorAll('[data-set-units]').forEach(function (b) { b.addEventListener('click', function () { setUnits(b.dataset.setUnits); }); });
  document.querySelectorAll('[data-set-method]').forEach(function (b) { b.addEventListener('click', function () { setMethod(b.dataset.setMethod); }); });
  if (recall('units') === 'us') setUnits('us');

  var slug = body.dataset.slug;
  function makePdf() {
    var card = document.getElementById('pdfCard');
    return html2pdf().set({ margin: 8, filename: 'foodietechlab-' + slug + '.pdf', html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4' } }).from(card);
  }
  var dl = document.getElementById('downloadPdf');
  if (dl) dl.addEventListener('click', function () {
    if (window.html2pdf) makePdf().save(); else window.print();
  });

  var form = document.getElementById('sendForm'), status = document.getElementById('status');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('email').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { status.textContent = 'Enter a valid email address first.'; return; }
    var endpoint = body.dataset.endpoint;
    if (!endpoint) { status.textContent = 'Email sending switches on soon. Use the download button for now.'; return; }
    var sentKey = 'sent_' + slug + '_' + email;
    if (recall(sentKey)) { status.textContent = 'Already sent. Check your inbox and spam folder.'; return; }
    status.textContent = 'Sending…';
    fetch(endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ email: email, slug: slug, key: body.dataset.key, units: body.dataset.units }) })
      .then(function () { remember(sentKey, '1'); status.textContent = 'Sent. It should reach your inbox within a couple of minutes.'; form.reset(); })
      .catch(function () { status.textContent = 'That didn’t go through. Check your connection and try again.'; });
  });
})();
