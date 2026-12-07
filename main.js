// S M DHOLE WEALTH MANAGEMENT — Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formStatus.textContent = 'Inquiry submitted. S M DHOLE WEALTH MANAGEMENT will contact you shortly.';
      formStatus.style.color = '#1E40AF';
      contactForm.reset();
    });
  }

  const sipForm = document.getElementById('sipCalcForm');
  if (sipForm) {
    const updateSip = () => {
      const monthly = parseFloat(document.getElementById('sipAmount').value) || 0;
      const years = parseFloat(document.getElementById('sipYears').value) || 1;
      const rate = parseFloat(document.getElementById('sipRate').value) || 0;
      const months = years * 12;
      const r = rate / 12 / 100;
      const invested = monthly * months;
      const future = r > 0 ? monthly * ((Math.pow(1 + r, months) - 1) / r) * (1 + r) : invested;
      const gains = Math.max(0, future - invested);

      document.getElementById('resInvested').textContent = '₹' + Math.round(invested).toLocaleString('en-IN');
      document.getElementById('resGains').textContent = '₹' + Math.round(gains).toLocaleString('en-IN');
      document.getElementById('resTotal').textContent = '₹' + Math.round(future).toLocaleString('en-IN');
    };
    sipForm.addEventListener('input', updateSip);
    updateSip();
  }

  const riskForm = document.getElementById('riskProfileForm');
  if (riskForm) {
    riskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let score = 0;
      riskForm.querySelectorAll('select').forEach((s) => {
        score += parseInt(s.value, 10) || 0;
      });
      const out = document.getElementById('riskResult');
      let profile = 'Conservative';
      let note = 'Indicates preference for lower-volatility debt and liquid mutual fund categories.';
      if (score >= 12) {
        profile = 'Aggressive / Growth';
        note = 'Indicates comfort with market fluctuations across long-term equity mutual fund categories.';
      } else if (score >= 8) {
        profile = 'Moderate / Balanced';
        note = 'Indicates balanced comfort across hybrid and large-cap mutual fund categories.';
      }
      out.innerHTML = `<strong>Indicative Risk Category: ${profile}</strong> (Score: ${score}/15)<br><span style="font-size:13.5px;">${note}</span><br><small style="color:#6B7280; display:block; margin-top:8px;">Educational self-evaluation only; not an investment recommendation.</small>`;
      out.style.display = 'block';
    });
  }
});
