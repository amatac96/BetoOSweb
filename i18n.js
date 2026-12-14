// BetoOS web — English / Spanish switch.
// The English text lives in index.html; this file holds the Spanish version.
// The terminal screens stay in English because BetoOS itself is in English.
(function () {
  var ES = {
    "strip": "⚠ BetoOS está en <strong>beta</strong> (1.0.0-beta.1). Pruébalo en una computadora de repuesto o en una máquina virtual, no en algo que no puedas borrar.",
    "nav.what": "Qué es", "nav.look": "Pantallas", "nav.inside": "Qué trae", "nav.compare": "Diferencias",
    "nav.install": "Instalar", "nav.license": "Licencia", "nav.download": "Descargar",

    "hero.h1": "Un sistema de servidor limpio. Nada extra.",
    "hero.lead": "BetoOS es un servidor Linux solo de consola, construido sobre Debian 13 “Trixie”. Se instala en unos minutos, arranca con SSH y firewall listos, y deja el resto de la máquina para lo que de verdad quieres correr.",
    "hero.dl": "↓ Descargar Beta 1 (ISO, 1.0 GB)",
    "hero.see": "Ver cómo se ve",

    "what.k": "// qué es",
    "what.h": "Una base pequeña y honesta para un servidor en casa",
    "what.sub": "BetoOS nació como el sistema operativo de un servidor de homelab: una Dell OptiPlex con i3, 8 GB de RAM y un SSD de 128 GB. La idea es simple: tomar Debian, quitarle las dudas y entregar solo lo que un servidor sin pantalla necesita desde el primer día.",
    "what.c1h": "Solo consola",
    "what.c1": "Sin escritorio, sin snap, sin servicios extra corriendo de fondo. Tienes una pantalla de login, SSH y un resumen ordenado de tu servidor.",
    "what.c2h": "Se instala solo",
    "what.c2": "El instalador solo pregunta tu teclado, el nombre del equipo, un usuario, una contraseña y qué disco usar. Las particiones, los paquetes y los repositorios ya están decididos.",
    "what.c3h": "Debian por dentro",
    "what.c3": "Todos los paquetes vienen de Debian 13. Las actualizaciones de seguridad llegan solas desde Debian; las de BetoOS, desde su propio repositorio firmado.",

    "look.k": "// cómo se ve",
    "look.h": "Pantallas",
    "look.sub": "BetoOS no tiene gráficos, así que estas son sus pantallas reales en texto. El banner es verde en la consola. Las pantallas están en inglés porque el sistema está en inglés.",
    "look.t1": "tty1 — pantalla de inicio de sesión",
    "look.t2": "alberto@betoos: ~ — beto status (aparece cada vez que entras)",

    "in.k": "// qué trae",
    "in.h": "Todo lo que viene instalado, y por qué",
    "in.sub": "El sistema completo son unos 300 paquetes. Estos son los que BetoOS eligió a propósito; el resto son sus dependencias. La lista completa se publica con cada versión.",
    "in.c1h": "Arranque y hardware",
    "in.c1": "<li>Linux 6.12 (kernel de Debian 13)</li><li>shim y GRUB firmados para Secure Boot</li><li>Microcódigo Intel, firmware de red Realtek</li><li>systemd, LVM</li>",
    "in.c2h": "Acceso remoto y seguridad",
    "in.c2": "<li>Servidor OpenSSH</li><li>sudo</li><li>Firewall ufw (SSH siempre permitido)</li><li>Actualizaciones de seguridad de Debian automáticas</li>",
    "in.c3h": "Herramientas de diario",
    "in.c4h": "Disco (automático)",
    "in.c4": "<li><code>EFI</code> 512 MB</li><li><code>/boot</code> 1 GB</li><li>Grupo LVM <code>betoos-vg</code>: 4 GB de swap y el resto para <code>/</code></li>",
    "in.c5h": "Actualizaciones",
    "in.c5": "<li>Los parches de seguridad de Debian se instalan solos cada día (sin reinicios automáticos)</li><li>Todo lo demás, incluido BetoOS: <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code></li><li>Los paquetes de BetoOS están firmados y vienen de <a href=\"https://amatac96.github.io/betoos-apt/\">su propio repositorio APT</a></li>",

    "for.k": "// para qué sirve",
    "for.h": "Hecho para un homelab",
    "for.sub": "Úsalo como punto de partida limpio para una máquina que vive en un rincón y a la que entras por SSH.",
    "for.c1h": "Bases de datos",
    "for.c1": "BetoOS es la base para un servidor PostgreSQL. El soporte para <a href=\"https://amatac96.github.io/AzulDBweb/\">AzulDB</a> está planeado para BetoOS 1.1.",
    "for.c2h": "Tus propios servicios",
    "for.c2": "Carpetas compartidas, respaldos, apps web pequeñas, domótica: instala solo lo que necesites sobre una base que sabes que está limpia.",
    "for.c3h": "Aprender",
    "for.c3": "Un servidor Debian real, sin estorbos, ideal para aprender a administrar Linux en una PC vieja.",

    "cmp.k": "// diferencias",
    "cmp.h": "BetoOS vs. instalar Debian o Ubuntu Server normal",
    "cmp.table": "<tr><th></th><th>BetoOS</th><th>Debian 13 netinst</th><th>Ubuntu Server</th></tr>" +
      "<tr><td>Preguntas del instalador</td><td>Teclado, nombre del equipo, usuario, contraseña, disco</td><td>Muchas (espejo, tareas, particiones…)</td><td>Varias (red, almacenamiento, snaps…)</td></tr>" +
      "<tr><td>Particiones</td><td>Ya decididas (LVM)</td><td>Tú eliges</td><td>Tú eliges</td></tr>" +
      "<tr><td>SSH desde el primer arranque</td><td class=\"yes\">Sí</td><td>Si lo marcas</td><td>Si lo marcas</td></tr>" +
      "<tr><td>Firewall</td><td class=\"yes\">ufw instalado, una pregunta para encenderlo</td><td class=\"no\">No viene</td><td>ufw instalado, apagado</td></tr>" +
      "<tr><td>Parches de seguridad automáticos</td><td class=\"yes\">Sí, solo seguridad de Debian</td><td class=\"no\">No</td><td class=\"yes\">Sí</td></tr>" +
      "<tr><td>Resumen del servidor al entrar</td><td class=\"yes\">Sí (<code>beto status</code>)</td><td class=\"no\">No</td><td>Sí (motd)</td></tr>" +
      "<tr><td>Snap / cloud-init</td><td class=\"no\">No</td><td class=\"no\">No</td><td>Sí</td></tr>" +
      "<tr><td>Hardware compatible</td><td>Probado en una PC y máquinas virtuales</td><td class=\"yes\">Muchísimo</td><td class=\"yes\">Muchísimo</td></tr>" +
      "<tr><td>Madurez</td><td class=\"a\">Beta, un solo desarrollador</td><td class=\"yes\">Estable</td><td class=\"yes\">Estable, LTS</td></tr>",
    "cmp.cap": "Si necesitas compatibilidad con mucho hardware o una garantía, usa Debian o Ubuntu. BetoOS es para quien le gusta Debian y lo quiere listo para usar.",

    "dl.k": "// descargar",
    "dl.h": "Descargar BetoOS 1.0.0-beta.1",
    "dl.warn": "<strong>⚠ Esta es la Beta 1.</strong> Todo lo planeado para la versión 1.0 ya está hecho y se instaló en hardware real, pero todavía se está probando. <strong>La instalación borra todo el disco</strong>, sin pedir otra confirmación. Pruébalo en una máquina virtual o en una computadora sin nada importante.",
    "dl.notes": "Notas de la versión",
    "dl.pkgs": "Lista de paquetes",
    "dl.copy": "copiar",
    "dl.meta": "1.0 GB · amd64 · base Debian 13 · Kernel 6.12",

    "inst.k": "// instalar",
    "inst.h": "Requisitos e instalación",
    "inst.c1h": "Necesitas",
    "inst.c1": "<li>Una PC Intel o AMD de 64 bits que arranque en modo UEFI</li><li>2 GB de RAM o más (8 GB recomendado)</li><li>Un disco de 20 GB o más (se va a borrar)</li><li>Internet por cable durante la instalación</li><li>Una USB de 2 GB o más (también se va a borrar)</li>",
    "inst.c2h": "Probado en",
    "inst.c2": "<li>Dell OptiPlex 3060 (i3 8.ª gen, 8 GB, SSD SATA)</li><li>QEMU/KVM con UEFI y Secure Boot activado</li><li>VirtualBox 7.2 (activa “Habilitar EFI” en la configuración de la VM)</li>",
    "inst.s1h": "1. Descarga y revisa la ISO",
    "inst.s1": "Descarga la ISO con el botón de arriba. Para revisarla en Windows, abre PowerShell en tu carpeta de Descargas y corre <code>Get-FileHash .\\betoos-1.0.0-beta.1-amd64.hybrid.iso</code>. El resultado debe ser igual al SHA-256 de arriba.",
    "inst.s2h": "2. Grábala en una USB con Rufus (Windows)",
    "inst.s2": "<li>Descarga <a href=\"https://rufus.ie/\">Rufus</a> y ábrelo. Conecta la USB.</li>" +
      "<li><b>Dispositivo</b>: elige tu USB. Revisa que sea la correcta: se borrará todo lo que tenga.</li>" +
      "<li><b>Elección de arranque</b>: da clic en <b>SELECCIONAR</b> y elige <code>betoos-1.0.0-beta.1-amd64.hybrid.iso</code>.</li>" +
      "<li>Deja todo lo demás como lo pone Rufus (esquema de partición, sistema de destino, sistema de archivos). En modo DD Rufus no usa esas opciones.</li>" +
      "<li>Da clic en <b>EMPEZAR</b>. <b>Hasta ese momento</b> Rufus muestra una ventana que dice <i>“Se ha detectado una imagen ISOHybrid”</i>. Elige <b>Escribir en modo Imagen DD</b> y da clic en <b>OK</b>.</li>" +
      "<li>Rufus avisa que se borrarán todos los datos de la USB. Da clic en <b>OK</b> y espera a que la barra diga <b>PREPARADO</b>.</li>" +
      "<li>Si después Windows dice que hay que “formatear” la USB, da clic en <b>Cancelar</b>. Es normal: Windows no sabe leer una USB de Linux.</li>",
    "inst.s2linux": "En Linux o macOS, en lugar de Rufus: <code>sudo dd if=betoos-1.0.0-beta.1-amd64.hybrid.iso of=/dev/sdX bs=4M status=progress</code> (cambia <code>/dev/sdX</code> por tu USB).",
    "inst.s3h": "3. Prepara la computadora",
    "inst.s3": "<li>Entra a la configuración de la BIOS/UEFI (en Dell, presiona <b>F2</b> al encender).</li>" +
      "<li>Pon <b>SATA Operation</b> en <b>AHCI</b> (no RAID); si no, el instalador no ve el disco.</li>" +
      "<li>Modo de arranque: <b>UEFI</b>. Secure Boot puede quedarse activado.</li>" +
      "<li>Conecta el cable de red.</li>",
    "inst.s4h": "4. Instala",
    "inst.s4": "<li>Arranca desde la USB (en Dell, presiona <b>F12</b> al encender y elige la USB en la sección UEFI).</li>" +
      "<li>En el menú de BetoOS elige <b>Install BetoOS</b>.</li>" +
      "<li>Elige tu teclado, el nombre del equipo, tu nombre, usuario y contraseña, y el disco. Lo demás tarda unos 5–10 minutos.</li>" +
      "<li>Cuando termine, quita la USB. La computadora reinicia ya en BetoOS.</li>" +
      "<li>Entra con tu usuario y corre <code>sudo beto setup</code> para poner la zona horaria, ver tu IP y encender el firewall.</li>",

    "lic.k": "// licencia",
    "lic.h": "Licencia y código fuente",
    "lic.p1": "Lo propio de BetoOS (el comando <code>beto</code>, el paquete <code>betoos-base</code> y la configuración de construcción) se publica bajo la <a href=\"https://www.gnu.org/licenses/gpl-3.0.html\">Licencia Pública General de GNU v3.0</a>. Puedes usarlo, estudiarlo, compartirlo y modificarlo.",
    "lic.p2": "La ISO también contiene muchos paquetes de Debian, cada uno con su propia licencia de software libre (GPL, LGPL, MIT, BSD y otras). Sus licencias están en <code>/usr/share/doc/*/copyright</code> en cualquier sistema instalado.",
    "lic.p3": "<b>Código fuente.</b> El código de cada paquete de Debian de esta versión está en <a href=\"https://sources.debian.org/\">sources.debian.org</a> y <a href=\"https://snapshot.debian.org/\">snapshot.debian.org</a>, con las versiones exactas de la <a href=\"https://github.com/amatac96/BetoOSweb/releases/download/v1.0.0-beta.1/betoos-1.0.0-beta.1-amd64.packages.txt\">lista de paquetes</a>. Durante al menos tres años después de esta versión, también puedes pedir una copia del código fuente completo correspondiente <a href=\"https://github.com/amatac96/BetoOSweb/issues\">abriendo un issue</a>.",
    "lic.p4": "Se ofrece “tal cual”, sin garantía de ningún tipo. Consulta la licencia para más detalles.",

    "foot.1": "BetoOS lo hace <a href=\"https://amatac96.github.io/\">Alberto</a>. Preguntas y reportes de errores: <a href=\"https://github.com/amatac96/BetoOSweb/issues\">GitHub issues</a>.",
    "foot.2": "BetoOS está construido sobre Debian, pero no está afiliado ni respaldado por el Proyecto Debian. Debian es una marca registrada de Software in the Public Interest, Inc."
  };

  var META = {
    en: { title: document.title, desc: document.querySelector('meta[name="description"]').content },
    es: { title: "BetoOS — un sistema de servidor limpio, solo consola, sobre Debian 13",
          desc: "BetoOS es un sistema Linux de servidor, limpio y solo de consola, construido sobre Debian 13 Trixie para un homelab. Ya en beta pública: 1.0.0-beta.1." }
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var EN = {};
  nodes.forEach(function (n) { EN[n.dataset.i18n] = n.innerHTML; });
  var current = "en";

  function apply(lang) {
    current = lang;
    var dict = lang === "es" ? ES : EN;
    nodes.forEach(function (n) {
      var k = n.dataset.i18n;
      if (dict[k] !== undefined) n.innerHTML = dict[k];
    });
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    document.querySelector('meta[name="description"]').content = META[lang].desc;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });
    try { localStorage.setItem("betoos-lang", lang); } catch (e) {}
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.dataset.lang); });
  });

  var saved = null;
  try { saved = localStorage.getItem("betoos-lang"); } catch (e) {}
  var browser = (navigator.language || "en").toLowerCase().indexOf("es") === 0 ? "es" : "en";
  apply(saved === "es" || saved === "en" ? saved : browser);

  // Copy button for the SHA-256
  document.querySelectorAll(".copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = document.getElementById(b.dataset.copy).textContent.trim();
      navigator.clipboard.writeText(t).then(function () {
        b.textContent = current === "es" ? "copiado" : "copied";
        setTimeout(function () { b.textContent = current === "es" ? ES["dl.copy"] : EN["dl.copy"]; }, 1500);
      });
    });
  });
})();
