'use strict';
(() => {
  const {products, paymentLinks} = window.kotikMultCatalog;
  const select = document.getElementById('product');
  const requested = new URLSearchParams(location.search).get('product');
  if (Object.hasOwn(products, requested)) select.value = requested;
  function updateSummary() {
    const product = products[select.value];
    document.getElementById('summaryTitle').textContent = product.title;
    document.getElementById('productPrice').textContent = product.price.toLocaleString('ru-RU') + ' ₽';
    document.getElementById('productContents').replaceChildren(...product.contents.map(text => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
    const url = new URL(location.href);
    url.searchParams.set('product', select.value);
    history.replaceState(null, '', url);
  }
  select.addEventListener('change', updateSummary);
  updateSummary();
  const details = document.getElementById('detailsPanel');
  const payment = document.getElementById('paymentPanel');
  document.getElementById('checkoutForm').addEventListener('submit', event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const paymentLink = Object.hasOwn(paymentLinks, select.value) && paymentLinks[select.value];
    if (paymentLink) {
      location.assign(paymentLink);
      return;
    }
    details.hidden = true;
    payment.hidden = false;
    document.getElementById('detailsStep').removeAttribute('aria-current');
    document.getElementById('paymentStep').setAttribute('aria-current', 'step');
    document.getElementById('paymentTitle').focus();
    payment.scrollIntoView({block: 'start'});
  });
  document.getElementById('backToDetails').addEventListener('click', () => {
    payment.hidden = true;
    details.hidden = false;
    document.getElementById('paymentStep').removeAttribute('aria-current');
    document.getElementById('detailsStep').setAttribute('aria-current', 'step');
    select.focus();
  });
  // Keep the form inert without JavaScript: no native GET can leak contact data.
  document.getElementById('checkoutFields').disabled = false;
})();
