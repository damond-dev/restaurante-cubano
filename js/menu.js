// ============ MENU DATA + RENDER ============
window.MENU = [
  // Entradas
  {id:'e1', cat:'entradas', name:'Croquetas Cubanas', desc:'Croquetas artesanales de jamón con alioli de ajo asado.', price:8, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023755/unnamed2_u8yloz.jpg', tag:'Casa'},
  {id:'e2', cat:'entradas', name:'Yuca Crocante', desc:'Yuca frita doble cocción con mojo cítrico de naranja agria.', price:7, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023755/unnamed4_a6biqe.jpg'},
  {id:'e3', cat:'entradas', name:'Tostones Rellenos', desc:'Plátano verde frito relleno de camarón al ajillo.', price:10, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023755/unnamed6_dt9zgs.jpg', tag:'Nuevo'},
  {id:'e4', cat:'entradas', name:'Ensalada Caribeña', desc:'Mango, aguacate, rúcula y vinagreta de maracuyá.', price:9, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023756/unnamed_t6f4iq.jpg'},

  // Platos Fuertes
  {id:'f1', cat:'fuertes', name:'Ropa Vieja Gourmet', desc:'Ternera deshebrada, sofrito ahumado y maduros caramelizados.', price:18, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023749/unnamed_1_tvi1wy.jpg', tag:'Top'},
  {id:'f2', cat:'fuertes', name:'Lomo al Carbón', desc:'Corte premium con reducción de ron añejo y puré rústico.', price:24, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023752/unnamed3_ug29bh.jpg', tag:'Chef'},
  {id:'f3', cat:'fuertes', name:'Pollo Habanero', desc:'Pechuga marinada en mojo, arroz congrí y plátano maduro.', price:16, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023755/unnamed5_toov2x.jpg'},
  {id:'f4', cat:'fuertes', name:'Pescado del Día', desc:'Filete fresco a la plancha con salsa criolla y vegetales.', price:22, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023763/unnamed9_rikrxi.jpg'},
  {id:'f5', cat:'fuertes', name:'Camarones al Coco', desc:'Camarones empanizados en coco con dip de mango picante.', price:21, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023761/unnamed10_nsvzkw.jpg'},

  // Hamburguesas
  {id:'b1', cat:'burgers', name:'Burger Paleta', desc:'Doble carne, cheddar curado y cebolla caramelizada al ron.', price:14, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023768/unnamed14_ls02yp.jpg', tag:'Top'},
  {id:'b2', cat:'burgers', name:'Habana Smash', desc:'Smash burger con bacon ahumado y salsa de la casa.', price:13, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023764/unnamed12_te9tok.jpg'},
  {id:'b3', cat:'burgers', name:'BBQ Tropical', desc:'Carne angus, piña asada, queso y BBQ de guayaba.', price:15, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023764/unnamed11_bk9etq.jpg'},

  // Pizzas
  {id:'p1', cat:'pizzas', name:'Pizza Habana', desc:'Masa madre, jamón serrano y queso de cabra.', price:16, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023760/unnamed8_fnfs8t.jpg'},
  {id:'p2', cat:'pizzas', name:'Margherita Premium', desc:'San Marzano, mozzarella fior di latte y albahaca fresca.', price:14, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023760/unnamed7_f7f5z9.jpg'},
  {id:'p3', cat:'pizzas', name:'Pizza Tropical', desc:'Pollo, piña, pimientos y mozzarella ahumada.', price:15, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023769/unnamed13_ybuvo8.jpg'},

  // Bebidas
  {id:'d1', cat:'bebidas', name:'Mojito Clásico', desc:'Hierbabuena, lima, azúcar moreno y ron blanco cubano.', price:7, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023770/unnamed15_uaxse5.jpg', tag:'Signature'},
  {id:'d2', cat:'bebidas', name:'Daiquirí de la Casa', desc:'Ron, lima fresca y un toque de maracuyá.', price:8, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023769/unnamed16_gswi5c.jpg'},
  {id:'d3', cat:'bebidas', name:'Jugo Natural', desc:'Mango, guayaba o piña recién exprimidos.', price:4, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023770/unnamed17_co6fjn.jpg'},

  // Postres
  {id:'po1', cat:'postres', name:'Flan Cubano', desc:'Flan de huevo casero con caramelo de ron añejo.', price:6, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023769/unnamed18_bixue3.jpg'},
  {id:'po2', cat:'postres', name:'Tres Leches', desc:'Bizcocho esponjoso bañado en tres leches y merengue tostado.', price:7, img:'https://res.cloudinary.com/dsqjvn7xw/image/upload/v1773023341/Gemini_Generated_Image_lnildzlnildzlnil_qgkxic.png', tag:'Casa'},
];

function dishCard(item, extra=''){
  return `
  <article class="dish reveal" data-cat="${item.cat}" data-id="${item.id}">
    <div class="dish-img"><img src="${item.img}" alt="${item.name}" loading="lazy" /></div>
    <div class="dish-body">
      <h3>${item.name}${item.tag?`<span class="tag">${item.tag}</span>`:''}</h3>
      <p>${item.desc}</p>
      <span class="price">$${item.price}</span>
      ${extra}
    </div>
  </article>`;
}

(function(){
  const grid = document.getElementById('menuGrid');
  if(grid){
    grid.innerHTML = window.MENU.map(i => dishCard(i)).join('');
  }
  const order = document.getElementById('orderGrid');
  if(order){
    order.innerHTML = window.MENU.map(i => dishCard(i, `<button class="add-btn" data-add="${i.id}">+ Añadir al pedido</button>`)).join('');
  }

  // Filters
  document.querySelectorAll('#filters').forEach(filterBar => {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if(!btn) return;
      filterBar.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll('.dish').forEach(d => {
        const show = cat==='all' || d.dataset.cat===cat;
        d.style.display = show ? '' : 'none';
      });
    });
  });

  // Re-observe reveals for newly added items
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:0.1});
  document.querySelectorAll('.dish.reveal').forEach(el => io.observe(el));
})();
