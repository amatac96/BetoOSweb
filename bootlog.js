// BetoOS web — background for the hero: a faint, slowly scrolling boot log.
(function () {
  var box = document.querySelector(".bootlog");
  if (!box) return;

  var kernel = [
    "Linux version 6.12.121+deb13-amd64 (debian-kernel@lists.debian.org)",
    "Command line: BOOT_IMAGE=/vmlinuz-6.12.121+deb13-amd64 root=/dev/mapper/betoos--vg-root ro quiet",
    "x86/fpu: Supporting XSAVE feature 0x001: 'x87 floating point registers'",
    "BIOS-provided physical RAM map:",
    "efi: EFI v2.7 by Dell",
    "secureboot: Secure boot enabled",
    "smpboot: CPU0: Intel(R) Core(TM) i3-8100T CPU @ 3.10GHz (family: 0x6, model: 0x9e)",
    "Memory: 7812344K/8243712K available",
    "rcu: Hierarchical RCU implementation.",
    "ACPI: Core revision 20240827",
    "PCI: Using configuration type 1 for base access",
    "ahci 0000:00:17.0: AHCI 0001.0301 32 slots 4 ports 6 Gbps",
    "ata1: SATA link up 6.0 Gbps (SStatus 133 SControl 300)",
    "sd 0:0:0:0: [sda] 250069680 512-byte logical blocks: (128 GB/119 GiB)",
    "r8169 0000:01:00.0 eth0: RTL8168h/8111h, link up 1000Mbps",
    "EXT4-fs (dm-1): mounted filesystem with ordered data mode",
    "microcode: Current revision: 0x000000f8",
    "random: crng init done"
  ];
  var units = [
    "Started systemd-journald.service - Journal Service.",
    "Finished systemd-udev-trigger.service - Coldplug All udev Devices.",
    "Activated swap dev-mapper-betoos\\x2d\\x2dvg\\x2dswap.swap.",
    "Mounted boot.mount - /boot.",
    "Mounted boot-efi.mount - /boot/efi.",
    "Reached target local-fs.target - Local File Systems.",
    "Started systemd-timesyncd.service - Network Time Synchronization.",
    "Finished lvm2-monitor.service - Monitoring of LVM2 mirrors.",
    "Started dbus.service - D-Bus System Message Bus.",
    "Started cron.service - Regular background program processing daemon.",
    "Finished networking.service - Raise network interfaces.",
    "Reached target network-online.target - Network is Online.",
    "Started ufw.service - Uncomplicated firewall.",
    "Started ssh.service - OpenBSD Secure Shell server.",
    "Started fstrim.timer - Discard unused filesystem blocks once a week.",
    "Started apt-daily-upgrade.timer - Daily apt upgrade and clean activities.",
    "Started unattended-upgrades.service - Unattended Upgrades Shutdown.",
    "Started getty@tty1.service - Getty on tty1.",
    "Reached target multi-user.target - Multi-User System.",
    "Welcome to BetoOS 1.0.0-beta.1!"
  ];

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function stamp(t) {
    var s = t.toFixed(6);
    return "[" + "            ".slice(0, 12 - s.length) + s + "]";
  }

  function block(offset) {
    var html = [], t = 0, k = offset, u = offset;
    for (var i = 0; i < 70; i++) {
      if (i % 3 === 2) {
        html.push('<span class="ok">[  OK  ]</span> ' + esc(units[u++ % units.length]));
      } else {
        t += Math.random() * 0.35;
        html.push('<span class="ts">' + stamp(t) + "</span> " + esc(kernel[k++ % kernel.length]));
      }
    }
    var b = html.join("\n");
    return "<pre>" + b + "\n" + b + "</pre>";   // two copies: the scroll loops without a jump
  }
  // Two columns (left and right), each starting at a different line
  box.innerHTML = block(0) + block(7);
})();
