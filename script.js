// Tanggal acara: 1 Desember 2026 pukul 07.30 WIB (UTC+7)
const eventDate = new Date("2026-12-01T07:30:00+07:00");

const elements = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  message: document.getElementById("countdown-message")
};

function updateCountdown() {
  const now = new Date();
  const distance = eventDate.getTime() - now.getTime();

  if (distance <= 0) {
    elements.days.textContent = "00";
    elements.hours.textContent = "00";
    elements.minutes.textContent = "00";
    elements.seconds.textContent = "00";
    elements.message.textContent = "Hari wisuda telah tiba. Sampai bertemu di acara!";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  elements.days.textContent = String(days).padStart(2, "0");
  elements.hours.textContent = String(hours).padStart(2, "0");
  elements.minutes.textContent = String(minutes).padStart(2, "0");
  elements.seconds.textContent = String(seconds).padStart(2, "0");
  elements.message.textContent = "";
}

updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById("currentYear").textContent = new Date().getFullYear();

// Membuat file kalender (.ics) langsung di browser pengunjung.
document.getElementById("calendarButton").addEventListener("click", () => {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Undangan Wisuda UCA 2026//ID",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:wisuda-uca-2026-1201@example.com",
    "DTSTAMP:20260101T000000Z",
    "DTSTART:20261201T003000Z",
    "SUMMARY:Wisuda Universitas Cendekia Abditama 2026",
    "DESCRIPTION:Mewujudkan Generasi Cendekia yang Mengukir Prestasi, Melahirkan Inovasi, dan Menginspirasi Negeri.",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\\r\\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Undangan-Wisuda-UCA-2026.ics";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});
