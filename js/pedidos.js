// ============ CARRITO ============
(function(){
  const PHONE = '5356735934';
  const KEY = 'pch_cart_v1';
  let cart = JSON.parse(localStorage.getItem(KEY) || '[]');

  const $ = (s) => document.querySelector(s);
  const itemsBox = $('#cartItems');
  const itemsBoxMobile = $('#cartItemsMobile');
  const totalEl = $('#cartTotal');
  const totalElMobile = $('#cartTotalMobile');
  const countEl = $('#cartCount');

  const find = (id) => window.MENU.find(m => m.id === id);

  function save(){ localStorage.setItem(KEY, JSON.stringify(cart)); render(); }

  function add(id){
    const ex = cart.find(c => c.id === id);
    if(ex) ex.qty++;
    else cart.push({id, qty:1});
    save();
  }
  function setQty(id, delta){
    const ex = cart.find(c => c.id === id);
    if(!ex) return;
    ex.qty += delta;
    if(ex.qty <= 0) cart = cart.filter(c => c.id !== id);
    save();
  }
  function remove(id){ cart = cart.filter(c => c.id !== id); save(); }

  function render(){
    const total = cart.reduce((s,c)=>{const m=find(c.id);return s+(m?m.price*c.qty:0)},0);
    const count = cart.reduce((s,c)=>s+c.qty,0);
    if(countEl) countEl.textContent = count;
    if(totalEl) totalEl.textContent = '$'+total;
    if(totalElMobile) totalElMobile.textContent = '$'+total;

    const html = cart.length === 0
      ? '<p class="empty">El carrito está vacío.</p>'
      : cart.map(c => {
          const m = find(c.id); if(!m) return '';
          return `
          <div class="cart-item">
            <img src="${m.img}" alt="" />
            <div class="cart-item-info">
              <h5>${m.name}</h5>
              <span class="p">$${m.price * c.qty}</span>
              <div class="qty">
                <button data-dec="${m.id}">−</button>
                <span>${c.qty}</span>
                <button data-inc="${m.id}">+</button>
              </div>
            </div>
            <button class="remove" data-rm="${m.id}" aria-label="quitar">✕</button>
          </div>`;
        }).join('');
    if(itemsBox) itemsBox.innerHTML = html;
    if(itemsBoxMobile) itemsBoxMobile.innerHTML = html;
  }

  // Event delegation
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-add]');
    if(a){ add(a.dataset.add); a.textContent='✓ Añadido'; setTimeout(()=>a.textContent='+ Añadir al pedido',900); return; }
    const inc = e.target.closest('[data-inc]'); if(inc){ setQty(inc.dataset.inc, +1); return; }
    const dec = e.target.closest('[data-dec]'); if(dec){ setQty(dec.dataset.dec, -1); return; }
    const rm = e.target.closest('[data-rm]'); if(rm){ remove(rm.dataset.rm); return; }
  });

  // Mobile drawer
  const drawer = $('#cartDrawer');
  $('#openCart')?.addEventListener('click', () => drawer.classList.add('open'));
  $('#closeCart')?.addEventListener('click', () => drawer.classList.remove('open'));
  drawer?.addEventListener('click', (e) => { if(e.target === drawer) drawer.classList.remove('open'); });

  // Submit -> WhatsApp
  $('#orderForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if(cart.length === 0){ alert('Tu carrito está vacío.'); return; }
    const name = $('#name').value.trim();
    const address = $('#address').value.trim();
    const phone = $('#phone').value.trim();
    const notes = $('#notes').value.trim();
    const total = cart.reduce((s,c)=>{const m=find(c.id);return s+(m?m.price*c.qty:0)},0);
    const lines = cart.map(c => { const m=find(c.id); return `• ${m.name} x${c.qty} — $${m.price*c.qty}`; }).join('\n');
    const msg =
`*Nuevo Pedido — Paleta Culinaria Habana*

*Cliente:* ${name}
*Dirección:* ${address}
*Teléfono:* ${phone}

*Productos:*
${lines}

*Total:* $${total}
${notes ? `\n*Notas:* ${notes}` : ''}`;
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  });

  render();
})();
