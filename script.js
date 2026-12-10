document.addEventListener("DOMContentLoaded", () => {
  // --- PORTADA INTERACTIVA ---
  const btnCorazon = document.getElementById("btn-corazon-portada");
  const rellenoCorazon = document.getElementById("relleno-corazon");
  const progresoCorazon = document.getElementById("progreso-corazon");
  const personajeIzq = document.getElementById("personaje-izq");
  const personajeDer = document.getElementById("personaje-der");
  const revelacionPortada = document.getElementById("revelacion-portada");
  const btnAbrirRegalo = document.getElementById("btn-abrir-regalo");
  const portadaRegalo = document.getElementById("portada-regalo");
  const contenidoPrincipal = document.getElementById("contenido-principal");

  const toquesMeta = 5;
  let toquesActuales = 0;

  // Asegura que al cargar solo se vea la portada
  if (contenidoPrincipal) {
    contenidoPrincipal.classList.add("pantalla-oculta");
  }
  if (revelacionPortada) {
    revelacionPortada.classList.add("pantalla-oculta");
  }

  // --- REGRESO DIRECTO A LA PARTE PRINCIPAL DESDE CARTA.HTML ---
  function mostrarContenidoPrincipalDesdeHash() {
    if (window.location.hash !== "#contenido-principal") return;

    if (portadaRegalo) {
      portadaRegalo.classList.add("pantalla-oculta");
      portadaRegalo.hidden = true;
    }

    if (revelacionPortada) {
      revelacionPortada.classList.add("pantalla-oculta");
    }

    if (contenidoPrincipal) {
      contenidoPrincipal.classList.remove("pantalla-oculta");
      contenidoPrincipal.hidden = false;
      requestAnimationFrame(() => {
        contenidoPrincipal.scrollIntoView({ behavior: "instant" });
      });
    }
  }

  mostrarContenidoPrincipalDesdeHash();
  window.addEventListener("hashchange", mostrarContenidoPrincipalDesdeHash);

  if (btnCorazon && rellenoCorazon && progresoCorazon) {
    btnCorazon.addEventListener("click", () => {
      if (toquesActuales >= toquesMeta) return;

      toquesActuales++;
      const avance = toquesActuales / toquesMeta;
      rellenoCorazon.style.transform = `scaleY(${avance})`;
      progresoCorazon.textContent = `${toquesActuales} / ${toquesMeta}`;

      // Acerca ambos personajes hacia el centro con un pequeño salto alternado
      const desplazamiento = avance * 95;
      const salto = toquesActuales % 2 === 0 ? -5 : 5;

      if (personajeIzq) {
        personajeIzq.style.transform = `translate(${desplazamiento}px, ${salto}px)`;
      }
      if (personajeDer) {
        personajeDer.style.transform = `translate(${-desplazamiento}px, ${-salto}px)`;
      }

      if (toquesActuales === toquesMeta) {
        if (personajeIzq) {
          personajeIzq.style.transform = `translate(78px, 0px) scale(1.08)`;
          personajeIzq.classList.add("juntos");
        }
        if (personajeDer) {
          personajeDer.style.transform = `translate(-78px, 0px) scale(1.08)`;
          personajeDer.classList.add("juntos");
        }
        if (revelacionPortada) {
          revelacionPortada.classList.remove("pantalla-oculta");
        }
        progresoCorazon.textContent = "Listo";
      }
    });
  }

  if (btnAbrirRegalo && portadaRegalo && contenidoPrincipal) {
    btnAbrirRegalo.addEventListener("click", () => {
      portadaRegalo.classList.add("pantalla-oculta");
      contenidoPrincipal.classList.remove("pantalla-oculta");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // --- PLANO CÓSMICO GIRATORIO DE IDIOMAS ---
  const btnAbrirUniverso = document.getElementById("btn-abrir-universo");
  const btnCerrarUniverso = document.getElementById("btn-cerrar-universo");
  const cabeceraCerrado = document.getElementById("cabecera-universo-cerrado");
  const planoUniverso = document.getElementById("plano-universo");
  const astrolabio = document.getElementById("astrolabio");
  const ruedaIdiomas = document.getElementById("rueda-idiomas");
  const nombreActivoEl = document.getElementById("idioma-seleccionado-nombre");
  const fraseActivoEl = document.getElementById("idioma-seleccionado-frase");

  const idiomasCosmos = [
    { frase: "Eu te amo", nombre: "Portugués" },
    { frase: "사랑해", nombre: "Coreano" },
    { frase: "Te amo", nombre: "Español" },
    { frase: "I love you", nombre: "Inglés" },
    { frase: "Je t'aime", nombre: "Francés" },
    { frase: "Ti amo", nombre: "Italiano" },
    { frase: "Ich liebe dich", nombre: "Alemán" },
    { frase: "사랑해", nombre: "Coreano" },
    { frase: "愛してる", nombre: "Japonés" },
    { frase: "我爱你", nombre: "Chino mandarín" },
    { frase: "Seni seviyorum", nombre: "Turco" },
    { frase: "Σ' αγαπώ", nombre: "Griego" },
  ];

  let anguloActual = 0;
  let arrastrando = false;
  let anguloInicioPointer = 0;
  let anguloInicialRueda = 0;
  let nodosCreados = [];

  function normalizarAngulo360(deg) {
    return ((deg % 360) + 360) % 360;
  }

  function construirRueda() {
    if (!ruedaIdiomas || !astrolabio) return;
    ruedaIdiomas.innerHTML = "";
    nodosCreados = [];

    const total = idiomasCosmos.length;
    const tamano = astrolabio.clientWidth || 340;
    const radio = Math.max(105, tamano * 0.44);

    idiomasCosmos.forEach((item, index) => {
      const anguloDeg = normalizarAngulo360((360 / total) * index);
      const anguloRad = ((anguloDeg - 90) * Math.PI) / 180;
      const x = Math.cos(anguloRad) * radio;
      const y = Math.sin(anguloRad) * radio;

      const nodo = document.createElement("button");
      nodo.type = "button";
      nodo.className = "nodo-idioma";
      nodo.textContent = item.frase;
      nodo.setAttribute("aria-label", `${item.nombre}: ${item.frase}`);
      nodo.style.marginLeft = `${x}px`;
      nodo.style.marginTop = `${y}px`;
      nodo.dataset.anguloBase = String(anguloDeg);
      nodo.style.transform = `translate(-50%, -50%)`;

      nodo.addEventListener("click", (e) => {
        e.stopPropagation();
        anguloActual = -anguloDeg;
        actualizarRotacion();
      });

      ruedaIdiomas.appendChild(nodo);
      nodosCreados.push({ el: nodo, anguloDeg, item });
    });

    actualizarRotacion();
  }

  function actualizarRotacion() {
    if (!ruedaIdiomas) return;
    ruedaIdiomas.style.transform = `rotate(${anguloActual}deg)`;

    const total = nodosCreados.length;
    if (!total) return;

    const rotNorm = normalizarAngulo360(anguloActual);
    const anguloArriba = normalizarAngulo360(360 - rotNorm);
    const paso = 360 / total;
    const indiceCercano = Math.round(anguloArriba / paso) % total;

    nodosCreados.forEach((n, idx) => {
      n.el.style.transform = `translate(-50%, -50%) rotate(${-anguloActual}deg)`;
      n.el.classList.toggle("activo", idx === indiceCercano);
    });

    const seleccionado = nodosCreados[indiceCercano]?.item;
    if (seleccionado && nombreActivoEl && fraseActivoEl) {
      nombreActivoEl.textContent = seleccionado.nombre;
      fraseActivoEl.textContent = seleccionado.frase;
    }
  }

  function obtenerAnguloDesdeCentro(clientX, clientY) {
    const rect = astrolabio.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  }

  if (btnAbrirUniverso && planoUniverso) {
    btnAbrirUniverso.addEventListener("click", () => {
      planoUniverso.hidden = false;
      if (cabeceraCerrado) cabeceraCerrado.hidden = true;
      construirRueda();
    });
  }

  if (btnCerrarUniverso && planoUniverso) {
    btnCerrarUniverso.addEventListener("click", () => {
      planoUniverso.hidden = true;
      if (cabeceraCerrado) cabeceraCerrado.hidden = false;
    });
  }

  if (astrolabio) {
    astrolabio.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".nodo-idioma")) return;
      arrastrando = true;
      astrolabio.setPointerCapture(e.pointerId);
      anguloInicioPointer = obtenerAnguloDesdeCentro(e.clientX, e.clientY);
      anguloInicialRueda = anguloActual;
    });

    astrolabio.addEventListener("pointermove", (e) => {
      if (!arrastrando) return;
      const anguloActualPointer = obtenerAnguloDesdeCentro(e.clientX, e.clientY);
      anguloActual = anguloInicialRueda + (anguloActualPointer - anguloInicioPointer);
      actualizarRotacion();
    });

    const terminarArrastre = () => {
      arrastrando = false;
    };

    astrolabio.addEventListener("pointerup", terminarArrastre);
    astrolabio.addEventListener("pointercancel", terminarArrastre);
  }

  // --- GALERÍA ---
  const btnToggleFotos = document.getElementById("btn-toggle-fotos");
  const panelFotos = document.getElementById("panel-fotos");
  if (btnToggleFotos && panelFotos) {
    btnToggleFotos.addEventListener("click", () => {
      const oculto = panelFotos.hidden;
      panelFotos.hidden = !oculto;
      btnToggleFotos.textContent = oculto ? "Ocultar fotos" : "Ver fotos";
    });
  }

  document.querySelectorAll(".foto-recuerdo").forEach((img) => {
    img.addEventListener("click", () => {
      img.classList.toggle("zoom");
    });
  });

  // --- "ÁBRELO CUANDO..." ---
  const textoNota = document.getElementById("texto-nota");
  document.querySelectorAll(".btn-nota").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (textoNota) {
        textoNota.textContent = btn.dataset.nota || "";
      }
    });
  });

  // --- COSAS QUE ME ENCANTAN DE TI ---
  const btnSiguienteEncanta = document.getElementById("btn-siguiente-encanta");
  const etiquetaEncanta = document.getElementById("etiqueta-encanta");
  const textoEncanta = document.getElementById("texto-encanta");

  const palabraClaveEncanta = "Razón";

  const cosasQueMeEncantan = [
    "Me gusta que seas tan sincera y comprensible todo el tiempo.",
    "Me encanta cómo eres conmigo, porque actúas tal y como eres y amo eso de ti.",
    "Amo tu risa y tus locuras; siento que a tu lado todos los días son muy bonitos. Así que no cambies mi niña, eres increíble.",
    "Te amo y a la vez te admiro por la mujer que eres. Sé que todas tus metas se cumplirán; eres única y especial corazón.",
    "De verdad me fascina cómo eres y lo especial que resultas. Créeme que puedo seguir hablando de todo lo que me gusta de ti, y te lo estaré recordando siempre, mi niña. Te amo."
  ];

  let indiceEncanta = -1;

  if (btnSiguienteEncanta && etiquetaEncanta && textoEncanta) {
    btnSiguienteEncanta.addEventListener("click", () => {
      indiceEncanta = (indiceEncanta + 1) % cosasQueMeEncantan.length;
      etiquetaEncanta.textContent = `${palabraClaveEncanta} ${indiceEncanta + 1} de ${cosasQueMeEncantan.length}`;
      textoEncanta.textContent = cosasQueMeEncantan[indiceEncanta];
      btnSiguienteEncanta.textContent = `Ver otra ${palabraClaveEncanta.toLowerCase()}`;
    });
  }

  // --- ÁRBOL DE CORAZONES + EFECTO MÁQUINA DE ESCRIBIR ---
  const btnIniciarArbol = document.getElementById("btn-iniciar-arbol");
  const btnRepetirArbol = document.getElementById("btn-repetir-arbol");
  const tarjetaArbol = document.getElementById("tarjeta-arbol");
  const textoMaquinaEl = document.getElementById("texto-maquina");
  const canvasArbol = document.getElementById("canvas-arbol");

  const mensajeArbol =
    "Para alguien muy especial:\n\n" +
    "Si pudiera elegir un lugar tranquilo, siempre sería coincidir contigo.\n" +
    "Gracias por cada momento compartido y por hacer los días más bonitos.";

  let timerEscritura = null;
  let frameArbol = null;

  function dibujarCorazon(ctx, x, y, tamano, rotacion, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rotacion);
    ctx.fillStyle = color;

    ctx.beginPath();
    const s = tamano;
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s * 0.5, -s * 0.35, -s * 1.1, s * 0.25, 0, s * 1.05);
    ctx.bezierCurveTo(s * 1.1, s * 0.25, s * 0.5, -s * 0.35, 0, s * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function ejecutarAnimacionArbol() {
    if (!canvasArbol) return;
    const ctx = canvasArbol.getContext("2d");
    if (!ctx) return;

    if (frameArbol) cancelAnimationFrame(frameArbol);
    if (timerEscritura) clearTimeout(timerEscritura);

    const w = canvasArbol.width;
    const h = canvasArbol.height;
    const colores = [
      "#ff3b6b",
      "#ff7597",
      "#ffb3c6",
      "#ffd166",
      "#ff9e00",
      "#ff5d8f",
      "#e056fd",
      "#ff85a1"
    ];

    const puntosCopa = [];
    const totalHojas = 2000;
    const cx = w * 0.54;
    const cy = h * 0.37;
    const escala = 7.6;

    for (let i = 0; i < totalHojas; i++) {
      const t = Math.random() * Math.PI * 2;
      const r = i % 5 === 0 ? 0.85 + Math.random() * 0.15 : Math.sqrt(Math.random());
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );

      puntosCopa.push({
        x: cx + hx * escala * r,
        y: cy + hy * escala * r,
        tamano: 4 + Math.random() * 5.2,
        rotacion: (Math.random() - 0.5) * 1.2,
        color: colores[i % colores.length],
        delay: 900 + i * 6,
        crecimiento: 0
      });
    }

    const caidos = Array.from({ length: 16 }, (_, idx) => ({
      x: cx + (Math.random() - 0.5) * 110,
      y: cy + (Math.random() - 0.5) * 50,
      tamano: 4.5 + Math.random() * 3.5,
      velY: 0.5 + Math.random() * 0.5,
      velX: -0.25 - Math.random() * 0.3,
      rot: Math.random() * Math.PI,
      color: colores[idx % colores.length]
    }));

    const inicio = performance.now();
    let alturaTronco = 0;

    if (textoMaquinaEl) {
      textoMaquinaEl.textContent = "";
      textoMaquinaEl.classList.add("cursor-escribiendo");
      let indiceLetra = 0;

      const escribirSiguiente = () => {
        if (indiceLetra < mensajeArbol.length) {
          textoMaquinaEl.textContent += mensajeArbol[indiceLetra];
          indiceLetra++;
          timerEscritura = setTimeout(escribirSiguiente, 42);
        } else {
          textoMaquinaEl.classList.remove("cursor-escribiendo");
        }
      };

      timerEscritura = setTimeout(escribirSiguiente, 250);
    }

    function render(ahora) {
      const transcurrido = ahora - inicio;
      ctx.clearRect(0, 0, w, h);

      alturaTronco = Math.min(1, transcurrido / 1800);
      const baseY = h * 0.92;
      const topeTroncoY = baseY - 82 * alturaTronco;

      ctx.strokeStyle = "#1b8a7a";
      ctx.lineWidth = 10;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx, baseY);
      ctx.quadraticCurveTo(cx - 4, (baseY + topeTroncoY) / 2, cx, topeTroncoY);
      ctx.stroke();

      if (alturaTronco > 0.6) {
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, topeTroncoY + 12);
        ctx.quadraticCurveTo(cx - 26, topeTroncoY - 8, cx - 36, topeTroncoY - 22);
        ctx.moveTo(cx, topeTroncoY + 8);
        ctx.quadraticCurveTo(cx + 26, topeTroncoY - 10, cx + 38, topeTroncoY - 24);
        ctx.stroke();
      }

      puntosCopa.forEach((p) => {
        if (transcurrido >= p.delay) {
          p.crecimiento = Math.min(1, p.crecimiento + 0.1);
          dibujarCorazon(
            ctx,
            p.x,
            p.y,
            p.tamano * p.crecimiento,
            p.rotacion,
            p.color,
            p.crecimiento
          );
        }
      });

      if (transcurrido > 1800) {
        caidos.forEach((c) => {
          c.y += c.velY;
          c.x += c.velX;
          c.rot += 0.02;

          if (c.y > h * 0.92) {
            c.y = cy - 25 + Math.random() * 45;
            c.x = cx + (Math.random() - 0.5) * 95;
          }

          dibujarCorazon(ctx, c.x, c.y, c.tamano, c.rot, c.color, 0.88);
        });
      }

      frameArbol = requestAnimationFrame(render);
    }

    frameArbol = requestAnimationFrame(render);
  }

  if (btnIniciarArbol && tarjetaArbol) {
    btnIniciarArbol.addEventListener("click", () => {
      tarjetaArbol.hidden = false;
      btnIniciarArbol.hidden = true;
      ejecutarAnimacionArbol();
    });
  }

  if (btnRepetirArbol) {
    btnRepetirArbol.addEventListener("click", () => {
      ejecutarAnimacionArbol();
    });
  }
});