// BetoOS web: English / Spanish switch.
// The English text lives in the HTML pages; this file holds the Spanish version.
// Terminal screens stay in English because BetoOS itself is in English.
(function () {
  var ES = {
    // Shared
    "strip": "BetoOS está en <strong>beta pública</strong> (1.2.0-beta.2). Pruébalo en una computadora de repuesto o en una máquina virtual antes de depender de él.",
    "nav.home": "Inicio", "nav.guide": "Comando beto", "nav.install": "Instalar", "nav.download": "Descargar",
    "nav.azuldb": "AzulDB",
    "iaz.k": "// opcional: una base de datos",
    "iaz.h": "¿Necesitas una base de datos? AzulDB",
    "iaz.p": "AzulDB es un servidor PostgreSQL listo para usar. BetoOS tiene su propio comando para instalarlo fácil y rápido: <code>sudo beto install azuldb</code> lo configura, pregunta quién se puede conectar y abre el firewall solo para esas redes. AzulDB también funciona en Debian, Windows y pronto en macOS, pero en BetoOS todo se hace por ti.",
    "iaz.b": "AzulDB en BetoOS →",
    "az.k": "// software opcional",
    "az.h": "AzulDB en BetoOS",
    "az.lead": "Un servidor de base de datos PostgreSQL listo para usar. BetoOS incluye su propio comando para instalarlo en minutos: <code>sudo beto install azuldb</code>.",
    "az.b1": "Instalarlo",
    "az.b2": "Sitio de AzulDB",
    "az.why.k": "// por qué en BetoOS",
    "az.why.h": "Donde AzulDB funciona mejor",
    "az.why.sub": "AzulDB funciona en varios sistemas, pero en BetoOS el sistema operativo se encarga de lo que rodea a la base de datos: repositorios, firewall, actualizaciones y desinstalación.",
    "az.c1h": "Un solo comando",
    "az.c1": "<code>sudo beto install azuldb</code> agrega los repositorios firmados de PostgreSQL y AzulDB, instala PostgreSQL 19 y AzulDB, y hace tres preguntas: idioma, quién se puede conectar y una contraseña.",
    "az.c2h": "Firewall resuelto",
    "az.c2": "BetoOS abre el puerto de la base de datos solo para las redes que elegiste: este servidor, tu red de casa y Tailscale, o internet. <code>beto ports</code> la muestra por su nombre.",
    "az.c3h": "Actualizaciones seguras",
    "az.c3": "Los parches de seguridad de PostgreSQL se instalan solos junto con las actualizaciones de Debian. AzulDB solo se actualiza cuando ejecutas <code>sudo azuldb update</code>, que primero hace un respaldo.",
    "az.sc.k": "// pantallas",
    "az.sc.h": "Instalarlo y usarlo",
    "az.sc.sub": "Requiere BetoOS 1.2 o posterior. Si tienes una versión anterior, actualiza primero con <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code>.",
    "az.ac.k": "// quién se puede conectar",
    "az.ac.h": "Tres niveles de acceso",
    "az.ac.table": "<tr><th>Opción</th><th>Quién se puede conectar</th><th>Qué abre BetoOS en el firewall</th></tr>" +
      "<tr><td>Solo este equipo</td><td>Los programas que corren en el propio servidor</td><td>Nada</td></tr>" +
      "<tr><td class=\"yes\">Red local y VPN (recomendado)</td><td>Las redes de casa y los equipos de tu red de Tailscale</td><td>El puerto 5433 solo para redes privadas y Tailscale</td></tr>" +
      "<tr><td>Internet</td><td>Cualquiera, con conexiones cifradas y una contraseña fuerte</td><td>El puerto 5433 para todos; tu router además necesita redirigir el puerto</td></tr>",
    "az.ac.cap": "Para cambiarlo después: <code>sudo azuldb config set db.access local</code> (o <code>private</code>, <code>public</code>) y luego <code>sudo beto install azuldb</code> para actualizar el firewall.",
    "az.d.k": "// día a día",
    "az.d.h": "Respaldos, actualizaciones y desinstalación",
    "az.d.t": "comandos comunes",
    "az.d.c1": "# copia de todas las bases de datos, sin detener AzulDB",
    "az.d.c2": "# recuperar un respaldo",
    "az.d.c3": "# nueva versión de AzulDB (antes hace un respaldo)",
    "az.d.c4": "# quitar AzulDB; tú eliges si se conservan los datos",
    "az.o.k": "// otros sistemas",
    "az.o.h": "¿No usas BetoOS?",
    "az.o.sub": "AzulDB es un producto propio y no depende de BetoOS. Sin BetoOS, los pasos que <code>beto</code> automatiza se hacen a mano.",
    "az.o1h": "Debian 13",
    "az.o1": "Agrega el repositorio e instala el paquete como se explica en <a href=\"https://amatac96.github.io/azuldb-apt/\">azuldb-apt</a>. Las reglas del firewall quedan a tu cargo.",
    "az.o2h": "Windows",
    "az.o2": "Hay un instalador disponible en el <a href=\"https://amatac96.github.io/AzulDBweb/\">sitio de AzulDB</a>.",
    "az.o3h": "macOS",
    "az.soon": "próximamente",
    "az.o3": "En desarrollo. Sigue las novedades en el <a href=\"https://amatac96.github.io/AzulDBweb/\">sitio de AzulDB</a>.",
    "az.lic": "AzulDB lo desarrolla el autor de BetoOS, y tiene su propia licencia, distinta de la licencia GPL de BetoOS. PostgreSQL se distribuye bajo la licencia PostgreSQL.",
    "foot.1": "BetoOS es desarrollado por <a href=\"https://amatac96.github.io/\">amatac96 (Alberto)</a>. Preguntas y reportes de errores: <a href=\"https://github.com/amatac96/BetoOSweb/issues\">GitHub issues</a> o Discord: <b>@amatac96</b>.",
    "foot.2": "BetoOS está basado en Debian, pero no está afiliado ni respaldado por el Proyecto Debian. Debian es una marca registrada de Software in the Public Interest, Inc.",

    // Home
    "hero.h1": "Debian completo. Ligero. Hecho para homelabs.",
    "hero.lead": "BetoOS es un sistema operativo de servidor para la consola, basado en Debian 13 “Trixie”. Se instala en pocos minutos, arranca con SSH habilitado, activa su firewall con una sola pregunta en <code>beto setup</code> y deja los recursos de la máquina para los servicios que ejecutes.",
    "hero.dl": "Descargar",
    "hero.see": "Ver pantallas",

    "what.k": "// descripción",
    "what.h": "Una base enfocada para un servidor en casa",
    "what.sub": "BetoOS se creó como el sistema operativo de un equipo de homelab: una Dell OptiPlex con Intel Core i3, 8 GB de RAM y un SSD de 128 GB. Parte de Debian, toma las decisiones que un servidor sin pantalla necesita desde el primer día y no incluye nada más.",
    "what.c1h": "Solo consola",
    "what.c1": "Sin entorno de escritorio, sin Snap y sin servicios en segundo plano más allá de lo que requiere un servidor. El sistema ofrece una pantalla de inicio de sesión, acceso por SSH y un resumen del estado del servidor.",
    "what.c2h": "Instalación guiada",
    "what.c2": "El instalador solicita la distribución del teclado, el nombre del equipo, una cuenta de usuario y el disco de destino. Las particiones, los paquetes y los repositorios ya están configurados.",
    "what.c3h": "Base Debian",
    "what.c3": "Todos los paquetes provienen de Debian 13. Las actualizaciones de seguridad se instalan automáticamente desde Debian, y las actualizaciones de BetoOS llegan desde su propio repositorio firmado.",

    "what.bh": "El comando <code>beto</code>",
    "what.b": "BetoOS incluye <code>beto</code>, un solo comando para las tareas que un servidor en casa necesita con regularidad: un resumen del estado del servidor, la configuración inicial, un inventario de hardware, la revisión de los puertos abiertos, los avisos al celular, los respaldos en un disco externo, una introducción guiada a Linux para quien empieza y la base de datos opcional AzulDB, que se instala con un comando. Todo lo demás se administra con las herramientas estándar de Debian.",
    "what.bbtn": "Ver todos los comandos →",

    "look.k": "// pantallas",
    "look.h": "Pantallas",
    "look.t1": "tty1: pantalla de inicio de sesión",
    "look.t2": "beto status (se muestra en cada inicio de sesión)",
    "look.more": "Ver todos los comandos de beto →",

    "in.k": "// software incluido",
    "in.h": "Qué se instala",
    "in.sub": "El sistema consta de unos 300 paquetes. Los siguientes se eligieron de forma deliberada; el resto son sus dependencias. La lista completa se publica con cada versión.",
    "in.c1h": "Arranque y hardware",
    "in.c1": "<li>Linux 6.12 (kernel de Debian 13)</li><li>shim y GRUB firmados para Secure Boot</li><li>Microcódigo de Intel y firmware para tarjetas de red por cable y wifi</li><li>systemd, LVM</li>",
    "in.c2h": "Acceso remoto y seguridad",
    "in.c2": "<li>Servidor OpenSSH</li><li>sudo</li><li>Firewall ufw, con SSH siempre permitido</li><li>Actualizaciones de seguridad de Debian automáticas</li><li>Avisos al celular y respaldos, desactivados hasta que los habilites</li>",
    "in.c3h": "Herramientas de administración",
    "in.c4h": "Distribución del disco",
    "in.c4": "<li><code>EFI</code> 512 MB</li><li><code>/boot</code> 1 GB</li><li>Grupo de volúmenes LVM <code>betoos-vg</code>: 4 GB de swap y el espacio restante para <code>/</code></li>",
    "in.c5h": "Actualizaciones",
    "in.c5": "<li>Los parches de seguridad de Debian se instalan cada día, sin reinicios automáticos</li><li>Todo lo demás, incluido BetoOS: <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code></li><li>Los paquetes de BetoOS están firmados y se distribuyen desde <a href=\"https://amatac96.github.io/betoos-apt/\">su propio repositorio APT</a></li>",

    "for.k": "// casos de uso",
    "for.h": "Diseñado para homelabs",
    "for.sub": "Un punto de partida limpio para un equipo que funciona sin supervisión y se administra por SSH.",
    "for.c1h": "Bases de datos",
    "for.c1": "BetoOS está pensado como base para servidores PostgreSQL. Desde la versión 1.2, <a href=\"azuldb.html\">AzulDB</a> se instala con <code>sudo beto install azuldb</code>.",
    "for.c2h": "Servicios propios",
    "for.c2": "Carpetas compartidas, respaldos, aplicaciones web pequeñas y domótica, instalados sobre una base conocida y mínima.",
    "for.c3h": "Aprendizaje",
    "for.c3": "Un servidor Debian estándar sin capas adicionales, adecuado para aprender administración de Linux en hardware antiguo.",

    "cmp.k": "// comparación",
    "cmp.h": "Comparado con Debian y Ubuntu Server",
    "cmp.table": "<tr><th></th><th>BetoOS</th><th>Debian 13 netinst</th><th>Ubuntu Server</th></tr>" +
      "<tr><td>Preguntas del instalador</td><td>Teclado, nombre del equipo, usuario, contraseña, disco</td><td>Muchas (espejo, tareas, particiones)</td><td>Varias (red, almacenamiento, snaps)</td></tr>" +
      "<tr><td>Particiones</td><td>Preconfiguradas (LVM)</td><td>Las elige el usuario</td><td>Las elige el usuario</td></tr>" +
      "<tr><td>SSH en el primer arranque</td><td class=\"yes\">Sí</td><td>Opcional</td><td>Opcional</td></tr>" +
      "<tr><td>Firewall</td><td class=\"yes\">ufw instalado, se activa con una pregunta</td><td class=\"no\">No se instala</td><td>ufw instalado, desactivado</td></tr>" +
      "<tr><td>Actualizaciones de seguridad automáticas</td><td class=\"yes\">Sí, solo seguridad de Debian</td><td class=\"no\">No</td><td class=\"yes\">Sí</td></tr>" +
      "<tr><td>Resumen del servidor al iniciar sesión</td><td class=\"yes\">Sí (<code>beto status</code>)</td><td class=\"no\">No</td><td>Sí (motd)</td></tr>" +
      "<tr><td>Respaldos</td><td class=\"yes\">Incluidos, con límites de espacio (<code>beto backup</code>)</td><td class=\"no\">Requiere otra herramienta</td><td class=\"no\">Requiere otra herramienta</td></tr>" +
      "<tr><td>Avisos al celular</td><td class=\"yes\">Incluidos, mediante ntfy (<code>beto notify</code>)</td><td class=\"no\">No</td><td class=\"no\">No</td></tr>" +
      "<tr><td>Snap y cloud-init</td><td class=\"no\">No</td><td class=\"no\">No</td><td>Sí</td></tr>" +
      "<tr><td>Compatibilidad de hardware</td><td>Probado en una PC y en máquinas virtuales</td><td class=\"yes\">Muy amplia</td><td class=\"yes\">Muy amplia</td></tr>",
    "cmp.cap": "Debian y Ubuntu son compatibles con mucho más hardware y ofrecen soporte a largo plazo. BetoOS está dirigido a quienes prefieren Debian y quieren un servidor listo para usar después de la instalación.",

    "lic.k": "// licencia",
    "lic.h": "Licencia y código fuente",
    "lic.p1": "Los componentes de BetoOS (el comando <code>beto</code>, el paquete <code>betoos-base</code> y la configuración de construcción) se publican bajo la <a href=\"https://www.gnu.org/licenses/gpl-3.0.html\">Licencia Pública General de GNU v3.0</a>. Puedes usarlos, estudiarlos, compartirlos y modificarlos.",
    "lic.p2": "La ISO también contiene paquetes de Debian, cada uno con su propia licencia de software libre (GPL, LGPL, MIT, BSD y otras). Sus licencias se encuentran en <code>/usr/share/doc/*/copyright</code> en cualquier sistema instalado.",
    "lic.p3": "<b>Código fuente.</b> El código fuente de cada paquete de Debian de esta versión está disponible en <a href=\"https://sources.debian.org/\">sources.debian.org</a> y <a href=\"https://snapshot.debian.org/\">snapshot.debian.org</a>, con las versiones exactas de la <a href=\"https://github.com/amatac96/BetoOSweb/releases/download/v1.2.0-beta.2/betoos-1.2.0-beta.2-amd64.packages.txt\">lista de paquetes</a>. Durante al menos tres años después de esta versión, también puede solicitarse una copia del código fuente completo correspondiente <a href=\"https://github.com/amatac96/BetoOSweb/issues\">abriendo un issue</a>.",
    "lic.p4": "Se ofrece “tal cual”, sin garantía de ningún tipo. Consulta la licencia para más detalles.",

    // Guide
    "guide.k": "// comandos",
    "guide.h": "El comando beto",
    "guide.sub": "<code>beto</code> es el comando de administración de BetoOS. Resuelve tareas que los comandos estándar de Linux no cubren en un solo paso; todo lo demás se hace con las herramientas habituales de Debian. Ejecuta <code>beto help</code> en el servidor para ver un resumen.",
    "guide.idx.upd": "actualizaciones",
    "g.st.h": "Resumen del servidor: <code>beto status</code>",
    "g.st": "Se muestra automáticamente en cada inicio de sesión. Informa la dirección IP (indica cable o wifi cuando hay ambos), la red wifi, la dirección de Tailscale y AzulDB si están instalados, la temperatura del CPU, la memoria, el uso del disco, la salud del disco (SMART), el último respaldo, el estado del firewall y las actualizaciones pendientes. También indica cuándo una actualización requiere reiniciar.",
    "g.st.cmd": "<span class=\"d\">$</span> beto status\n<span class=\"d\">$</span> sudo beto status    <span class=\"d\"># además vuelve a revisar la salud del disco</span>",
    "g.su.h": "Configuración inicial: <code>sudo beto setup</code>",
    "g.su": "Ejecútalo una vez después de instalar; puede repetirse en cualquier momento. Configura la zona horaria, ofrece conectarse a una red wifi si no hay cable, muestra las direcciones IP y MAC de cada conexión para reservarlas en el router, ofrece activar el firewall y, de forma opcional, configura los avisos al celular y los respaldos. <b>Ambos permanecen desactivados si aceptas las opciones predeterminadas.</b>",
    "g.wf.h": "Wifi y cable: <code>sudo beto wifi</code>",
    "g.wf": "El cable es lo más estable para un servidor, pero una computadora sin cable puede usar wifi. <code>sudo beto wifi</code> muestra las redes cercanas con su señal, pide la contraseña sin mostrarla y prueba la conexión antes de guardarla. Si la contraseña está mal, nada cambia. Funciona con WPA2, WPA3 y redes ocultas, y se reconecta sola después de reiniciar. Si no hay cable, <code>sudo beto setup</code> también lo ofrece.",
    "g.wf.cmd": "<span class=\"d\">$</span> sudo beto wifi                   <span class=\"d\"># elegir una red</span>\n" +
      "<span class=\"d\">$</span> sudo beto wifi connect \"Casa\"    <span class=\"d\"># conectarse por nombre</span>\n" +
      "<span class=\"d\">$</span> beto wifi status                 <span class=\"d\"># red, señal e IP</span>\n" +
      "<span class=\"d\">$</span> sudo beto wifi forget            <span class=\"d\"># olvidar la red guardada</span>",
    "g.wf.net": "<b>Los puertos de cable siempre están listos.</b> Si BetoOS se instaló por wifi, conectar un cable después funciona sin configurar nada, incluso con adaptadores de red USB. Si hay cable y wifi a la vez, el servidor usa el cable y deja el wifi de respaldo: si se desconecta el cable, sigue por wifi en segundos. Los puertos que ya están configurados, por ejemplo con una IP fija, nunca se cambian.",
    "g.wf.hw": "La ISO incluye firmware para las tarjetas wifi más comunes: Intel, Realtek, MediaTek, Qualcomm Atheros y Broadcom. Si una tarjeta necesita algo más, <code>beto wifi</code> lo dice.",
    "g.hw.h": "Inventario de hardware: <code>beto hardware</code>",
    "g.hw": "Un solo reporte con el modelo y el número de serie (el service tag en equipos Dell), la versión de BIOS, el estado de Secure Boot, el CPU y su temperatura, cada ranura de memoria (ocupada o vacía), cada disco con su salud, los adaptadores de red con su velocidad y los gráficos. Útil al planear una ampliación de memoria o de almacenamiento.",
    "g.hw.cmd": "<span class=\"d\">$</span> beto hardware\n<span class=\"d\">$</span> sudo beto hardware  <span class=\"d\"># agrega número de serie, ranuras de memoria y salud de discos</span>",
    "g.po.h": "Exposición en la red: <code>beto ports</code>",
    "g.po": "Muestra los programas que escuchan en la red y quién puede conectarse a ellos. <b>LISTENS ON</b> indica si un programa acepta conexiones solo desde el propio servidor, desde la red local, solo a través de Tailscale o desde todas las redes. <b>FROM HOME NETWORK</b> evalúa cada puerto contra las reglas del firewall. “All networks” no significa internet: el router solo deja pasar tráfico de internet cuando se abre un puerto de forma explícita. Ejecútalo con <code>sudo</code> para ver el nombre de cada programa y las reglas del firewall.",
    "g.no.h": "Avisos al celular: <code>beto notify</code>",
    "g.no": "BetoOS puede enviar notificaciones a un celular mediante <a href=\"https://ntfy.sh/\">ntfy</a>, una aplicación gratuita y de código abierto que no requiere cuenta. Esta función está <b>desactivada</b> hasta que la configures.",
    "g.no.steps": "<li>Instala la aplicación <b>ntfy</b> en tu celular (Google Play, F-Droid o App Store).</li>" +
      "<li>En el servidor, ejecuta <code>sudo beto notify setup</code>. Genera un tema privado, por ejemplo <code>betoos-k3j9x0w2m1p8q7zt</code>.</li>" +
      "<li>En la aplicación, toca <b>+</b> y suscríbete a ese tema.</li>" +
      "<li>Presiona Enter en el servidor para enviar una notificación de prueba.</li>",
    "g.no.how": "El servidor se revisa cada 15 minutos y se envía un aviso <b>solo cuando una condición cambia</b>; el mismo aviso nunca se repite. Cada aviso puede activarse o desactivarse:",
    "g.no.table": "<tr><th>Aviso</th><th>Condición</th><th>Predeterminado</th></tr>" +
      "<tr><td>boot</td><td>El servidor arrancó, incluso después de un corte de luz</td><td class=\"yes\">activado</td></tr>" +
      "<tr><td>disk-health</td><td>El disco reporta una falla (siempre con sonido)</td><td class=\"yes\">activado</td></tr>" +
      "<tr><td>temp</td><td>Temperatura del CPU de 80 °C o más</td><td class=\"yes\">activado</td></tr>" +
      "<tr><td>disk-full</td><td>Uso del disco de 90% o más</td><td class=\"yes\">activado</td></tr>" +
      "<tr><td>reboot</td><td>Una actualización requiere reiniciar</td><td class=\"yes\">activado</td></tr>" +
      "<tr><td>services</td><td>Un servicio se detuvo con un error</td><td class=\"yes\">activado</td></tr>" +
      "<tr><td>backup</td><td>Un respaldo falló, o su disco está casi lleno</td><td class=\"yes\">activado</td></tr>" +
      "<tr><td>updates</td><td>Hay actualizaciones pendientes</td><td class=\"no\">desactivado</td></tr>" +
      "<tr><td>summary</td><td>Resumen diario del servidor</td><td class=\"no\">desactivado</td></tr>",
    "g.no.cmd": "<span class=\"d\">$</span> beto notify                          <span class=\"d\"># configuración y avisos</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify on summary          <span class=\"d\"># activa un aviso (off lo desactiva)</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify set temp 75         <span class=\"d\"># límite de temperatura, °C</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify set disk 85         <span class=\"d\"># límite de uso del disco, %</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify set summary 09:00   <span class=\"d\"># hora del resumen diario</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify set quiet 23:00-07:00   <span class=\"d\"># horas de silencio</span>\n" +
      "<span class=\"d\">$</span> sudo beto notify off                 <span class=\"d\"># desactiva todo y conserva la configuración</span>",
    "g.no.own.h": "Avisos propios",
    "g.no.own": "Cualquier script puede enviar un mensaje con <code>beto notify send \"mensaje\" \"título\"</code>. El siguiente ejemplo avisa cuando un sitio web deja de responder; prográmalo cada 10 minutos con <code>crontab -e</code>:",
    "g.no.script": "#!/bin/bash\n<span class=\"d\"># /home/usuario/revisar-sitio.sh</span>\n" +
      "if ! curl -fs --max-time 10 https://example.com &gt;/dev/null; then\n" +
      "    beto notify send \"El sitio web no responde\" \"Sitio caído\"\nfi\n\n" +
      "<span class=\"d\"># crontab -e</span>\n*/10 * * * * /home/usuario/revisar-sitio.sh",
    "g.no.free": "El servicio público ntfy.sh es gratuito para uso normal y solo limita la cantidad de mensajes por dirección y por día; BetoOS envía muy pocos. En su lugar puede usarse un servidor ntfy propio con <code>sudo beto notify set server https://…</code>. Mantén el tema en privado, ya que cualquier persona que lo conozca puede leer los avisos.",
    "g.bk.h": "Respaldos con límites de espacio: <code>beto backup</code>",
    "g.bk": "También está <b>desactivado</b> hasta que lo configures. Guarda <code>/etc</code>, <code>/home</code>, <code>/root</code>, la configuración de BetoOS y la lista de paquetes instalados en un solo archivo comprimido, en una memoria USB o disco externo (ext4, exFAT, FAT32 o NTFS). El disco solo se monta mientras se ejecuta un respaldo. Si AzulDB está instalado, también incluye todas sus bases de datos, copiadas sin detener AzulDB.",
    "g.bk.steps": "<li>Conecta la memoria USB o el disco externo.</li>" +
      "<li>Ejecuta <code>sudo beto backup setup</code> y elige el disco, la cantidad de respaldos a conservar, el tamaño máximo y si se hará un respaldo cada noche a las 03:00.</li>" +
      "<li>El primer respaldo se crea de inmediato, y <code>beto status</code> muestra el más reciente en cada inicio de sesión.</li>",
    "g.bk.how": "Los siguientes límites impiden que los respaldos llenen el disco:",
    "g.bk.table": "<tr><th>Protección</th><th>Predeterminado</th></tr>" +
      "<tr><td>Solo se conservan los respaldos más recientes; los anteriores se eliminan</td><td>3</td></tr>" +
      "<tr><td>Tamaño máximo de un respaldo; si se excede, el respaldo se detiene y se elimina el archivo parcial</td><td>5 GB</td></tr>" +
      "<tr><td>Espacio que siempre se mantiene libre en el disco de respaldos</td><td>20%</td></tr>" +
      "<tr><td>El espacio libre se verifica antes de escribir; si no alcanza ni eliminando respaldos anteriores, no se elimina nada y se reporta el error</td><td class=\"yes\">siempre</td></tr>" +
      "<tr><td>El último respaldo válido nunca se elimina</td><td class=\"yes\">siempre</td></tr>" +
      "<tr><td>Aviso cuando el disco de respaldos llega al 85%</td><td class=\"yes\">siempre</td></tr>",
    "g.bk.cmd": "<span class=\"d\">$</span> sudo beto backup                     <span class=\"d\"># configuración y último respaldo</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup run                 <span class=\"d\"># respaldar ahora</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup list                <span class=\"d\"># el más reciente es el número 1</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup delete 3            <span class=\"d\"># eliminar un respaldo</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup clean --keep 2      <span class=\"d\"># conservar solo los 2 más recientes</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup clean --older 30d   <span class=\"d\"># eliminar los de más de 30 días</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup restore 1 etc/ssh   <span class=\"d\"># recuperar archivos</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup set keep 5          <span class=\"d\"># también: max 10G, free 15, time 02:30</span>\n" +
      "<span class=\"d\">$</span> sudo beto backup off                 <span class=\"d\"># desactivar el respaldo diario</span>",
    "g.bk.restore": "<b>Restaurar nunca sobrescribe el sistema.</b> Los archivos se extraen en <code>/var/tmp/betoos-restore-…</code> y tú copias de regreso solo lo que necesites.",
    "g.le.h": "Aprender Linux: <code>beto learn</code>",
    "g.le": "Para quien empieza con Linux. <code>beto learn</code> muestra una hoja corta por tema con los comandos que importan y datos reales del servidor, como su dirección IP, el estado del firewall o el espacio libre en disco. <code>beto learn tour</code> es un recorrido guiado de unos 15 minutos: cada paso explica un comando, tú lo escribes y beto lo revisa antes de ejecutarlo.",
    "g.le.cmd": "<span class=\"d\">$</span> beto learn                 <span class=\"d\"># menú de temas</span>\n" +
      "<span class=\"d\">$</span> beto learn network         <span class=\"d\"># también: files, software, services, disk, users, azuldb</span>\n" +
      "<span class=\"d\">$</span> beto learn tour            <span class=\"d\"># recorrido guiado, 22 pasos</span>\n" +
      "<span class=\"d\">$</span> beto learn tour 12         <span class=\"d\"># continuar desde el paso 12</span>",
    "g.le.note": "Durante el recorrido, <code>skip</code> pasa al siguiente paso y <code>quit</code> lo pausa y muestra desde qué paso continuar. La carpeta de práctica se borra al final, y la parte opcional de software instala un programa pequeño y lo vuelve a quitar, así que el servidor queda como estaba. Nada se ejecuta en segundo plano.",
    "g.in.h": "Software opcional: <code>beto install</code>",
    "g.in": "BetoOS no incluye nada más allá del sistema base. El software opcional se agrega con un comando y se quita igual de fácil. Hoy ofrece <b>AzulDB</b>, una base de datos basada en PostgreSQL 19 que se distribuye aparte de BetoOS.",
    "g.in.steps": "<li>Ejecuta <code>sudo beto install azuldb</code>. Agrega los repositorios de PostgreSQL y AzulDB, con llaves que vienen dentro de BetoOS, e instala AzulDB.</li>" +
      "<li>AzulDB pregunta el idioma (inglés o español), el puerto, la contraseña y quién puede conectarse: <b>solo este servidor</b>, <b>red local y Tailscale</b> (recomendado) o <b>internet</b>, que exige cifrado y una contraseña fuerte.</li>" +
      "<li>beto abre el firewall solo para esa opción. En el router no se abre nada.</li>",
    "g.in.cmd": "<span class=\"d\">$</span> sudo beto install azuldb               <span class=\"d\"># instalar y configurar</span>\n" +
      "<span class=\"d\">$</span> sudo azuldb sql                        <span class=\"d\"># consola SQL</span>\n" +
      "<span class=\"d\">$</span> sudo azuldb update                     <span class=\"d\"># versión nueva de AzulDB, con copia de respaldo antes</span>\n" +
      "<span class=\"d\">$</span> sudo azuldb config set db.access local <span class=\"d\"># también: private, public</span>\n" +
      "<span class=\"d\">$</span> sudo beto install azuldb               <span class=\"d\"># otra vez: ajusta el firewall</span>\n" +
      "<span class=\"d\">$</span> sudo beto remove azuldb                <span class=\"d\"># pregunta antes de borrar datos</span>",
    "g.in.note": "Los parches de seguridad de PostgreSQL se instalan solos cada mañana y AzulDB se reinicia solo. AzulDB nunca se actualiza por su cuenta. <code>sudo beto remove azuldb</code> conserva los datos salvo que confirmes escribiendo <code>delete</code>, y quita solo lo que agregó <code>beto install</code>. <code>beto status</code> muestra si AzulDB está en marcha, <code>beto backup</code> incluye sus bases de datos y <code>beto learn azuldb</code> muestra sus comandos diarios.",
    "g.up.h": "Actualizaciones",
    "g.up": "Los parches de seguridad de Debian se instalan automáticamente cada día. El resto de las actualizaciones, incluidas las versiones nuevas de BetoOS y de <code>beto</code>, se aplican con el comando de actualización estándar. Cuando <code>beto status</code> indique <b>Reboot required</b>, reinicia en un momento conveniente.",
    "g.up.cmd": "<span class=\"d\">$</span> sudo apt update &amp;&amp; sudo apt full-upgrade\n<span class=\"d\">$</span> sudo reboot          <span class=\"d\"># solo cuando beto status lo solicite</span>",
    "g.ts.h": "Acceso remoto con Tailscale (opcional)",
    "g.ts": "Tailscale asigna al servidor una dirección privada accesible desde cualquiera de tus dispositivos, sin abrir puertos en el router. No se instala por defecto. Su instalador de una línea todavía no reconoce BetoOS, por lo que se instala desde el repositorio de Tailscale para Debian 13:",
    "g.ts.note": "Después, <code>beto status</code> muestra la dirección de Tailscale. En la consola de administración de Tailscale, selecciona <b>Disable key expiry</b> para el servidor, de modo que permanezca conectado.",

    // Install
    "inst.k": "// instalación",
    "inst.h": "Instalar BetoOS",
    "inst.sub": "La instalación tarda de 5 a 10 minutos. Borra todo el disco seleccionado, así que pruébala primero en una máquina virtual o en una computadora sin datos importantes.",
    "inst.c1h": "Requisitos",
    "inst.c1": "<li>Una computadora Intel o AMD (amd64) que arranque en modo UEFI</li><li>2 GB de RAM o más (se recomiendan 8 GB)</li><li>Un disco de 20 GB o más, que será borrado</li><li>Conexión de red por cable con acceso a internet durante la instalación</li><li>Una memoria USB de 2 GB o más, que también será borrada</li>",
    "inst.c2h": "Probado en",
    "inst.c2": "<li>Dell OptiPlex 3060 (Intel Core i3 de 8.ª generación, 8 GB, SSD SATA)</li><li>QEMU/KVM con UEFI y Secure Boot activado</li><li>VirtualBox 7.2 con “Habilitar EFI” activado en la configuración de la máquina virtual</li>",
    "inst.s1h": "1. Descarga y verifica la ISO",
    "inst.s1": "Descarga la ISO desde la <a href=\"download.html\">página de descarga</a>. Para verificarla en Windows, abre PowerShell en tu carpeta de Descargas y ejecuta <code>Get-FileHash .\\betoos-1.2.0-beta.2-amd64.hybrid.iso</code>. El resultado debe coincidir con el SHA-256 publicado en la página de descarga.",
    "inst.s2h": "2. Grábala en una memoria USB con Rufus (Windows)",
    "inst.s2": "<li>Descarga <a href=\"https://rufus.ie/\">Rufus</a>, ábrelo y conecta la memoria USB.</li>" +
      "<li><b>Dispositivo</b>: selecciona la memoria USB. Confirma que sea la correcta, porque se borrará todo su contenido.</li>" +
      "<li><b>Elección de arranque</b>: haz clic en <b>SELECCIONAR</b> y elige <code>betoos-1.2.0-beta.2-amd64.hybrid.iso</code>.</li>" +
      "<li>Deja las demás opciones como las configura Rufus. En modo DD no se usan el esquema de partición, el sistema de destino ni el sistema de archivos.</li>" +
      "<li>Haz clic en <b>EMPEZAR</b>. Rufus mostrará el aviso <i>“Se ha detectado una imagen ISOHybrid”</i>. Selecciona <b>Escribir en modo Imagen DD</b> y haz clic en <b>OK</b>.</li>" +
      "<li>Confirma el aviso de que se borrarán todos los datos de la memoria USB y espera a que la barra de estado indique <b>PREPARADO</b>.</li>" +
      "<li>Si después Windows pide formatear la memoria USB, haz clic en <b>Cancelar</b>. Es lo esperado, ya que Windows no puede leer el sistema de archivos de Linux de la memoria.</li>",
    "inst.s2linux": "En Linux o macOS, usa <code>sudo dd if=betoos-1.2.0-beta.2-amd64.hybrid.iso of=/dev/sdX bs=4M status=progress</code> en lugar de Rufus, y reemplaza <code>/dev/sdX</code> por la memoria USB.",
    "inst.s3h": "3. Prepara la computadora",
    "inst.s3": "<li>Entra a la configuración de la BIOS/UEFI (en equipos Dell, presiona <b>F2</b> al encender).</li>" +
      "<li>Configura <b>SATA Operation</b> en <b>AHCI</b> en lugar de RAID; de lo contrario, el instalador no detecta el disco.</li>" +
      "<li>Configura el modo de arranque en <b>UEFI</b>. Secure Boot puede permanecer activado.</li>" +
      "<li>Conecta el cable de red.</li>",
    "inst.s4h": "4. Instala",
    "inst.s4": "<li>Arranca desde la memoria USB (en equipos Dell, presiona <b>F12</b> al encender y elige la memoria USB en la sección UEFI).</li>" +
      "<li>En el menú de BetoOS, selecciona <b>Install BetoOS</b>.</li>" +
      "<li>Elige la distribución del teclado, el nombre del equipo, tu nombre, nombre de usuario y contraseña, y el disco de destino. El instalador completa el resto de forma automática.</li>" +
      "<li>Al terminar la instalación, retira la memoria USB. La computadora se reinicia en BetoOS.</li>",
    "inst.s5h": "5. Primer inicio de sesión",
    "inst.s5": "Inicia sesión con tu usuario y ejecuta <code>sudo beto setup</code>. Configura la zona horaria, muestra la dirección IP para reservarla en el router, activa el firewall y, de forma opcional, configura los avisos al celular y los respaldos. Todos los comandos de <code>beto</code> se describen en la <a href=\"commands.html\">página de comandos</a>.",

    // Download
    "dlp.k": "// descarga",
    "dlp.h": "Descargar BetoOS",
    "dlp.sub": "La ISO contiene el instalador y un sistema live. Grábala en una memoria USB y sigue la <a href=\"install.html\">guía de instalación</a>.",
    "dlp.latest": "// versión más reciente",
    "dlp.date": "Beta pública · 18 de diciembre de 2026",
    "dlp.warn": "<strong>Versión beta.</strong> BetoOS funciona a diario en hardware real, pero todavía está en pruebas. <strong>La instalación borra todo el disco seleccionado</strong> sin una confirmación adicional. Pruébalo en una máquina virtual o en una computadora sin datos importantes.",
    "dlp.notes": "Notas de la versión",
    "dlp.pkgs": "Lista de paquetes",
    "dlp.copy": "copiar",
    "dlp.meta": "1.1 GB · amd64 · base Debian 13 · Linux 6.12",
    "dlp.update": "<b>¿Ya usas BetoOS?</b> No necesitas la ISO. Actualiza el sistema instalado con <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code>.",

    "hist.k": "// historial de versiones",
    "hist.h": "Historial de versiones",
    "hist.d": "14 de diciembre de 2026",
    "hist.d15": "15 de diciembre de 2026",
    "hist.latest": "Más reciente",
    "hist.d18": "18 de diciembre de 2026",
    "hist.latestiso": "Más reciente, con ISO",
    "hist.withiso": "Con ISO",
    "hist.r122": "<li><code>sudo beto wifi</code>: se conecta a redes wifi (WPA2, WPA3 y redes ocultas), prueba la conexión antes de guardarla y se reconecta sola después de reiniciar. <code>beto setup</code> la ofrece cuando no hay cable.</li>" +
      "<li>Los puertos de cable siempre están listos, aunque BetoOS se haya instalado por wifi. Con ambos conectados, el servidor usa el cable y sigue por wifi si se desconecta el cable.</li>" +
      "<li>La ISO incluye firmware para tarjetas wifi Intel, Realtek, MediaTek, Qualcomm Atheros y Broadcom.</li>" +
      "<li>AzulDB: <code>beto status</code> lo muestra, <code>beto backup</code> incluye todas sus bases de datos y <code>beto learn azuldb</code> muestra sus comandos diarios.</li>" +
      "<li>ISO nueva. Un servidor que ya tiene BetoOS recibe esta versión con <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code>.</li>",
    "hist.upd": "Solo actualización",
    "hist.first": "Primera beta pública",
    "hist.iso": "ISO más reciente",
    "hist.notes": "Notas de la versión e ISO",
    "hist.r120": "<li><code>sudo beto install azuldb</code>: instala la base de datos AzulDB (PostgreSQL 19) desde su propio repositorio firmado, la configura y abre el firewall solo para el acceso que elijas: este servidor, red local y Tailscale, o internet.</li>" +
      "<li><code>sudo beto remove azuldb</code>: la quita, pregunta antes de borrar datos y quita solo lo que agregó <code>beto install</code>.</li>" +
      "<li>Los parches de seguridad de PostgreSQL se instalan solos; AzulDB solo se actualiza cuando ejecutas <code>sudo azuldb update</code>.</li>" +
      "<li><code>beto ports</code> muestra el servidor de AzulDB por su nombre.</li>" +
      "<li>Se distribuye solo mediante <code>apt</code>. Un servidor instalado con la ISO 1.1.0-beta.1 la recibe con <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code>.</li>",
    "hist.r112": "<li><code>beto learn</code>: una hoja corta por tema (archivos, software, servicios, red, disco y usuarios) con los comandos que importan y datos reales del servidor.</li>" +
      "<li><code>beto learn tour</code>: un recorrido guiado de Linux en 22 pasos. Cada paso explica un comando, tú lo escribes y beto lo revisa antes de ejecutarlo. Se puede pausar y continuar después.</li>" +
      "<li>La pantalla de inicio de sesión sugiere <code>beto learn</code> hasta que se ejecuta <code>beto setup</code>.</li>" +
      "<li>Se distribuye solo mediante <code>apt</code>. Un servidor instalado con la ISO 1.1.0-beta.1 la recibe con <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code>.</li>",
    "hist.r110": "<li><code>beto backup</code>: respaldos en una memoria USB o disco externo, con límites de cantidad, tamaño y espacio libre. Incluye listado, eliminación, limpieza y restauración.</li>" +
      "<li><code>beto notify</code>: avisos al celular mediante ntfy cuando el servidor arranca, un disco falla, el CPU se sobrecalienta, el disco se llena, se requiere reiniciar, un servicio falla o un respaldo falla. También pueden enviarse mensajes propios desde scripts.</li>" +
      "<li><code>beto hardware</code>: inventario de hardware con modelo, número de serie, BIOS, CPU, ranuras de memoria, discos, adaptadores de red y gráficos.</li>" +
      "<li><code>beto ports</code>: puertos en escucha, el programa de cada uno y quién puede conectarse, evaluados contra las reglas del firewall.</li>" +
      "<li><code>beto setup</code> agrega dos pasos opcionales para los avisos al celular y los respaldos. Ambos están desactivados por defecto.</li>" +
      "<li><code>beto status</code> muestra la fecha y el tamaño del último respaldo.</li>",
    "hist.r102": "<li>La pantalla de inicio de sesión espera a la fuente de la consola y a la red, de modo que muestra la dirección IP correcta después de reiniciar.</li>" +
      "<li><code>beto status</code> muestra la dirección de Tailscale si está instalado, la temperatura del CPU, la salud del disco (SMART) y un aviso cuando una actualización requiere reiniciar.</li>" +
      "<li>Se distribuyó solo mediante <code>apt</code>; no se publicó una ISO para esta versión.</li>",
    "hist.r101": "<li>Instalador guiado: teclado, nombre del equipo, usuario, contraseña y disco, con particiones LVM automáticas.</li>" +
      "<li>Compatibilidad con Secure Boot mediante shim y GRUB firmados por Debian.</li>" +
      "<li>Servidor OpenSSH, firewall ufw, sudo y actualizaciones de seguridad de Debian automáticas.</li>" +
      "<li><code>beto status</code> y <code>beto setup</code>.</li>" +
      "<li>Repositorio de paquetes de BetoOS firmado.</li>"
  };

  function meta(name) {
    var m = document.querySelector('meta[name="' + name + '"]');
    return m ? m.content : "";
  }
  var META = {
    en: { title: document.title, desc: meta("description") },
    es: { title: meta("es-title") || document.title, desc: meta("es-description") || meta("description") }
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
    var d = document.querySelector('meta[name="description"]');
    if (d) d.content = META[lang].desc;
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
        setTimeout(function () { b.textContent = current === "es" ? ES["dlp.copy"] : EN["dlp.copy"]; }, 1500);
      });
    });
  });
})();
