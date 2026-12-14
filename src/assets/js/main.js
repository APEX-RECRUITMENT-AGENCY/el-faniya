/* ==========================================
   EL_FANIYH - Maintenance Landing Page
   ========================================== */

import { gsap } from 'https://cdn.skypack.dev/gsap';
import { ScrollTrigger } from 'https://cdn.skypack.dev/gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// Canvas Animation (Hero Section)
// ==========================================

const CanvasAnimation = {
  init() {
    this.canvas = document.getElementById('heroCanvas');
    this.ctx = this.canvas?.getContext('2d');
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.frames = [
      { text: 'الغسالة سليمة', delay: 0 },
      { text: 'فك الهيكل الخارجي', delay: 3 },
      { text: 'فصل الباب والحلة الداخلية', delay: 6 },
      { text: 'الموتور ولوحة التحكم والأسلاك', delay: 9 }
    ];
    this.currentFrameIndex = 0;
    this.scrollTrigger = null;

    this.init();
  },

  resize() {
    if (!this.canvas) return;
    const maxWidth = 576;
    const maxHeight = 816;
    this.canvas.width = maxWidth;
    this.canvas.height = maxHeight;
  },

  drawFrame(index) {
    if (!this.ctx) return;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    const frame = this.frames[index];
    if (frame) {
      this.ctx.fillStyle = '#FFFFFF';
      this.ctx.font = 'bold 48px Cairo';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';

      const textWidth = this.ctx.measureText(frame.text).width;
      const x = this.canvas.width / 2;
      const y = this.canvas.height / 2;

      this.ctx.fillText(frame.text, x + (textWidth % 2 ? 0.5 : 0), y);
    }

    // Update frame info
    const frameInfo = document.getElementById('frameInfo');
    if (frameInfo) {
      frameInfo.textContent = frame ? frame.text : '';
    }
  },

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    // Draw initial frame
    if (!this.prefersReducedMotion.matches) {
      this.drawFrame(0);
    } else {
      this.drawFrame(0);
      const notice = document.getElementById('reducedMotionNotice');
      if (notice) notice.classList.remove('hidden');
    }

    // ScrollTrigger for hero animation
    if (!this.prefersReducedMotion.matches && this.canvas) {
      this.scrollTrigger = ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const progress = self.progress;
          const frameIndex = Math.min(Math.max(Math.round(progress * 3), 0), 3);

          if (this.currentFrameIndex !== frameIndex) {
            this.currentFrameIndex = frameIndex;
            this.drawFrame(currentFrameIndex);
          }
        }
      });
    }
  },

  cleanup() {
    if (this.scrollTrigger) {
      this.scrollTrigger.kill();
      this.scrollTrigger = null;
    }
  }
};

// ==========================================
// Floating Button
// ==========================================

const FloatingButton = {
  init() {
    this.btn = document.getElementById('floatingBtn');
    if (!this.btn) return;

    this.btn.addEventListener('click', (e) => {
      const innerBtn = e.currentTarget.querySelector('div:first-child');
      const outerBtn = e.currentTarget.querySelector('div:last-child');

      if (innerBtn) innerBtn.classList.toggle('hidden');
      if (outerBtn) outerBtn.classList.toggle('hidden');
    });
  }
};

// ==========================================
// Mobile Menu
// ==========================================

