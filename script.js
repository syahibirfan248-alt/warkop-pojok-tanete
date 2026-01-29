function showSection(id) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => sec.style.display = 'none'); // sembunyikan semua
  document.getElementById(id).style.display = 'block'; // tampilkan section yang dipilih
}

