// BetoOS web: English / Spanish switch.
// The English text lives in the HTML pages; this file holds the Spanish version.
// Terminal screens stay in English because BetoOS itself is in English.
(function () {
  var ES = {
    // Shared
    "strip": "BetoOS está en <strong>beta pública</strong> (1.3.0-beta.3). Pruébalo en una computadora de repuesto o en una máquina virtual antes de depender de él.",
    "nav.home": "Inicio", "nav.guide": "Comando beto", "nav.install": "Instalar", "nav.download": "Descargar",
    "nav.azuldb": "AzulDB",
    "az.k": "// software opcional",
    "az.h": "AzulDB en BetoOS",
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
    "lic.k": "// licencia",
    "lic.h": "Licencia y código fuente",
    "lic.p1": "Los componentes de BetoOS (el comando <code>beto</code>, el paquete <code>betoos-base</code> y la configuración de construcción) se publican bajo la <a href=\"https://www.gnu.org/licenses/gpl-3.0.html\">Licencia Pública General de GNU v3.0</a>. Puedes usarlos, estudiarlos, compartirlos y modificarlos.",
    "lic.p2": "La ISO también contiene paquetes de Debian, cada uno con su propia licencia de software libre (GPL, LGPL, MIT, BSD y otras). Sus licencias se encuentran en <code>/usr/share/doc/*/copyright</code> en cualquier sistema instalado.",
    "lic.p3": "<b>Código fuente.</b> El código fuente de cada paquete de Debian de esta versión está disponible en <a href=\"https://sources.debian.org/\">sources.debian.org</a> y <a href=\"https://snapshot.debian.org/\">snapshot.debian.org</a>, con las versiones exactas de la <a href=\"https://github.com/amatac96/BetoOSweb/releases/download/v1.3.0-beta.3/betoos-1.3.0-beta.3-amd64.packages.txt\">lista de paquetes</a>. Durante al menos tres años después de esta versión, también puede solicitarse una copia del código fuente completo correspondiente <a href=\"https://github.com/amatac96/BetoOSweb/issues\">abriendo un issue</a>.",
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
    "inst.c2": "<li>Dell OptiPlex 3060 (Intel Core i3 de 8.ª generación, 8 GB, SSD SATA)</li><li>Laptop ASUS TUF Gaming F15 FX506HC (Intel Core i5 de 11.ª generación, 24 GB, SSD NVMe, wifi MediaTek, NVIDIA RTX 3050), instalada por wifi y con BetoOS Desktop</li><li>QEMU/KVM con UEFI y Secure Boot activado</li><li>VirtualBox 7.2 con “Habilitar EFI” activado en la configuración de la máquina virtual</li>",
    "inst.s1h": "1. Descarga y verifica la ISO",
    "inst.s1": "Descarga la ISO desde la <a href=\"download.html\">página de descarga</a>. Para verificarla en Windows, abre PowerShell en tu carpeta de Descargas y ejecuta <code>Get-FileHash .\\betoos-1.3.0-beta.3-amd64.hybrid.iso</code>. El resultado debe coincidir con el SHA-256 publicado en la página de descarga.",
    "inst.s2h": "2. Grábala en una memoria USB con Rufus (Windows)",
    "inst.s2": "<li>Descarga <a href=\"https://rufus.ie/\">Rufus</a>, ábrelo y conecta la memoria USB.</li>" +
      "<li><b>Dispositivo</b>: selecciona la memoria USB. Confirma que sea la correcta, porque se borrará todo su contenido.</li>" +
      "<li><b>Elección de arranque</b>: haz clic en <b>SELECCIONAR</b> y elige <code>betoos-1.3.0-beta.3-amd64.hybrid.iso</code>.</li>" +
      "<li>Deja las demás opciones como las configura Rufus. En modo DD no se usan el esquema de partición, el sistema de destino ni el sistema de archivos.</li>" +
      "<li>Haz clic en <b>EMPEZAR</b>. Rufus mostrará el aviso <i>“Se ha detectado una imagen ISOHybrid”</i>. Selecciona <b>Escribir en modo Imagen DD</b> y haz clic en <b>OK</b>.</li>" +
      "<li>Confirma el aviso de que se borrarán todos los datos de la memoria USB y espera a que la barra de estado indique <b>PREPARADO</b>.</li>" +
      "<li>Si después Windows pide formatear la memoria USB, haz clic en <b>Cancelar</b>. Es lo esperado, ya que Windows no puede leer el sistema de archivos de Linux de la memoria.</li>",
    "inst.s2linux": "En Linux o macOS, usa <code>sudo dd if=betoos-1.3.0-beta.3-amd64.hybrid.iso of=/dev/sdX bs=4M status=progress</code> en lugar de Rufus, y reemplaza <code>/dev/sdX</code> por la memoria USB.",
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
      "<li>Repositorio de paquetes de BetoOS firmado.</li>",
    // Home (2026 redesign), desktop page, AzulDB screenshots
    "nav.desktop": "Escritorio",
    "h.h1": "Debian completo.<br>Ligero.<br><span class=\"g\">Hecho para homelabs.</span>",
    "h.shot": "tty1: beto status al iniciar sesión",
    "p.core": "LA BASE",
    "p.opt": "OPCIONAL",
    "p.c1h": "Servidor",
    "p.c2h": "Escritorio",
    "n.ram": "de RAM en reposo",
    "n.pkgs": "paquetes, todos de Debian",
    "n.note": "Medido en una máquina virtual con 1.3.0-beta.1, sin el escritorio ni AzulDB.",
    "s.cmds": "<div><code>beto status</code><span>Red, memoria, salud del disco, firewall y actualizaciones</span></div><div><code>sudo beto setup</code><span>Zona horaria, red, firewall, alertas y respaldos</span></div><div><code>sudo beto wifi</code><span>Conectarse a una red wifi</span></div><div><code>sudo beto ports</code><span>Puertos abiertos y quién puede entrar</span></div><div><code>sudo beto backup run</code><span>Respaldar a una memoria USB o disco externo</span></div><div><code>sudo beto notify setup</code><span>Alertas en tu celular con ntfy</span></div><div><code>beto hardware</code><span>Modelo, CPU, ranuras de memoria y discos</span></div><div><code>beto learn</code><span>Una introducción guiada a Linux</span></div>",
    "d.shot": "BetoOS Desktop",
    "u.k": "// para qué sirve",
    "u.c1h": "Bases de datos",
    "u.c2h": "Servicios propios",
    "u.c3h": "Aprender Linux",
    "u.c4h": "Equipos viejos",
    "c.k": "// comparación",
    "c.table": "<tr><th></th><th>BetoOS</th><th>Debian 13 netinst</th><th>Ubuntu Server</th></tr><tr><td>Preguntas del instalador</td><td>5</td><td>Muchas</td><td>Varias</td></tr><tr><td>SSH en el primer arranque</td><td class=\"yes\">Sí</td><td>Opcional</td><td>Opcional</td></tr><tr><td>Firewall</td><td class=\"yes\">Activo con una pregunta</td><td class=\"no\">No instalado</td><td>Instalado, apagado</td></tr><tr><td>Parches de seguridad automáticos</td><td class=\"yes\">Sí</td><td class=\"no\">No</td><td class=\"yes\">Sí</td></tr><tr><td>Respaldos y alertas al celular</td><td class=\"yes\">Incluidos</td><td class=\"no\">Herramientas aparte</td><td class=\"no\">Herramientas aparte</td></tr><tr><td>Escritorio</td><td class=\"yes\">Opcional, un comando para poner o quitar</td><td>Se elige al instalar</td><td class=\"no\">Instalación aparte</td></tr><tr><td>Snap y cloud-init</td><td class=\"no\">No</td><td class=\"no\">No</td><td>Sí</td></tr><tr><td>Hardware probado</td><td>Una PC de escritorio, una laptop y máquinas virtuales</td><td class=\"yes\">Muy amplio</td><td class=\"yes\">Muy amplio</td></tr>",
    "cta.dl": "Descargar 1.3.0-beta.3",
    "cta.guide": "Guía de instalación",
    "foot.lic": "Licencia y código fuente",
    "foot.rel": "Todas las versiones",
    "foot.repo": "Repositorio de paquetes",
    "az.f0": "Capturas por SSH de una máquina virtual con BetoOS 1.3.0-beta.1.",
    "az.f1": "<b>Tres preguntas.</b> El puerto, quién se puede conectar y una contraseña. Antes pregunta el idioma.",
    "az.f2": "<b>Listo.</b> El firewall abre el puerto de la base de datos solo para las redes que elegiste.",
    "az.f3": "<b>azuldb status.</b> Versión, carpeta de datos, acceso y si está funcionando.",
    "az.f4": "<b>beto ports.</b> AzulDB aparece por su nombre, con quién puede conectarse.",
    "dk.tag": "OPCIONAL · DESDE 1.3",
    "dk.shot": "BetoOS Desktop: barra abajo",
    "dk.n1": "de descarga",
    "dk.n3": "de RAM en reposo",
    "dk.n4": "comando para quitarlo",
    "dk.note": "Medido en una máquina virtual. Para instalarlo se necesitan unos 6 GB libres.",
    "dk.g.k": "// pantallas",
    "dk.c.k": "// desde la consola",
    "dk.c.cmds": "<div><code>beto desktop</code><span>Muestra el aspecto actual</span></div><div><code>beto desktop layout dock</code><span>Un dock flotante (o <code>bar</code>, la de fábrica)</span></div><div><code>beto desktop effects solid</code><span>Barra y dock sólidos (o <code>transparent</code>)</span></div><div><code>beto desktop accent blue</code><span>Verde, azul, ámbar o morado</span></div>",
    "dk.r.k": "// de vuelta a la consola",
    "dk.r.shot": "Después de quitarlo: otra vez la consola",
    "hist.r132": "<li>El escritorio muestra el logo de BetoOS en Configuración, en Sistema y Acerca de. <code>sudo beto remove desktop</code> devuelve el logo de Debian.</li><li>El escritorio incluye el servicio de firmware: Seguridad del dispositivo funciona en Configuración y Software puede ofrecer actualizaciones de firmware de la computadora.</li><li>Probado en una laptop ASUS TUF Gaming F15, instalada por wifi y con BetoOS Desktop.</li><li>ISO nuevo. Una computadora que ya tiene BetoOS recibe esta versión con <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code>.</li>",
    "hist.r131": "<li><code>sudo beto install desktop</code> ahora también pasa al escritorio la red wifi elegida en el instalador, así la computadora se reconecta sola después de reiniciar. Antes sólo se pasaban las redes agregadas con <code>beto wifi</code>.</li><li><code>sudo beto remove desktop</code> deja esa red exactamente como la dejó el instalador.</li><li>ISO nuevo. Una computadora que ya tiene BetoOS recibe esta versión con <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code>.</li>",
    "hist.r130": "<li><code>sudo beto install desktop</code>: un escritorio GNOME opcional con el estilo de BetoOS, Firefox, Archivos, Software con Flathub y la app de BetoOS. Wifi, Bluetooth, sonido, impresoras y memorias USB funcionan desde el escritorio. <a href=\"desktop.html\">Más sobre el escritorio</a>.</li><li><code>sudo beto remove desktop</code>: quita todo lo que instaló el escritorio y deja el servidor exactamente como estaba, red incluida. Se niega a ejecutarse desde dentro del escritorio.</li><li><code>beto desktop</code>: barra o dock, sólido o transparente, y el color de acento, desde la consola.</li><li><code>beto status</code> cuenta las actualizaciones igual que <code>apt list --upgradable</code>.</li><li>ISO nuevo. Un servidor que ya tiene BetoOS recibe esta versión con <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code>.</li>",
    // Professional copy (rev 2)
    "h.lead": "BetoOS es un sistema operativo de servidor basado en Debian 13, diseñado para convertir cualquier computadora en un servidor doméstico confiable. Se instala en minutos, se administra desde cualquier lugar por SSH y deja todos los recursos para los servicios que importan.",
    "h.dl": "Descargar BetoOS",
    "h.see": "Conoce sus funciones",
    "p.k": "// la plataforma",
    "p.h": "Una base sólida. Lista para crecer contigo.",
    "p.sub": "Cada instalación comienza como un servidor limpio y enfocado. Cuando tus necesidades cambien, agrega un escritorio completo o una base de datos ya configurada con un solo comando, y quítalos con la misma facilidad.",
    "p.c1": "Rápido, seguro y fácil de administrar. SSH, firewall, actualizaciones de seguridad automáticas, respaldos y alertas al celular, listos desde el primer arranque.",
    "p.c1go": "Conoce el servidor →",
    "p.c2": "Un escritorio GNOME moderno con el diseño de BetoOS, para equipos que también necesitan pantalla. Tu servidor sigue funcionando debajo.",
    "p.c2go": "Conoce el escritorio →",
    "p.c3": "PostgreSQL 19, diseñado junto con BetoOS para trabajar como uno solo. Seguro desde el primer minuto, con acceso limitado a las redes que elijas.",
    "p.c3go": "Conoce AzulDB →",
    "n.disk": "en disco tras la instalación",
    "n.q": "preguntas para instalar",
    "s.k": "// servidor",
    "s.h": "Todo lo que un servidor doméstico necesita. Nada más.",
    "s.p": "BetoOS toma desde el primer día las decisiones que un servidor necesita, para que te concentres en lo que quieres ejecutar. Revisa el estado de todo el sistema con <code>beto status</code> y resuelve las tareas diarias con un solo comando.",
    "s.list": "<li>Acceso remoto seguro con SSH</li><li>Firewall activado en un paso</li><li>Parches de seguridad de Debian cada día</li><li>Respaldos automáticos a discos externos</li><li>Alertas al instante en tu celular</li><li>Red por cable y wifi</li>",
    "s.btn": "Conoce el comando beto →",
    "d.k": "// escritorio",
    "d.h": "Un escritorio completo, cuando lo necesites.",
    "d.sub": "Convierte tu servidor en una computadora completa con un solo comando. Wifi, Bluetooth, sonido, impresoras y memorias USB funcionan desde el primer momento, mientras todos los servicios del servidor siguen activos. ¿Cambiaste de opinión? Un comando te regresa a la consola.",
    "d.t1": "<b>App de BetoOS.</b> La salud de tu servidor de un vistazo.",
    "d.t2": "<b>Configuración.</b> Wifi, Bluetooth, sonido e impresoras en un solo lugar.",
    "d.t3": "<b>A tu manera.</b> Una barra inferior o un dock flotante.",
    "d.more": "Conoce BetoOS Desktop →",
    "a.k": "// base de datos",
    "a.h": "AzulDB. Diseñado junto con BetoOS.",
    "a.p": "AzulDB es un servidor PostgreSQL 19 desarrollado a la par de BetoOS para que ambos funcionen como un solo sistema. Un solo comando lo instala, lo configura y abre el firewall solo para las redes que elijas, sin configuración manual.",
    "a.list": "<li>Privado por defecto: red de casa y Tailscale</li><li>Parches de seguridad de PostgreSQL automáticos</li><li>Todas las bases incluidas en <code>beto backup</code></li><li>Su estado en vivo en <code>beto status</code></li>",
    "a.also": "AzulDB también está disponible por separado para Debian y Windows, y pronto para macOS. <a href=\"https://amatac96.github.io/AzulDBweb/\">Visita el sitio de AzulDB</a>.",
    "a.btn": "AzulDB en BetoOS →",
    "u.h": "Hecho para el servidor de tu casa",
    "u.sub": "Una base confiable para una computadora que trabaja todo el día y se administra a distancia.",
    "u.c1": "PostgreSQL con AzulDB, accesible solo desde tu red.",
    "u.c2": "Archivos, respaldos, aplicaciones web y domótica sobre una base limpia.",
    "u.c3": "Debian puro, con <code>beto learn</code> para guiar tus primeros pasos.",
    "u.c4": "Dale una segunda vida a una PC antigua como un servidor capaz.",
    "c.h": "Cómo se compara BetoOS",
    "c.cap": "Debian y Ubuntu funcionan en mucho más hardware y ofrecen soporte a largo plazo. BetoOS está pensado para quien prefiere Debian y quiere un servidor listo para usar desde el primer arranque.",
    "cta.h": "Empieza tu homelab hoy.",
    "cta.p": "Descarga el ISO de 1.1 GB, con el instalador y un sistema en vivo. Te recomendamos probarlo primero en una máquina virtual.",
    "dk.h1": "El poder de un servidor.<br>La comodidad de un escritorio.",
    "dk.sub": "BetoOS Desktop agrega un escritorio GNOME moderno a tu servidor con un solo comando. Todos los servicios siguen funcionando exactamente igual, y cuando ya no lo necesites, un comando lo quita por completo.",
    "dk.n2": "de espacio en disco",
    "dk.i.k": "// incluido",
    "dk.i.h": "Todo lo que necesitas, listo desde el inicio",
    "dk.i.p": "GNOME en Wayland con un diseño cuidado de BetoOS: tema oscuro, acentos verdes, la tipografía Inter e íconos Reversal. Abre directo en tu escritorio, listo para trabajar.",
    "dk.i.list": "<li>Navegador Firefox</li><li>Archivos, con memorias USB</li><li>Terminal y editor de texto</li><li>Visores de imágenes, PDF y video</li><li>Centro de software con Flathub</li><li>Wifi, Bluetooth, sonido e impresoras</li>",
    "dk.i.cap": "<b>Aplicaciones.</b> Todas tus apps y ventanas abiertas, a un clic.",
    "dk.a.k": "// app de BetoOS",
    "dk.a.h": "Tu servidor, de un vistazo",
    "dk.a.p": "La app de BetoOS lleva todo lo que muestra <code>beto status</code> a una ventana clara y sencilla: sistema, red, firewall, actualizaciones y respaldos. También te permite personalizar el escritorio.",
    "dk.a.list": "<li>Actualiza con un clic</li><li>Respalda al instante</li><li>Estado de cable, wifi y Tailscale</li><li>Diseño y color de acento</li>",
    "dk.a.cap": "<b>App de BetoOS.</b> La vista de inicio.",
    "dk.g.h": "Míralo en acción",
    "dk.g.sub": "Capturas de BetoOS 1.3.0-beta.1 en una máquina virtual.",
    "dk.g1": "<b>Inicio de sesión.</b> Una pantalla limpia con el logo de BetoOS.",
    "dk.g2": "<b>Dock.</b> Un dock flotante, si lo prefieres a la barra.",
    "dk.g3": "<b>Wifi.</b> Las redes configuradas con <code>beto wifi</code> pasan solas al escritorio.",
    "dk.g4": "<b>Memorias USB.</b> Se abren en Archivos en cuanto las conectas.",
    "dk.g5": "<b>Firefox.</b> Un navegador web completo, incluido.",
    "dk.g6": "<b>Software.</b> Miles de aplicaciones desde Flathub.",
    "dk.c.h": "Personalízalo desde la terminal",
    "dk.c.p": "La apariencia pertenece a tu usuario, así que no necesitas <code>sudo</code>. Las mismas opciones están en la app de BetoOS.",
    "dk.r.h": "Quítalo sin dejar rastro",
    "dk.r.p": "Antes de instalar, BetoOS guarda una foto de tu servidor. Al quitar el escritorio lo restaura con exactitud: los mismos paquetes, la misma configuración de red y el inicio de sesión en consola.",
    "dk.r.list": "<li>beto, los respaldos y AzulDB siguen activos</li><li>SSH y Tailscale quedan intactos</li><li>El wifi vuelve a <code>beto wifi</code></li><li>Protegido contra quitarlo desde el escritorio</li>",
    "dk.hw": "<b>Hardware.</b> BetoOS Desktop se probó en máquinas virtuales, incluyendo wifi, Bluetooth, sonido, memorias USB e impresoras, y funciona a diario en una laptop ASUS TUF Gaming F15 (Intel Core i5 de 11.ª generación, 24 GB, SSD NVMe, wifi MediaTek, NVIDIA RTX 3050 con gráficos híbridos). Las pruebas en más laptops continúan. Requiere BetoOS 1.3 o posterior: actualiza con <code>sudo apt update &amp;&amp; sudo apt full-upgrade</code>.",
    "az.lead": "Un servidor de base de datos PostgreSQL diseñado junto con BetoOS para trabajar como un solo sistema. BetoOS lo instala en minutos con un solo comando: <code>sudo beto install azuldb</code>.",
    "az.o.sub": "AzulDB también es un producto independiente. Funciona en otros sistemas, donde los pasos que <code>beto</code> automatiza se hacen a mano."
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
