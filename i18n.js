// BetoOS web: English / Spanish switch.
// The English text lives in index.html; this file holds the Spanish version.
// The terminal screens stay in English because BetoOS itself is in English.
(function () {
  var ES = {
    "strip": "⚠ BetoOS está en <strong>beta</strong> (1.1.0-beta.1). Pruébalo en una computadora de repuesto o en una máquina virtual, no en algo que no puedas borrar.",
    "nav.what": "Qué es", "nav.look": "Pantallas", "nav.inside": "Qué trae", "nav.compare": "Diferencias",
    "nav.use": "Usar beto", "nav.install": "Instalar", "nav.license": "Licencia", "nav.download": "Descargar",

    "hero.h1": "Debian completo. Ligero. Hecho para homelabs.",
    "hero.lead": "BetoOS es un servidor Linux de consola, construido sobre Debian 13 “Trixie”. Se instala en unos minutos, arranca con SSH encendido, enciende su firewall con una sola pregunta en <code>beto setup</code> y deja el resto de la máquina para lo que de verdad quieres correr.",
    "hero.dl": "↓ Descargar la beta 1.1 (ISO, 1.0 GB)",
    "hero.new": "<span class=\"tag\">NUEVO EN 1.1</span> Respaldos que no pueden llenar tu disco, avisos a tu celular, <code>beto hardware</code> y <code>beto ports</code>. <a href=\"#use\">Mira cómo usarlos →</a>",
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
    "look.t1": "tty1: pantalla de inicio de sesión",
    "look.t2": "beto status (aparece cada vez que entras)",

    "use.k": "// usar beto",
    "use.h": "Cómo usar beto",
    "use.sub": "<code>beto</code> es el comando de BetoOS. Solo hace lo que Linux no hace ya en un paso; para todo lo demás se usan los comandos normales de Linux. Corre <code>beto help</code> para verlos todos.",
    "use.idx.upd": "actualizar",
    "use.st.h": "Ver tu servidor: <code>beto status</code>",
    "use.st": "Aparece cada vez que entras: IP, Tailscale (si lo instalaste), temperatura, memoria, disco, la salud del disco (SMART), el último respaldo, el firewall y las actualizaciones pendientes. Si una actualización necesita reiniciar, te lo dice.",
    "use.st.cmd": "<span class=\"d\">$</span> beto status\n<span class=\"d\">$</span> sudo beto status    <span class=\"d\"># además revisa la salud del disco en ese momento</span>",
    "use.hw.cmd": "<span class=\"d\">$</span> beto hardware\n<span class=\"d\">$</span> sudo beto hardware  <span class=\"d\"># + número de serie, ranuras de memoria, salud de discos</span>",
    "use.no.cmd": "<span class=\"d\">$</span> beto notify                          <span class=\"d\"># configuración y avisos</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify on summary          <span class=\"d\"># encender un aviso (u off para apagarlo)</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify set temp 75         <span class=\"d\"># límite de temperatura, °C</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify set disk 85         <span class=\"d\"># límite del disco, %</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify set summary 09:00   <span class=\"d\"># hora del resumen diario</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify set quiet 23:00-07:00   <span class=\"d\"># sin sonido de noche</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify off                 <span class=\"d\"># todo apagado (se guarda la configuración)</span>",
    "use.no.script": "#!/bin/bash\n<span class=\"d\"># /home/tu-usuario/revisar-pagina.sh</span>\n" +
      "if ! curl -fs --max-time 10 https://example.com &gt;/dev/null; then\n" +
      "    beto notify send \"Mi página no responde\" \"Página caída\"\nfi\n\n" +
      "<span class=\"d\"># crontab -e</span>\n*/10 * * * * /home/tu-usuario/revisar-pagina.sh",
    "use.bk.cmd": "<span class=\"d\">$</span> sudo beto backup                     <span class=\"d\"># configuración y último respaldo</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup run                 <span class=\"d\"># respaldar ahora</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup list                <span class=\"d\"># el más nuevo es el número 1</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup delete 3            <span class=\"d\"># borrar uno</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup clean --keep 2      <span class=\"d\"># dejar solo los 2 más nuevos</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup clean --older 30d   <span class=\"d\"># borrar los de más de 30 días</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup restore 1 etc/ssh   <span class=\"d\"># recuperar archivos</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup set keep 5          <span class=\"d\"># también: max 10G, free 15, time 02:30</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup off                 <span class=\"d\"># sin respaldo diario (tus respaldos se quedan)</span>",
    "use.up.cmd": "<span class=\"d\">$</span> sudo apt update &amp;&amp; sudo apt full-upgrade\n<span class=\"d\">$</span> sudo reboot          <span class=\"d\"># solo si beto status lo pide</span>",
    "use.su.h":"Primeros pasos: <code>sudo beto setup</code>",
    "use.su": "Córrelo una vez después de instalar (lo puedes repetir cuando quieras). Pone la zona horaria, muestra la IP y la MAC para reservarla en tu módem, ofrece encender el firewall y, si quieres, configura los avisos al celular y los respaldos. <b>Si solo presionas Enter, los dos quedan apagados.</b>",
    "use.hw.h": "Qué tiene la máquina: <code>beto hardware</code>",
    "use.hw": "Una pantalla con el modelo y el número de serie (el service tag en Dell), la BIOS, Secure Boot, el CPU y su temperatura, cada ranura de memoria (ocupada o vacía), cada disco con su salud, las tarjetas de red con su velocidad y los gráficos. Útil antes de comprar más RAM o un disco más grande.",
    "use.po.h": "Qué está abierto: <code>beto ports</code>",
    "use.po": "Qué programas están escuchando en la red y quién puede entrar. <b>LISTENS ON</b> dice si un programa responde solo en este servidor, en tu red de casa, solo en Tailscale o en todas las redes. <b>FROM HOME NETWORK</b> lo revisa contra las reglas del firewall: abierto (open) o bloqueado (blocked). “All networks” no es internet: tu módem solo deja entrar a internet si abres un puerto. Usa <code>sudo</code> para ver el nombre de cada programa y las reglas del firewall.",
    "use.no.h": "Avisos a tu celular: <code>beto notify</code>",
    "use.no": "BetoOS puede avisarle a tu celular cuando algo pasa, con <a href=\"https://ntfy.sh/\">ntfy</a>: una app gratis y de código abierto que no pide cuenta. Viene <b>apagado</b> hasta que tú lo enciendas.",
    "use.no.steps": "<li>Instala la app <b>ntfy</b> en tu celular (Google Play, F-Droid o App Store).</li>" +
      "<li>En el servidor corre <code>sudo beto notify setup</code>. Crea un tema secreto, como <code>betoos-k3j9x0w2m1p8q7zt</code>.</li>" +
      "<li>En la app toca <b>+</b> y suscríbete a ese tema.</li>" +
      "<li>Presiona Enter en el servidor: te llega una notificación de prueba. Listo.</li>",
    "use.no.how": "Revisa cada 15 minutos y <b>solo te avisa cuando algo cambia</b>, nunca repite el mismo aviso. Tú eliges qué avisos recibes:",
    "use.no.table": "<tr><th>Aviso</th><th>Cuándo</th><th>De fábrica</th></tr>" +
      "<tr><td>boot</td><td>El servidor arrancó (también después de un apagón)</td><td class=\"yes\">sí</td></tr>" +
      "<tr><td>disk-health</td><td>El disco está fallando (siempre suena)</td><td class=\"yes\">sí</td></tr>" +
      "<tr><td>temp</td><td>CPU a 80 °C o más</td><td class=\"yes\">sí</td></tr>" +
      "<tr><td>disk-full</td><td>Disco al 90 % o más</td><td class=\"yes\">sí</td></tr>" +
      "<tr><td>reboot</td><td>Una actualización pide reiniciar</td><td class=\"yes\">sí</td></tr>" +
      "<tr><td>services</td><td>Un servicio se detuvo con error</td><td class=\"yes\">sí</td></tr>" +
      "<tr><td>backup</td><td>Un respaldo falló, o su disco está casi lleno</td><td class=\"yes\">sí</td></tr>" +
      "<tr><td>updates</td><td>Hay actualizaciones esperando</td><td class=\"no\">no</td></tr>" +
      "<tr><td>summary</td><td>Un resumen diario del servidor</td><td class=\"no\">no</td></tr>",
    "use.no.own.h": "Tus propios avisos",
    "use.no.own": "Cualquier script te puede mandar un mensaje con <code>beto notify send \"mensaje\" \"título\"</code>. Por ejemplo, para saber cuando una página web deja de responder, guarda este script y córrelo cada 10 minutos con <code>crontab -e</code>:",
    "use.no.free": "ntfy.sh es gratis para uso normal; solo limita cuántos mensajes puede mandar una misma dirección al día, y BetoOS manda muy pocos. También puedes tener tu propio servidor ntfy: <code>sudo beto notify set server https://…</code>. No compartas tu tema: quien lo conozca puede leer tus avisos.",
    "use.bk.h": "Respaldos que no llenan tu disco: <code>beto backup</code>",
    "use.bk": "También viene <b>apagado</b> hasta que lo configures. Guarda <code>/etc</code>, <code>/home</code>, <code>/root</code>, la configuración de BetoOS y la lista de paquetes instalados en un solo archivo comprimido, en una memoria USB o disco externo (ext4, exFAT, FAT32 o NTFS). El disco solo se monta mientras se hace el respaldo.",
    "use.bk.steps": "<li>Conecta la memoria USB o el disco externo.</li>" +
      "<li>Corre <code>sudo beto backup setup</code> y elige el disco, cuántos respaldos guardar, el tamaño máximo y si se hace cada noche a las 03:00.</li>" +
      "<li>Hace el primer respaldo en ese momento. Cada vez que entras, <code>beto status</code> te muestra el último.</li>",
    "use.bk.how": "Lo que evita que los respaldos se coman todo el espacio:",
    "use.bk.table": "<tr><th>Protección</th><th>De fábrica</th></tr>" +
      "<tr><td>Guarda solo los respaldos más nuevos; los viejos se borran</td><td>3</td></tr>" +
      "<tr><td>Tamaño máximo de un respaldo: si lo pasa, se detiene y borra lo que escribió</td><td>5 GB</td></tr>" +
      "<tr><td>Espacio que siempre se deja libre en el disco de respaldos</td><td>20 %</td></tr>" +
      "<tr><td>Revisa el espacio antes de escribir; si no cabe ni borrando respaldos viejos, no borra nada y te avisa</td><td class=\"yes\">siempre</td></tr>" +
      "<tr><td>Nunca borra tu último respaldo bueno</td><td class=\"yes\">siempre</td></tr>" +
      "<tr><td>Aviso cuando el disco de respaldos llega al 85 %</td><td class=\"yes\">siempre</td></tr>",
    "use.bk.restore": "<b>Restaurar nunca sobrescribe tu sistema:</b> extrae en <code>/var/tmp/betoos-restore-…</code> y tú copias de regreso solo lo que necesites.",
    "use.up.h": "Mantenlo actualizado",
    "use.up": "Los parches de seguridad de Debian se instalan solos cada día. Para todo lo demás, incluidas las versiones nuevas de BetoOS y de <code>beto</code>, usa la actualización normal. Si <code>beto status</code> dice <b>Reboot required</b>, reinicia cuando te convenga.",
    "use.ts.h": "Entra desde cualquier lugar (opcional): Tailscale",
    "use.ts": "Tailscale le da a tu servidor una dirección a la que entras desde tu celular o laptop en cualquier lugar, sin abrir puertos en tu módem. No viene instalado. Su instalador de una línea todavía no reconoce BetoOS, así que se usa su repositorio de Debian 13:",
    "use.ts.note": "Después, <code>beto status</code> muestra su dirección de Tailscale. En la consola de administración de Tailscale elige <b>Disable key expiry</b> para el servidor, para que nunca se desconecte.",

    "in.k": "// qué trae",
    "in.h": "Todo lo que viene instalado, y por qué",
    "in.sub": "El sistema completo son unos 300 paquetes. Estos son los que BetoOS eligió a propósito; el resto son sus dependencias. La lista completa se publica con cada versión.",
    "in.c1h": "Arranque y hardware",
    "in.c1": "<li>Linux 6.12 (kernel de Debian 13)</li><li>shim y GRUB firmados para Secure Boot</li><li>Microcódigo Intel, firmware de red Realtek</li><li>systemd, LVM</li>",
    "in.c2h": "Acceso remoto y seguridad",
    "in.c2": "<li>Servidor OpenSSH</li><li>sudo</li><li>Firewall ufw (SSH siempre permitido)</li><li>Actualizaciones de seguridad de Debian automáticas</li><li>Avisos al celular y respaldos, apagados hasta que tú los enciendas</li>",
    "in.c3h": "Herramientas de diario",
    "in.c4h": "Disco (automático)",
    "in.c4": "<li><code>EFI</code> 512 MB</li><li><code>/boot</code> 1 GB</li><li>Grupo LVM <code>betoos-vg</code>: 4 GB de swap y el resto para <code>/</code></li>",
    "in.c5h": "Actualizaciones",
    "in.c5": "<li>Los parches de seguridad de Debian se instalan solos cada día (sin reinicios automáticos)</li><li>Todo lo demás, incluido BetoOS: <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code></li><li>Los paquetes de BetoOS están firmados y vienen de <a href=\"https://amatac96.github.io/betoos-apt/\">su propio repositorio APT</a></li>",

    "for.k": "// para qué sirve",
    "for.h": "Hecho para un homelab",
    "for.sub": "Úsalo como punto de partida limpio para una máquina que vive en un rincón y a la que entras por SSH.",
    "for.c1h": "Bases de datos",
    "for.c1": "BetoOS es la base para un servidor PostgreSQL. Una forma fácil de instalar <a href=\"https://amatac96.github.io/AzulDBweb/\">AzulDB</a> está planeada para BetoOS 1.2 o 1.3.",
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
      "<tr><td>Respaldos</td><td class=\"yes\">Incluidos, con límites de espacio (<code>beto backup</code>)</td><td class=\"no\">Instalas una herramienta tú</td><td class=\"no\">Instalas una herramienta tú</td></tr>" +
      "<tr><td>Avisos al celular</td><td class=\"yes\">Incluidos, con ntfy (<code>beto notify</code>)</td><td class=\"no\">No</td><td class=\"no\">No</td></tr>" +
      "<tr><td>Snap / cloud-init</td><td class=\"no\">No</td><td class=\"no\">No</td><td>Sí</td></tr>" +
      "<tr><td>Hardware compatible</td><td>Probado en una PC y máquinas virtuales</td><td class=\"yes\">Muchísimo</td><td class=\"yes\">Muchísimo</td></tr>" +
      "<tr><td>Madurez</td><td class=\"a\">Beta, un solo desarrollador</td><td class=\"yes\">Estable</td><td class=\"yes\">Estable, LTS</td></tr>",
    "cmp.cap": "Si necesitas compatibilidad con mucho hardware o una garantía, usa Debian o Ubuntu. BetoOS es para quien le gusta Debian y lo quiere listo para usar.",

    "dl.k": "// descargar",
    "dl.h": "Descargar BetoOS 1.1.0-beta.1",
    "dl.warn": "<strong>⚠ Esta es una beta.</strong> BetoOS corre todos los días en hardware real (una Dell OptiPlex), pero todavía se está probando. <strong>La instalación borra todo el disco</strong>, sin pedir otra confirmación. Pruébalo en una máquina virtual o en una computadora sin nada importante.",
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
    "inst.s1": "Descarga la ISO con el botón de arriba. Para revisarla en Windows, abre PowerShell en tu carpeta de Descargas y corre <code>Get-FileHash .\\betoos-1.1.0-beta.1-amd64.hybrid.iso</code>. El resultado debe ser igual al SHA-256 de arriba.",
    "inst.s2h": "2. Grábala en una USB con Rufus (Windows)",
    "inst.s2": "<li>Descarga <a href=\"https://rufus.ie/\">Rufus</a> y ábrelo. Conecta la USB.</li>" +
      "<li><b>Dispositivo</b>: elige tu USB. Revisa que sea la correcta: se borrará todo lo que tenga.</li>" +
      "<li><b>Elección de arranque</b>: da clic en <b>SELECCIONAR</b> y elige <code>betoos-1.1.0-beta.1-amd64.hybrid.iso</code>.</li>" +
      "<li>Deja todo lo demás como lo pone Rufus (esquema de partición, sistema de destino, sistema de archivos). En modo DD Rufus no usa esas opciones.</li>" +
      "<li>Da clic en <b>EMPEZAR</b>. <b>Hasta ese momento</b> Rufus muestra una ventana que dice <i>“Se ha detectado una imagen ISOHybrid”</i>. Elige <b>Escribir en modo Imagen DD</b> y da clic en <b>OK</b>.</li>" +
      "<li>Rufus avisa que se borrarán todos los datos de la USB. Da clic en <b>OK</b> y espera a que la barra diga <b>PREPARADO</b>.</li>" +
      "<li>Si después Windows dice que hay que “formatear” la USB, da clic en <b>Cancelar</b>. Es normal: Windows no sabe leer una USB de Linux.</li>",
    "inst.s2linux": "En Linux o macOS, en lugar de Rufus: <code>sudo dd if=betoos-1.1.0-beta.1-amd64.hybrid.iso of=/dev/sdX bs=4M status=progress</code> (cambia <code>/dev/sdX</code> por tu USB).",
    "inst.s3h": "3. Prepara la computadora",
    "inst.s3": "<li>Entra a la configuración de la BIOS/UEFI (en Dell, presiona <b>F2</b> al encender).</li>" +
      "<li>Pon <b>SATA Operation</b> en <b>AHCI</b> (no RAID); si no, el instalador no ve el disco.</li>" +
      "<li>Modo de arranque: <b>UEFI</b>. Secure Boot puede quedarse activado.</li>" +
      "<li>Conecta el cable de red.</li>",
    "inst.s4h": "4. Instala",
    "inst.s4": "<li>Arranca desde la USB (en Dell, presiona <b>F12</b> al encender y elige la USB en la sección UEFI).</li>" +
      "<li>En el menú de BetoOS elige <b>Install BetoOS</b>.</li>" +
      "<li>Elige tu teclado, el nombre del equipo, tu nombre, usuario y contraseña, y el disco. Lo demás tarda unos 5 a 10 minutos.</li>" +
      "<li>Cuando termine, quita la USB. La computadora reinicia ya en BetoOS.</li>" +
      "<li>Entra con tu usuario y corre <code>sudo beto setup</code> para poner la zona horaria, ver tu IP, encender el firewall y, si quieres, los avisos al celular y los respaldos. Mira <a href=\"#use\">Cómo usar beto</a>.</li>",

    "lic.k": "// licencia",
    "lic.h": "Licencia y código fuente",
    "lic.p1": "Lo propio de BetoOS (el comando <code>beto</code>, el paquete <code>betoos-base</code> y la configuración de construcción) se publica bajo la <a href=\"https://www.gnu.org/licenses/gpl-3.0.html\">Licencia Pública General de GNU v3.0</a>. Puedes usarlo, estudiarlo, compartirlo y modificarlo.",
    "lic.p2": "La ISO también contiene muchos paquetes de Debian, cada uno con su propia licencia de software libre (GPL, LGPL, MIT, BSD y otras). Sus licencias están en <code>/usr/share/doc/*/copyright</code> en cualquier sistema instalado.",
    "lic.p3": "<b>Código fuente.</b> El código de cada paquete de Debian de esta versión está en <a href=\"https://sources.debian.org/\">sources.debian.org</a> y <a href=\"https://snapshot.debian.org/\">snapshot.debian.org</a>, con las versiones exactas de la <a href=\"https://github.com/amatac96/BetoOSweb/releases/download/v1.1.0-beta.1/betoos-1.1.0-beta.1-amd64.packages.txt\">lista de paquetes</a>. Durante al menos tres años después de esta versión, también puedes pedir una copia del código fuente completo correspondiente <a href=\"https://github.com/amatac96/BetoOSweb/issues\">abriendo un issue</a>.",
    "lic.p4": "Se ofrece “tal cual”, sin garantía de ningún tipo. Consulta la licencia para más detalles.",

    "foot.1": "BetoOS lo hace <a href=\"https://amatac96.github.io/\">Alberto</a>. Preguntas y reportes de errores: <a href=\"https://github.com/amatac96/BetoOSweb/issues\">GitHub issues</a>.",
    "foot.2": "BetoOS está construido sobre Debian, pero no está afiliado ni respaldado por el Proyecto Debian. Debian es una marca registrada de Software in the Public Interest, Inc."
  };

  var META = {
    en: { title: document.title, desc: document.querySelector('meta[name="description"]').content },
    es: { title: "BetoOS: Debian completo, ligero, hecho para homelabs",
          desc: "BetoOS es un servidor Linux de consola, construido sobre Debian 13 Trixie para homelabs. Debian completo y ligero. Ya en beta pública: 1.1.0-beta.1." }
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