const MobileMenu = {
  init() {
    this.menu = document.getElementById('mobileMenu');
    if (!this.menu) return;

    const menuBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = this.menu.querySelector('.close-btn');

    if (menuBtn) {
      menuBtn.addEventListener('click', () => {
        this.menu.classList.toggle('open');
        document.body.style.overflow = this.menu.classList.contains('open') ? 'hidden' : '';
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.menu.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
  }
};

// ==========================================
// Form Validation and Submission
// ==========================================

const FormHandler = {
  init() {
    this.form = document.getElementById('contactForm');
    if (!this.form) return;

    this.form.addEventListener('submit', (e) => this.handleSubmit(e));

    // Real-time validation
    this.setupRealTimeValidation();
  },

  setupRealTimeValidation() {
    const fields = {
      name: this.form.elements['fullName'],
      address: this.form.elements['address'],
      phone: this.form.elements['phone'],
      phone2: this.form.elements['phone2'],
      complaint: this.form.elements['complaint']
    };

    // Name validation on blur
    if (fields.name) {
      fields.name.addEventListener('blur', () => this.validateName());
    }

    // Address validation on blur
    if (fields.address) {
      fields.address.addEventListener('blur', () => this.validateAddress());
    }

    // Phone validation on input
    if (fields.phone) {
      fields.phone.addEventListener('input', () => this.validatePhone(fields.phone));
    }

    // Phone2 validation on blur
    if (fields.phone2) {
      fields.phone2.addEventListener('blur', () => this.validatePhone2(fields.phone2));
    }

    // Complaint validation on blur
    if (fields.complaint) {
      fields.complaint.addEventListener('blur', () => this.validateComplaint());
    }
  },

  validateName() {
    const input = this.form.elements['fullName'];
    const error = document.getElementById('nameError');
    const value = input.value.trim();

    // Check if it's at least 3 words
    const wordCount = value.split(/\s+/).filter(w => w.length > 0).length;

    if (wordCount < 3) {
      input.setAttribute('aria-invalid', 'true');
      if (error) error.classList.remove('hidden');
    } else {
      input.setAttribute('aria-invalid', 'false');
      if (error) error.classList.add('hidden');
    }
  },

  validateAddress() {
    const input = this.form.elements['address'];
    const error = document.getElementById('addressError');

    if (!input.value.trim()) {
      input.setAttribute('aria-invalid', 'true');
      if (error) error.classList.remove('hidden');
    } else {
      input.setAttribute('aria-invalid', 'false');
      if (error) error.classList.add('hidden');
    }
  },

  validatePhone(input) {
    const error = document.getElementById('phoneError');
    const pattern = /^01[0-9]{9}$/;

    if (!pattern.test(input.value)) {
      input.setAttribute('aria-invalid', 'true');
      if (error) error.classList.remove('hidden');
    } else {
      input.setAttribute('aria-invalid', 'false');
      if (error) error.classList.add('hidden');
    }
  },

  validatePhone2(input) {
    const error = document.getElementById('phone2Error');
    const pattern = /^01[0-9]{9}$/;

    if (input.value && !pattern.test(input.value)) {
      input.setAttribute('aria-invalid', 'true');
      if (error) error.classList.remove('hidden');
    } else if (input.value) {
      input.setAttribute('aria-invalid', 'false');
      if (error) error.classList.add('hidden');
    } else {
      // Optional field, hide error if empty
      input.setAttribute('aria-invalid', 'false');
      if (error) error.classList.add('hidden');
    }
  },

  validateComplaint() {
    const input = this.form.elements['complaint'];
    const error = document.getElementById('complaintError');

    if (!input.value.trim()) {
      input.setAttribute('aria-invalid', 'true');
      if (error) error.classList.remove('hidden');
    } else {
      input.setAttribute('aria-invalid', 'false');
      if (error) error.classList.add('hidden');
    }
  },

  handleSubmit(e) {
    e.preventDefault();

    if (!this.validateAll()) return;

    const submitBtn = this.form.querySelector('button[type="submit"]');
    const originalText = submitBtn?.textContent;

    if (!submitBtn) return;

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'جاري الإرسال...';

    // Collect form data
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData.entries());

    // Simulate sending (in production, this would be a real API call)
    this.showLoading(true, submitBtn);

    setTimeout(() => {
      this.showSuccess();
      this.showLoading(false, submitBtn);

      // Reset form after delay
      setTimeout(() => {
        this.form.reset();
        this.hideErrorMessages();
        document.querySelectorAll('.chip-select').forEach(label => {
          label.style.background = 'var(--bg-light)';
        });
        this.showSuccess(false);
      }, 5000);
    }, 1500);
  },

  validateAll() {
    let isValid = true;

    // Validate name
    this.validateName();
    const nameInput = this.form.elements['fullName'];
    if (nameInput.getAttribute('aria-invalid') === 'true') isValid = false;

    // Validate address
    this.validateAddress();
    const addressInput = this.form.elements['address'];
    if (addressInput.getAttribute('aria-invalid') === 'true') isValid = false;

    // Validate phone
    this.validatePhone(this.form.elements['phone']);
    const phoneInput = this.form.elements['phone'];
    if (phoneInput.getAttribute('aria-invalid') === 'true') isValid = false;

    // Validate optional phone2
    this.validatePhone2(this.form.elements['phone2']);

    // Validate complaint
    this.validateComplaint();
    const complaintInput = this.form.elements['complaint'];
    if (complaintInput.getAttribute('aria-invalid') === 'true') isValid = false;

    // Validate device type
    const deviceInputs = this.form.elements['deviceType'];
    const selectedDevice = Array.from(deviceInputs).filter(input => input.checked);
    const deviceError = document.getElementById('deviceTypeError');

    if (selectedDevice.length === 0) {
      if (deviceError) deviceError.classList.remove('hidden');
      isValid = false;
    } else {
      if (deviceError) deviceError.classList.add('hidden');
    }

    return isValid;
  },

  hideErrorMessages() {
    document.querySelectorAll('.error-message').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('[aria-invalid="true"]').forEach(el => {
      el.setAttribute('aria-invalid', 'false');
    });
  },

  showLoading(isLoading, btn) {
    if (isLoading) {
      btn.disabled = true;
      btn.textContent = 'جاري الإرسال...';
    } else {
      btn.disabled = false;
      btn.textContent = 'اطلب الرسالة';
    }
  },

  showSuccess(show = true) {
    const thankYou = document.getElementById('thankYouMessage');
    if (!thankYou) return;

    if (show) {
      thankYou.classList.remove('opacity-0', 'hidden');
      thankYou.classList.add('opacity-100');
    } else {
      thankYou.classList.add('opacity-0');
      thankYou.classList.add('hidden');
    }
  }
};

// ==========================================
// Contact Map
// ==========================================

const MapHandler = {
  init() {
    const openMapBtn = document.getElementById('openMapBtn');
    if (!openMapBtn) return;

    openMapBtn.addEventListener('click', () => {
      // Google Maps search for the address
      const address = 'شبرا الخيمة، بهتيم، بوابة 4، شارع 12 المتفرع من الشعراوي القديم';
      const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
      window.open(mapUrl, '_blank');
    });
  }
};

// ==========================================
// Reduced Motion Helper
// ==========================================

const ReducedMotion = {
  init() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Add class to body for CSS targeting
    document.body.classList.add(prefersReducedMotion.matches ? 'reduced-motion' : '');
  }
};

// ==========================================
// Initialize All
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  CanvasAnimation.init();
  FloatingButton.init();
  MobileMenu.init();
  FormHandler.init();
  MapHandler.init();
  ReducedMotion.init();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  CanvasAnimation.cleanup();
});