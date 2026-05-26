
'use strict';

/* ── SECTION 1: WAIT FOR DOM TO BE READY ───────────── */
// We wait for the HTML to fully load before running our code.
// This prevents errors from trying to find elements that don't
// exist yet in the browser.
document.addEventListener('DOMContentLoaded', () => {

  /* ── SECTION 2: SELECT DOM ELEMENTS ──────────────── */
  // Grab references to all the important HTML elements.
  // We store them in variables so we don't have to keep
  // querying the DOM repeatedly.

  const form         = document.getElementById('leadForm');
  const submitBtn    = document.getElementById('submitBtn');
  const formPanel    = document.getElementById('formPanel');
  const successPanel = document.getElementById('successPanel');
  const successName  = document.getElementById('successName');

  // Individual field inputs
  const fieldName    = document.getElementById('name');
  const fieldEmail   = document.getElementById('email');
  const fieldPhone   = document.getElementById('phone');
  const fieldMessage = document.getElementById('message');


  /* ── SECTION 3: VALIDATION RULES (Mini-Model) ─────── */
  // These rules define what "valid" data looks like.
  // In a full app, these rules would live in the Model layer
  // and be enforced on the server too.

  const validators = {
    
    // Name: must be at least 2 characters
    name: (value) => {
      if (!value.trim()) return 'Name is required.';
      if (value.trim().length < 2) return 'Name must be at least 2 characters.';
      return null; // null = no error = valid
    },

    // Email: must match standard email format
    email: (value) => {
      if (!value.trim()) return 'Email address is required.';
      // Simple but effective email regex pattern
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) return 'Please enter a valid email address.';
      return null;
    },

    // Phone: optional, but if filled must match a basic format
    phone: (value) => {
      if (!value.trim()) return null; // Phone is optional
      // Allows formats like: +1-555-000-0000, (555) 000-0000, 5550000000
      const phonePattern = /^[\+]?[\d\s\-\(\)]{7,15}$/;
      if (!phonePattern.test(value)) return 'Please enter a valid phone number.';
      return null;
    },

    // Message: required, minimum 10 characters
    message: (value) => {
      if (!value.trim()) return 'A message is required.';
      if (value.trim().length < 10) return 'Message must be at least 10 characters.';
      return null;
    }
  };


  /* ── SECTION 4: VIEW HELPER — showFieldError() ─────── */
  // This function updates the VIEW for a single field.
  // It adds/removes error classes and shows/hides error text.

  function showFieldError(input, message) {
    const group = input.closest('.form-group'); // Parent container
    const errorEl = group.querySelector('.error-msg');

    if (message) {
      // ❌ INVALID: add error styling
      input.classList.add('is-invalid');
      group.classList.add('has-error');
      errorEl.textContent = '⚠ ' + message;
    } else {
      // ✅ VALID: remove error styling
      input.classList.remove('is-invalid');
      group.classList.remove('has-error');
      errorEl.textContent = '';
    }
  }


  /* ── SECTION 5: REAL-TIME VALIDATION (blur events) ─── */
  // Validate each field as soon as the user leaves it
  // (on "blur" = when input loses focus).
  // This gives immediate feedback without waiting for submit.

  fieldName.addEventListener('blur', () => {
    showFieldError(fieldName, validators.name(fieldName.value));
  });

  fieldEmail.addEventListener('blur', () => {
    showFieldError(fieldEmail, validators.email(fieldEmail.value));
  });

  fieldPhone.addEventListener('blur', () => {
    showFieldError(fieldPhone, validators.phone(fieldPhone.value));
  });

  fieldMessage.addEventListener('blur', () => {
    showFieldError(fieldMessage, validators.message(fieldMessage.value));
  });

  // Also clear errors when the user starts typing again
  [fieldName, fieldEmail, fieldPhone, fieldMessage].forEach(input => {
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        showFieldError(input, null); // Clear error while typing
      }
    });
  });


  /* ── SECTION 6: FORM SUBMIT HANDLER ─────────────────── */
  // This is the main Controller function.
  // It runs when the user clicks "Submit Lead".

  form.addEventListener('submit', (event) => {
    
    // Prevent the default browser behavior (page reload)
    event.preventDefault();

    /* ── Step 6a: Collect form data ──────────────────── */
    // Build a "lead" object — this mirrors the shape in
    // our Model file (model/lead.json).
    const leadData = {
      name:    fieldName.value.trim(),
      email:   fieldEmail.value.trim(),
      phone:   fieldPhone.value.trim(),
      message: fieldMessage.value.trim(),
      source:  'Website Lead Form',
      status:  'new',
      createdAt: new Date().toISOString() // ISO timestamp
    };

    /* ── Step 6b: Validate all fields ────────────────── */
    // Run all validators and collect any errors.
    const errors = {
      name:    validators.name(leadData.name),
      email:   validators.email(leadData.email),
      phone:   validators.phone(leadData.phone),
      message: validators.message(leadData.message)
    };

    // Show error messages in the View for each field
    showFieldError(fieldName,    errors.name);
    showFieldError(fieldEmail,   errors.email);
    showFieldError(fieldPhone,   errors.phone);
    showFieldError(fieldMessage, errors.message);

    // Check if any errors exist (non-null values)
    const hasErrors = Object.values(errors).some(err => err !== null);

    if (hasErrors) {
      // ❌ Stop here — don't submit, scroll to first error
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return; // Exit the function early
    }

    /* ── Step 6c: Simulate API submission ────────────── */
    // In a REAL CRM system, you would do something like:
    //
    //   fetch('/api/leads', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(leadData)
    //   })
    //
    // For this demo, we simulate a short loading delay
    // to mimic a real network request.

    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting…';

    console.log('📋 Lead captured:', leadData); // Log to browser console

    // Simulate 1.2 second API call delay
    setTimeout(() => {
      handleSuccess(leadData);
    }, 1200);
  });


  /* ── SECTION 7: SUCCESS HANDLER ─────────────────────── */
  // Called after a "successful" submission.
  // Updates the VIEW to show the success panel.

  function handleSuccess(leadData) {
    
    // Personalize the success message with the lead's first name
    const firstName = leadData.name.split(' ')[0]; // Get first word
    successName.textContent = firstName + '!';

    // Hide the form, show the success panel
    formPanel.style.display = 'none';
    successPanel.classList.add('is-visible');

    // Reset the form data in the background
    // (so it's clean if the user navigates back)
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Lead';
  }

}); // End DOMContentLoaded
