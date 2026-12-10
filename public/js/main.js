(function () {
  'use strict';

  var WHATSAPP_NUMBER = '918893759574';

  function buildWhatsAppUrl(message) {
    var defaultMsg =
      'Hello Anagha Guest House, I would like to enquire about room availability and booking details.';
    return (
      'https://wa.me/' +
      WHATSAPP_NUMBER +
      '?text=' +
      encodeURIComponent(message || defaultMsg)
    );
  }

  // 1. Navigation Drawer
  var menuOpenBtn = document.getElementById('menu-open-btn');
  var menuCloseBtn = document.getElementById('menu-close-btn');
  var drawerOverlay = document.getElementById('nav-drawer');
  var drawerBackdrop = document.getElementById('drawer-backdrop');
  var drawerLinks = document.querySelectorAll('.drawer-nav-link, .drawer-whatsapp-btn');

  function openDrawer() {
    if (!drawerOverlay || !menuOpenBtn) return;
    drawerOverlay.classList.remove('hidden');
    menuOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawerOverlay || !menuOpenBtn) return;
    drawerOverlay.classList.add('hidden');
    menuOpenBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuOpenBtn) {
    menuOpenBtn.addEventListener('click', openDrawer);
  }
  if (menuCloseBtn) {
    menuCloseBtn.addEventListener('click', closeDrawer);
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', closeDrawer);
  }
  drawerLinks.forEach(function (link) {
    link.addEventListener('click', closeDrawer);
  });

  // 2. Hero "Enquire About Rooms" Scroll + Focus
  var heroEnquireBtn = document.getElementById('hero-enquire-btn');
  var nameInput = document.getElementById('enquiry-name');
  var enquiryFormSection = document.getElementById('enquiry-form');

  if (heroEnquireBtn && enquiryFormSection) {
    heroEnquireBtn.addEventListener('click', function () {
      enquiryFormSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(function () {
        if (nameInput) nameInput.focus();
      }, 350);
    });
  }

  // 3. Room Enquiry Form Validation & Direct WhatsApp Submit
  var enquiryForm = document.getElementById('room-enquiry-form');
  var mobileInput = document.getElementById('enquiry-mobile');
  var checkInInput = document.getElementById('enquiry-checkin');
  var guestsSelect = document.getElementById('enquiry-guests');
  var notesInput = document.getElementById('enquiry-notes');
  var formError = document.getElementById('form-error');
  var formSuccess = document.getElementById('form-success');
  var formSuccessLink = document.getElementById('form-success-link');
  var formLaunchLink = document.getElementById('form-launch-link');

  if (checkInInput) {
    var now = new Date();
    var yyyy = now.getFullYear();
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    checkInInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function (event) {
      event.preventDefault();

      if (formError) {
        formError.classList.add('hidden');
        formError.textContent = '';
      }

      var fullName = nameInput ? nameInput.value.trim() : '';
      var mobileRaw = mobileInput ? mobileInput.value.trim() : '';
      var mobileDigits = mobileRaw.replace(/[^\d+]/g, '');
      var checkInDate = checkInInput ? checkInInput.value : '';
      var guestsVal = guestsSelect ? guestsSelect.value : '';
      var notesVal = notesInput ? notesInput.value.trim() : '';

      if (!fullName) {
        if (formError) {
          formError.textContent = 'Please enter your full name.';
          formError.classList.remove('hidden');
        }
        if (nameInput) nameInput.focus();
        return;
      }

      if (mobileDigits.length < 10) {
        if (formError) {
          formError.textContent = 'Please enter a valid 10-digit mobile number.';
          formError.classList.remove('hidden');
        }
        if (mobileInput) mobileInput.focus();
        return;
      }

      var lines = [
        'Hello Anagha Guest House, I would like to enquire about a room booking:',
        '• Name: ' + fullName,
        '• Mobile: ' + mobileRaw,
      ];
      if (checkInDate) {
        lines.push('• Check-in Date: ' + checkInDate);
      }
      if (guestsVal) {
        lines.push('• Guests / Room: ' + guestsVal);
      }
      if (notesVal) {
        lines.push('• Requirements: ' + notesVal);
      }

      var whatsappUrl = buildWhatsAppUrl(lines.join('\n'));

      if (formSuccess && formSuccessLink) {
        formSuccessLink.setAttribute('href', whatsappUrl);
        formSuccess.classList.remove('hidden');
      }

      if (formLaunchLink) {
        formLaunchLink.setAttribute('href', whatsappUrl);
        formLaunchLink.click();
      }
    });
  }

  // 4. Image Fallbacks (Zero Broken Image Policy)
  document.querySelectorAll('img[data-fallback-id]').forEach(function (img) {
    img.addEventListener('error', function () {
      var fallbackId = img.getAttribute('data-fallback-id');
      img.classList.add('hidden');
      if (fallbackId) {
        var fallbackEl = document.getElementById(fallbackId);
        if (fallbackEl) fallbackEl.classList.remove('hidden');
      }
    });
  });

  // 5. FAQ Accordion
  var faqButtons = document.querySelectorAll('.faq-trigger');
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('aria-controls');
      var answerEl = targetId ? document.getElementById(targetId) : null;
      var isCurrentlyExpanded = btn.getAttribute('aria-expanded') === 'true';

      faqButtons.forEach(function (otherBtn) {
        var otherId = otherBtn.getAttribute('aria-controls');
        var otherAnswer = otherId ? document.getElementById(otherId) : null;
        var otherPlus = otherBtn.querySelector('.icon-plus');
        var otherMinus = otherBtn.querySelector('.icon-minus');

        otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAnswer) otherAnswer.classList.add('hidden');
        if (otherPlus) otherPlus.classList.remove('hidden');
        if (otherMinus) otherMinus.classList.add('hidden');
      });

      if (!isCurrentlyExpanded && answerEl) {
        btn.setAttribute('aria-expanded', 'true');
        answerEl.classList.remove('hidden');
        var plusIcon = btn.querySelector('.icon-plus');
        var minusIcon = btn.querySelector('.icon-minus');
        if (plusIcon) plusIcon.classList.add('hidden');
        if (minusIcon) minusIcon.classList.remove('hidden');
      }
    });
  });

  // 6. Policies Modal
  var POLICIES = {
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'Anagha Guest House respects your privacy. Information shared through the Room Enquiry form—such as your name, mobile number, check-in date, and guest preferences—is used solely to respond to your stay enquiry via WhatsApp.',
        'We do not store personal payment card details on this website, nor do we sell or share guest contact details with third-party marketers. Identification records collected at check-in are maintained strictly in accordance with local hospitality regulations.',
      ],
    },
    terms: {
      title: 'Terms & Conditions',
      paragraphs: [
        'All room enquiries submitted on this website are subject to availability confirmation from Anagha Guest House management. Standard guest house rules regarding valid government ID proof, occupancy limits, and peaceful conduct apply to all stays.',
        'Guests are requested to verify check-in/check-out timings, room category selection (Double Bed, Triple Bed, or Four Bed), and final tariff details directly with our team before arrival.',
      ],
    },
    cancellation: {
      title: 'Cancellation & Refund Policy',
      paragraphs: [
        'Because bookings and availability are handled directly via WhatsApp communication, any changes, rescheduling, or cancellations should be communicated to +91 88937 59574 as early as possible.',
        'Applicable cancellation terms or advance adjustments, if any, are shared clearly at the time of booking confirmation.',
      ],
    },
    booking: {
      title: 'Booking Policy',
      paragraphs: [
        'No online payment is collected through the enquiry form on this website. Submitting an enquiry opens a direct WhatsApp conversation with Anagha Guest House so our team can confirm room availability and tariff.',
        'Room allocation is confirmed only after verification of guest details and confirmation from management.',
      ],
    },
    disclaimer: {
      title: 'Disclaimer',
      paragraphs: [
        'Information on this website—including room descriptions, facilities, and stay guidelines—is provided to help families and pilgrims plan their visit to Subramanya.',
        'Exact room availability, seasonal rates, and specific check-in arrangements are confirmed directly by Anagha Guest House management at the time of enquiry.',
      ],
    },
  };

  var policyModal = document.getElementById('policy-modal');
  var policyBackdrop = document.getElementById('policy-backdrop');
  var policyCloseIconBtn = document.getElementById('policy-close-x');
  var policyCloseFooterBtn = document.getElementById('policy-close-btn');
  var policyTitleEl = document.getElementById('policy-modal-title');
  var policyBodyEl = document.getElementById('policy-modal-body');

  function openPolicyModal(policyKey) {
    var policy = POLICIES[policyKey];
    if (!policy || !policyModal || !policyTitleEl || !policyBodyEl) return;

    policyTitleEl.textContent = policy.title;
    policyBodyEl.innerHTML = '';
    policy.paragraphs.forEach(function (text) {
      var p = document.createElement('p');
      p.textContent = text;
      policyBodyEl.appendChild(p);
    });

    policyModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closePolicyModal() {
    if (!policyModal) return;
    policyModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-policy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-policy');
      if (key) openPolicyModal(key);
    });
  });

  if (policyBackdrop) policyBackdrop.addEventListener('click', closePolicyModal);
  if (policyCloseIconBtn) policyCloseIconBtn.addEventListener('click', closePolicyModal);
  if (policyCloseFooterBtn) policyCloseFooterBtn.addEventListener('click', closePolicyModal);

  // Close drawer or modal with Escape key
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeDrawer();
      closePolicyModal();
    }
  });
})();
