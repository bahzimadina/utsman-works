/* Utsman Agent: dua bahasa (id / en).
   Teks bahasa Indonesia ada langsung di HTML dan disimpan sebagai cadangan saat halaman dimuat,
   jadi kamus di sini hanya berisi bahasa Inggris.
   Pilihan bahasa disimpan di localStorage dan di URL (?lang=en).
   data-i18n="kunci"              -> isi elemen
   data-i18n-attr="attr:kunci;.." -> atribut (alt, placeholder, aria-label, content) */
(function () {
  'use strict';

  var EN = {
    'meta.title': 'Utsman Agent: Medical Records Filled In by Voice',
    'meta.desc': 'A small device on the consultation desk that turns your dictation into a SOAP note with ICD-10 codes, sends procedures and prescriptions to the cashier and pharmacy, and messages dosing instructions to the patient on WhatsApp. Your current EMR stays in place.',

    'announce.text': 'The Utsman prototype can already listen and show its status on a doctor’s desk.',
    'announce.link': 'Read the notes (Indonesian)',
    'trust.aria': 'Compliance and security',
    'trust.1': 'No. 27/2022 data protection',
    'trust.2': 'No. 24/2022 medical records',
    'trust.3.b': 'Voice',
    'trust.3': 'never stored',
    'safe.1.h': 'Voice is never stored',
    'safe.2.h': 'Identities are masked',
    'safe.3.h': 'The doctor decides',
    'safe.4.h': 'Keep your current EMR',
    'foot.product': 'Product',
    'foot.more': 'More',
    'skip': 'Skip to content',
    'nav.aria': 'Page sections',
    'nav.how': 'How it works',
    'nav.safety': 'Privacy',
    'nav.price': 'Pricing',
    'nav.faq': 'FAQ',
    'nav.cta': 'Book a demo',
    'lang.aria': 'Choose language',

    'hero.h1': 'Just speak. The medical record fills itself in.',
    'hero.lede': 'Utsman is a voice assistant on your consultation desk. He listens to your dictation, drafts a SOAP note with ICD&#8209;10 codes, then sends procedures and prescriptions to the cashier and pharmacy. Your current EMR stays in place.',
    'hero.cta1': 'Book a 15-minute demo',
    'hero.cta2': 'See how it works',
    'fact1.l': 'SOAP draft ready',
    'fact1.v': '&plusmn;5 sec',
    'fact2.l': 'Typing time saved per day',
    'fact2.v': '&plusmn;45 min',
    'fact3.l': 'Installed and ready',
    'fact3.v': '3 days',

    'card.aria': 'Example: a doctor’s dictation becomes a SOAP note',
    'card.live': 'Utsman is listening',
    'card.patient': 'Mrs. S, 34 y',
    'card.quote': '&ldquo;Productive cough for four days, mild fever. Temp 37.6, pharynx hyperemic. URTI. Nebulizer, ambroxol three times daily, follow-up in three days.&rdquo;',
    'card.s': 'Productive cough 4 days, mild fever',
    'card.o': 'Temp <span class="num">37.6 &deg;C</span>, hyperemic pharynx',
    'card.a': 'Acute URTI <span class="code">J06.9</span>',
    'card.p': 'Nebulizer, ambroxol <span class="num">3&times;1</span>, follow-up in 3 days',
    'card.wait': 'All drafted, Doc. Save it?',
    'card.ok': 'OK, save',
    'card.cap': 'Example URTI case. Patient details are illustrative only.',

    'meet.aria': 'Meet Utsman',
    'meet.alt': 'Utsman, a smiling man in a black peci cap and a navy shirt',
    'meet.quote': '&ldquo;I’m Utsman. My job is to listen, take notes, and send reminders. Medical decisions stay with the doctor.&rdquo;',
    'meet.by': 'Utsman, your desk-side assistant',

    'how.h2': 'One dictation, three desks covered',
    'how.lede': 'The exam often takes just a few minutes. What takes long is retyping the same thing into the EMR, the cashier slip, and the pharmacy log.',
    'how.s1.h': 'In the exam room',
    'how.s1.p': 'Talk as you normally would: complaints, vital signs, diagnosis, procedures, and prescriptions. A SOAP draft appears on screen. Check it, then say &ldquo;OK, save&rdquo;.',
    'how.s2.h': 'At the cashier and pharmacy',
    'how.s2.p': 'Procedures like nebulization or wound care go straight onto the bill, so nothing goes uncharged. The prescription reaches the pharmacy before the patient leaves the room, already checked for drug interactions.',
    'how.s3.h': 'On the patient’s WhatsApp',
    'how.s3.p': 'Patients get dosing instructions they can reread at home, plus a reminder the day before their follow-up visit.',
    'device.alt': 'The Utsman prototype on a desk, its round screen showing Utsman’s face and the word Mendengarkan (Listening)',
    'device.cap': 'The Utsman prototype on a doctor’s desk',

    'safe.h2': 'Patient data stays in your hands',
    'safe.p': 'Follows Indonesia’s Personal Data Protection Law (UU PDP No. 27/2022) and Health Ministry Regulation No. 24/2022 on Medical Records.',
    'safe.1': 'Voice recordings are deleted as soon as they become text.',
    'safe.2': 'Patient names and identifiers are masked before AI processing.',
    'safe.3': 'Nothing is saved to the EMR without the doctor’s approval.',
    'safe.4': 'Utsman connects to your existing EMR. No data migration needed.',

    'price.h2': 'Start with a 7-day trial',
    'price.lede': 'Try it in your own practice for a week, then decide.',
    'plan1.h': '7-day trial',
    'plan1.p': 'The device is set up in one consultation room with your clinic’s fee and drug lists.',
    'plan1.note': 'deposit',
    'plan1.btn': 'Request a trial',
    'plan2.h': 'One-room package',
    'plan2.p': 'Device, installation, connection to your EMR, cashier, and WhatsApp, plus training for doctors and staff.',
    'plan2.note': 'then <span class="num">Rp600.000</span>/month from month two',
    'plan2.btn': 'Choose this package',
    'plan3.h': 'Add a room or pharmacy',
    'plan3.p': 'For a second clinic room, dental, maternal and child health, or a pharmacy desk. All linked to the same cashier.',
    'plan3.note': '<span class="num">Rp450.000</span>/month per device',
    'plan3.btn': 'Ask about it',
    'tl.aria': 'Installation schedule',
    'tl.1.d': 'Day 0',
    'tl.1.t': '15-minute demo between patients',
    'tl.2.d': 'Days 1 and 2',
    'tl.2.t': 'We enter your fee and drug lists',
    'tl.3.d': 'Day 3',
    'tl.3.t': 'Device installed, doctors and staff trained',

    'faq.h2': 'Common questions',
    'faq.q1': 'Do we have to replace our EMR?',
    'faq.a1': 'No. Utsman connects to the EMR you already use. Patient history and reporting stay as they are.',
    'faq.q2': 'Does it understand medical terms mixed with everyday Indonesian?',
    'faq.a2': 'Yes. For example &ldquo;batuk berdahak empat hari&rdquo;, &ldquo;faring hiperemis&rdquo;, or &ldquo;tiga kali satu sesudah makan&rdquo;. Each part is sorted into the S, O, A, and P fields.',
    'faq.q3': 'Is the AI output saved automatically?',
    'faq.a3': 'No. The draft always appears on screen first. Data goes to the EMR, cashier, and pharmacy only after the doctor approves it.',
    'faq.q4': 'What is the trial deposit for?',
    'faq.a4': 'It covers setting up the device and your clinic’s fee and drug lists for 7 days of use. We explain how it counts toward the full package during the demo.',

    'demo.h2': 'Invite Utsman to your practice',
    'demo.p': 'We bring Utsman over between your clinic hours. It takes 15 minutes, the patient queue keeps moving, and there is no subscription commitment.',
    'demo.mail': 'Prefer email? Write to',
    'f.name': 'Doctor or person in charge',
    'f.name.err': 'Enter a name we can contact.',
    'f.clinic': 'Clinic or pharmacy name, and city',
    'f.clinic.err': 'Enter the clinic name and city.',
    'f.plan': 'What you’d like to discuss',
    'opt.demo': '15-minute demo',
    'opt.trial': '7-day trial',
    'opt.room': 'One-room package',
    'opt.extra': 'Add a room or pharmacy',
    'f.time': 'Preferred time',
    'f.optional': '(optional)',
    'f.time.ph': 'Tuesday at 1 pm',
    'f.send.wa': 'Send via WhatsApp',
    'f.send.email': 'Send by email',

    'foot.copy': '&copy; 2026 Utsman. Made for clinics and pharmacies in Indonesia.',
    'foot.aria': 'Other links',
    'foot.blog': 'Development notes'
  };

  var root = document.documentElement;
  var textEls = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var attrEls = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-attr]'));

  // Simpan teks Indonesia asli sebagai cadangan
  textEls.forEach(function (el) { el._id = el.innerHTML; });
  attrEls.forEach(function (el) {
    el._idAttr = {};
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
      var name = pair.split(':')[0].trim();
      el._idAttr[name] = el.getAttribute(name);
    });
  });

  function normalize(v) { return v === 'en' ? 'en' : (v === 'id' ? 'id' : null); }

  function apply(lang, remember) {
    var en = lang === 'en';
    root.setAttribute('lang', lang);

    textEls.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var v = en && EN[key] !== undefined ? EN[key] : el._id;
      if (el.tagName === 'TITLE') document.title = v.replace(/&amp;/g, '&');
      else el.innerHTML = v;
    });

    attrEls.forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        var name = parts[0].trim();
        var key = parts[1].trim();
        el.setAttribute(name, en && EN[key] !== undefined ? EN[key] : el._idAttr[name]);
      });
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    if (remember) {
      try { localStorage.setItem('utsman-lang', lang); } catch (e) {}
      try {
        var u = new URL(location.href);
        if (lang === 'id') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang);
        history.replaceState(null, '', u);
      } catch (e) {}
    }
    document.dispatchEvent(new CustomEvent('utsman:lang', { detail: lang }));
  }

  var start = null;
  try { start = normalize(new URLSearchParams(location.search).get('lang')); } catch (e) {}
  if (!start) { try { start = normalize(localStorage.getItem('utsman-lang')); } catch (e) {} }
  apply(start || 'id', false);

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { apply(btn.getAttribute('data-lang'), true); });
  });
})();
