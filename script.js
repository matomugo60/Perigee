const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger);

/* 1. Intro: counter, curtain lift, headline rise (the one orchestrated moment) */
const n = { v: 0 };
gsap.timeline()
  .to(n, { v: 100, duration: calm ? .1 : 1.8, ease: 'power2.inOut', onUpdate: () => $('#count').textContent = Math.round(n.v) })
  .to('.loader', { yPercent: -100, duration: 1, ease: 'expo.inOut' })
  .from('.w i', { yPercent: 110, duration: 1.3, stagger: .12, ease: 'expo.out' }, '-=.5')
  .from('.hero>:not(h1)', { y: 30, opacity: 0, stagger: .12, duration: 1 }, '-=.9')
  .from('nav', { opacity: 0 }, '<');

/* 2. Statement lights up word by word as you scroll */
const big = $('.big');
big.innerHTML = big.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
gsap.fromTo('.big span', { opacity: .15 }, {
  opacity: 1, stagger: .2, ease: 'none',
  scrollTrigger: { trigger: big, start: 'top 75%', end: 'bottom 45%', scrub: true }
});

/* 3. Section pins and the windows slide past horizontally */
const track = $('.track');
gsap.to(track, {
  x: () => -(track.scrollWidth - innerWidth), ease: 'none',
  scrollTrigger: { trigger: '.trips', pin: true, scrub: 1, end: () => '+=' + track.scrollWidth, invalidateOnRefresh: true }
});

/* 4. Cursor ring + 3D tilt on the windows */
const cur = $('.cur');
let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
$$('a,.card').forEach(el => {
  el.addEventListener('mouseenter', () => cur.classList.add('big'));
  el.addEventListener('mouseleave', () => cur.classList.remove('big'));
});
$$('.card').forEach(c => {
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 18 + 'deg');
    c.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 18 + 'deg');
  });
  c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
});

/* 5. Three.js: a living wireframe planet + starfield */
const R = new THREE.WebGLRenderer({ canvas: $('#bg'), antialias: true, alpha: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2));
const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(60, 1, .1, 100);
C.position.z = 5;

const orb = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.5, 12),
  new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 } }, wireframe: true, transparent: true, blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float t; varying vec3 n; varying float d;
      void main(){
        n = normalize(normalMatrix * normal);
        d = sin(position.x*3.+t) * sin(position.y*3.+t*1.3) * sin(position.z*3.+t*.7);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal*d*.2, 1.);
      }`,
    fragmentShader: `
      varying vec3 n; varying float d;
      void main(){
        float f = pow(1. - abs(n.z), 2.);
        vec3 c = mix(vec3(.36,.24,.96), vec3(1.,.42,.29), smoothstep(-.4,.5,d));
        c = mix(c, vec3(.56,.83,1.), f);
        gl_FragColor = vec4(c * (.5 + f*1.4), .6);
      }`
  })
);
S.add(orb);

const pos = new Float32Array(2500 * 3).map(() => (Math.random() - .5) * 40);
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const stars = new THREE.Points(geo, new THREE.PointsMaterial({ size: .04, color: 0xf4efe6, transparent: true, opacity: .8 }));
S.add(stars);

const resize = () => { R.setSize(innerWidth, innerHeight); C.aspect = innerWidth / innerHeight; C.updateProjectionMatrix(); };
resize(); addEventListener('resize', resize);

const clock = new THREE.Clock();
let sy = 0, px = 0, py = 0;
(function loop() {
  const t = calm ? 0 : clock.getElapsedTime();
  cx += (mx - cx) * .12; cy += (my - cy) * .12;
  cur.style.transform = `translate(${cx}px,${cy}px)`;
  px += ((mx / innerWidth - .5) - px) * .05;
  py += ((my / innerHeight - .5) - py) * .05;
  sy += (scrollY - sy) * .08;

  orb.material.uniforms.t.value = t;
  orb.rotation.set(py * .8 + sy * .0008, t * .15 + px * 1.2, 0);
  orb.position.set(Math.cos(sy * .0012) * 2.2, Math.sin(sy * .0008) * .8, 0);
  orb.scale.setScalar(innerWidth < 700 ? .7 : 1 + Math.sin(sy * .002) * .3);
  stars.rotation.set(sy * .0003, t * .01 + px * .1, 0);

  R.render(S, C);
  requestAnimationFrame(loop);
})();