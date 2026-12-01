/* Utsman Agent: tombol paket mengisi formulir; formulir membuka WhatsApp atau email
   dengan pesan yang sudah terisi, dalam bahasa yang sedang dipilih. */
(function () {
  'use strict';

  var form = document.getElementById('demo-form');
  if (!form) return;

  var EMAIL = 'bahzimadina@gmail.com';
  var WA = (form.getAttribute('data-wa') || '').replace(/\D/g, '');

  var planSelect = document.getElementById('f-plan');
  var nameInput = document.getElementById('f-name');
  var clinicInput = document.getElementById('f-clinic');
  var timeInput = document.getElementById('f-time');
  var note = document.getElementById('form-note');
  var waBtn = form.querySelector('[data-send="wa"]');
  var emailBtn = form.querySelector('[data-send="email"]');

  var MSG = {
    id: {
      hello: 'Halo tim Utsman Agent,',
      intro: 'Saya ingin menjadwalkan demo.',
      name: 'Nama',
      clinic: 'Klinik/apotek dan kota',
      plan: 'Yang ingin dibahas',
      time: 'Waktu luang',
      none: 'belum ditentukan',
      thanks: 'Terima kasih.',
      subject: 'Permintaan demo Utsman Agent',
      sentWa: 'WhatsApp terbuka di tab baru dengan pesan yang sudah terisi. Tinggal tekan kirim.',
      sentMail: 'Pesan sudah disiapkan di aplikasi email Anda. Kalau tidak terbuka, kirim langsung ke ' + EMAIL + '.',
      mailHint: 'Aplikasi email Anda akan terbuka dengan pesan yang sudah terisi.',
      orEmail: 'atau kirim lewat email'
    },
    en: {
      hello: 'Hello Utsman Agent team,',
      intro: 'I would like to schedule a demo.',
      name: 'Name',
      clinic: 'Clinic/pharmacy and city',
      plan: 'Topic',
      time: 'Preferred time',
      none: 'not set yet',
      thanks: 'Thank you.',
      subject: 'Utsman Agent demo request',
      sentWa: 'WhatsApp opened in a new tab with your message filled in. Just press send.',
      sentMail: 'Your email app has the message ready. If it did not open, write to ' + EMAIL + '.',
      mailHint: 'Your email app will open with the message filled in.',
      orEmail: 'or send by email'
    }
  };

  function t() { return MSG[document.documentElement.lang === 'en' ? 'en' : 'id']; }

  // Ada nomor WhatsApp: tombol WhatsApp jadi utama, email jadi tombol teks.
  function setupButtons() {
    if (WA) {
      waBtn.hidden = false;
      emailBtn.className = 'btn btn-text btn-block';
      emailBtn.querySelector('span').textContent = t().orEmail;
      note.textContent = '';
    } else {
      note.textContent = t().mailHint;
    }
  }
  setupButtons();
  document.addEventListener('utsman:lang', setupButtons);

  // Tombol di bagian harga: pilih paket di formulir, lalu gulir ke sana
  document.querySelectorAll('[data-plan]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      planSelect.value = btn.getAttribute('data-plan');
      document.getElementById('demo').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { nameInput.focus({ preventScroll: true }); }, 450);
    });
  });

  function check(input) {
    var ok = input.value.trim() !== '';
    var err = document.getElementById(input.id + '-err');
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (err) err.hidden = ok;
    return ok;
  }

  [nameInput, clinicInput].forEach(function (el) {
    el.addEventListener('input', function () {
      if (el.getAttribute('aria-invalid') === 'true') check(el);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var okName = check(nameInput);
    var okClinic = check(clinicInput);
    if (!okName || !okClinic) {
      (okName ? clinicInput : nameInput).focus();
      return;
    }

    var m = t();
    var planText = planSelect.options[planSelect.selectedIndex].text;
    var body = [
      m.hello,
      '',
      m.intro,
      '',
      m.name + ': ' + nameInput.value.trim(),
      m.clinic + ': ' + clinicInput.value.trim(),
      m.plan + ': ' + planText,
      m.time + ': ' + (timeInput.value.trim() || m.none),
      '',
      m.thanks
    ].join('\n');

    var via = e.submitter && e.submitter.getAttribute('data-send');
    if (WA && via !== 'email') {
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(body), '_blank', 'noopener');
      note.textContent = m.sentWa;
    } else {
      window.location.href = 'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent(m.subject + ': ' + clinicInput.value.trim()) +
        '&body=' + encodeURIComponent(body);
      note.textContent = m.sentMail;
    }
  });
})();
