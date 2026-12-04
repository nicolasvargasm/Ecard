// ===== Edita aquí tus proyectos =====
// repo: link del repositorio en GitHub
// live: link del proyecto publicado (GitHub Pages). Se publica en https://nicolasvargasm.github.io/NOMBRE-DEL-REPO/
const U = 'https://github.com/nicolasvargasm/';
const L = 'https://nicolasvargasm.github.io/';
const proyectos = [
  // Zyra: la app ya está publicada. Falta el link de su repo en GitHub: cámbialo en "repo".
  { nombre: 'Zyra',                   desc: 'Bienestar emocional con IA.',        repo: 'https://github.com/nicolasvargasm', live: 'https://zyra.juandiaz200811.workers.dev/' },
  { nombre: 'Mi Portafolio Personal', desc: 'Hoja de vida y proyectos.',          repo: U + 'Mi-Portafolio-Personal',        live: L + 'Mi-Portafolio-Personal/' },
  { nombre: 'Aprendiendo CSS',        desc: 'Práctica de estilos y diseños web.', repo: U + 'Aprendiendo-CSS',               live: L + 'Aprendiendo-CSS/' },
  { nombre: 'Bootstrap',              desc: 'Diseño responsivo con Bootstrap.',   repo: U + 'Bootstrap2',                    live: L + 'Bootstrap2/' },
  { nombre: 'Calculadora de Envíos',  desc: 'Calculadora para cotizar envíos.',   repo: U + 'calculadora-envios',            live: L + 'calculadora-envios/' }
];

const lista = document.getElementById('lista');
proyectos.forEach((p, i) => {
  const li = document.createElement('li'); li.className = 'p';
  const num = document.createElement('div'); num.className = 'n'; num.textContent = i + 1;
  const t = document.createElement('div'); t.className = 't';
  const b = document.createElement('b'); b.textContent = p.nombre;
  const s = document.createElement('span'); s.textContent = p.desc;
  t.append(b, s);
  const acts = document.createElement('div'); acts.className = 'acts';
  const boton = (txt, href, cls) => {
    const a = document.createElement('a');
    a.className = 'btn sm ' + cls; a.textContent = txt; a.href = href;
    a.target = '_blank'; a.rel = 'noopener'; return a;
  };
  acts.append(boton('Repo', p.repo, 'repo'));
  if (p.live) acts.append(boton('Live', p.live, 'live'));
  li.append(num, t, acts); lista.append(li);
});
