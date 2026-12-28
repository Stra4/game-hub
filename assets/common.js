/* Κοινός κώδικας: ασφαλής αποθήκευση και ενιαίο φωτεινό/σκοτεινό θέμα.
   Φορτώνεται στο <head> ώστε το θέμα να μπαίνει πριν ζωγραφιστεί η σελίδα. */
(function () {
  'use strict';

  // Το localStorage πετάει exception αν ο browser το έχει μπλοκάρει.
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, String(value)); } catch { /* χωρίς αποθήκευση */ } },
    remove(key) { try { localStorage.removeItem(key); } catch { /* χωρίς αποθήκευση */ } },
  };

  const THEME_KEY = 'theme';
  const systemLight = window.matchMedia('(prefers-color-scheme: light)');

  function currentTheme() {
    const saved = store.get(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return systemLight.matches ? 'light' : 'dark';
  }

  function applyTheme() {
    const theme = currentTheme();
    document.documentElement.dataset.theme = theme;
    // Το κουμπί δείχνει το θέμα στο οποίο θα αλλάξει.
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.textContent = theme === 'light' ? '🌙 Σκοτεινό' : '☀️ Φωτεινό';
    });
  }

  function shuffle(items) {
    const a = [...items];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  applyTheme();
  systemLight.addEventListener('change', applyTheme);
  window.addEventListener('storage', (e) => { if (e.key === THEME_KEY) applyTheme(); });
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.set(THEME_KEY, currentTheme() === 'light' ? 'dark' : 'light');
        applyTheme();
      });
    });
  });

  window.Hub = { store, shuffle };
})();
