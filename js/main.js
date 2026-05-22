// ============ PALETA CULINARIA HABANA · MAIN ============
(function(){
  // Loader
  window.addEventListener('load', () => {
    const l = document.getElementById('loader');
    if(l) setTimeout(()=>l.classList.add('hide'), 600);
  });

  // Navbar scroll
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if(!navbar) return;
    if(window.scrollY > 40) navbar.classList.add('scrolled');
    else if(!navbar.classList.contains('force-scrolled')) navbar.classList.remove('scrolled');
    const t = document.getElementById('toTop');
    if(t){ window.scrollY > 500 ? t.classList.add('show') : t.classList.remove('show'); }
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // Mobile nav
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if(toggle && links){
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // To top
  const toTop = document.getElementById('toTop');
  if(toTop) toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  // Reveal animations
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, {threshold:0.12, rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  // Auto-tag dishes
  document.querySelectorAll('.dish, .cards-grid > *').forEach(el => {
    if(!el.classList.contains('reveal')){ el.classList.add('reveal'); io.observe(el); }
  });

  // Particles
  const p = document.getElementById('particles');
  if(p){
    for(let i=0;i<24;i++){
      const dot = document.createElement('div');
      dot.className='particle';
      dot.style.left = Math.random()*100+'%';
      dot.style.top = Math.random()*100+'%';
      dot.style.animationDelay = (Math.random()*8)+'s';
      dot.style.animationDuration = (8+Math.random()*10)+'s';
      dot.style.opacity = (0.2+Math.random()*0.5);
      p.appendChild(dot);
    }
  }

  // Hero parallax
  const heroBg = document.querySelector('.hero-bg');
  if(heroBg){
    document.querySelector('.hero').addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - .5) * 14;
      const y = (e.clientY / window.innerHeight - .5) * 14;
      heroBg.style.transform = `scale(1.08) translate(${x}px,${y}px)`;
    });
    window.addEventListener('scroll', () => {
      heroBg.style.backgroundPosition = `center ${window.scrollY * .3}px`;
    }, {passive:true});
  }

  // Reviews slider
  const track = document.getElementById('reviewTrack');
  const dotsWrap = document.getElementById('reviewDots');
  if(track && dotsWrap){
    const cards = track.children.length;
    let i = 0;
    for(let k=0;k<cards;k++){
      const b = document.createElement('button');
      if(k===0) b.classList.add('active');
      b.addEventListener('click', () => go(k));
      dotsWrap.appendChild(b);
    }
    const go = (n) => {
      i = n;
      track.style.transform = `translateX(-${i*100}%)`;
      dotsWrap.querySelectorAll('button').forEach((b,idx) => b.classList.toggle('active', idx===i));
    };
    setInterval(() => go((i+1)%cards), 5000);
  }
})();
