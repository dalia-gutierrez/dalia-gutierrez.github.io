---
permalink: /contact/
title: "Contact"
author_profile: false
---
<ul class="contact-links">
  <li>
    <span class="contact-link">
      <i class="fas fa-building-columns" aria-hidden="true"></i>
      <span class="contact-link__label">CAF</span>
    </span>
  </li>
  <li>
    <a class="contact-link" href="mailto:{{ site.author.email }}">
      <i class="fas fa-envelope" aria-hidden="true"></i>
      <span class="contact-link__label">Email</span>
    </a>
  </li>
  <li>
    <button type="button" class="contact-link contact-link--phone" aria-expanded="false" aria-controls="contact-phone-number">
      <i class="fas fa-phone" aria-hidden="true"></i>
      <span class="contact-link__label">Phone</span>
    </button>
    <a id="contact-phone-number" class="contact-phone-number" href="tel:+5491166615776" hidden>+54 9 11 6661-5776</a>
  </li>
  <li>
    <a class="contact-link" href="{{ site.author.googlescholar }}">
      <i class="ai ai-google-scholar" aria-hidden="true"></i>
      <span class="contact-link__label">Google Scholar</span>
    </a>
  </li>
  <li>
    <a class="contact-link" href="https://github.com/{{ site.author.github }}">
      <i class="fab fa-github" aria-hidden="true"></i>
      <span class="contact-link__label">GitHub</span>
    </a>
  </li>
  <li>
    <a class="contact-link" href="https://www.linkedin.com/in/{{ site.author.linkedin }}">
      <i class="fab fa-linkedin" aria-hidden="true"></i>
      <span class="contact-link__label">LinkedIn</span>
    </a>
  </li>
</ul>

<script>
  (function () {
    var button = document.querySelector('.contact-link--phone');
    var number = document.getElementById('contact-phone-number');
    if (!button || !number) return;
    button.addEventListener('click', function () {
      var show = number.hidden;
      number.hidden = !show;
      button.setAttribute('aria-expanded', show ? 'true' : 'false');
    });
  })();
</script>
