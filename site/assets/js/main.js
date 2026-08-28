/* =====================================================================
   Le Fournil des Terreaux — JavaScript (vanilla, sans dépendance)
   Trois fonctions seulement :
     1. ouverture / fermeture du menu sur mobile ;
     2. affichage de l'état « ouvert / fermé » d'après les horaires ;
     3. mise à jour de l'année dans le pied de page.
   Le site reste entièrement lisible si JavaScript est désactivé.
   ===================================================================== */
(function () {
  'use strict';

  /* -------------------------------------------------------------------
     HORAIRES — modifier ce tableau en même temps que le tableau HTML
     de la section « Horaires ». Index 0 = dimanche, 6 = samedi.
     Chaque créneau s'écrit ['HH:MM', 'HH:MM']. Un tableau vide = fermé.
     ------------------------------------------------------------------- */
  var HORAIRES = {
    0: [['07:30', '13:00']],                          // dimanche
    1: [],                                            // lundi — fermé
    2: [['07:00', '13:00'], ['15:30', '19:30']],      // mardi
    3: [['07:00', '13:00'], ['15:30', '19:30']],      // mercredi
    4: [['07:00', '13:00'], ['15:30', '19:30']],      // jeudi
    5: [['07:00', '13:00'], ['15:30', '19:30']],      // vendredi
    6: [['07:00', '19:00']]                           // samedi
  };

  function enMinutes(heure) {
    var parts = String(heure).split(':');
    return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
  }

  function creneauEnCours(date) {
    var creneaux = HORAIRES[date.getDay()] || [];
    var maintenant = date.getHours() * 60 + date.getMinutes();
    for (var i = 0; i < creneaux.length; i++) {
      if (maintenant >= enMinutes(creneaux[i][0]) && maintenant < enMinutes(creneaux[i][1])) {
        return creneaux[i];
      }
    }
    return null;
  }

  function prochaineOuverture(date) {
    var maintenant = date.getHours() * 60 + date.getMinutes();
    var jours = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    for (var d = 0; d < 8; d++) {
      var jour = (date.getDay() + d) % 7;
      var creneaux = HORAIRES[jour] || [];
      for (var i = 0; i < creneaux.length; i++) {
        if (d > 0 || enMinutes(creneaux[i][0]) > maintenant) {
          if (d === 0) { return 'ouverture à ' + creneaux[i][0]; }
          if (d === 1) { return 'ouverture demain à ' + creneaux[i][0]; }
          return 'ouverture ' + jours[jour] + ' à ' + creneaux[i][0];
        }
      }
    }
    return null;
  }

  function majStatut() {
    var el = document.getElementById('statut-ouverture');
    if (!el) { return; }
    var maintenant = new Date();
    var creneau = creneauEnCours(maintenant);
    if (creneau) {
      el.textContent = 'Ouvert maintenant · jusqu’à ' + creneau[1];
      el.setAttribute('data-etat', 'ouvert');
    } else {
      var suite = prochaineOuverture(maintenant);
      el.textContent = 'Fermé actuellement' + (suite ? ' · ' + suite : '');
      el.setAttribute('data-etat', 'ferme');
    }
    el.hidden = false;
  }

  /* --------------------------- Menu mobile --------------------------- */
  function initMenu() {
    var bouton = document.getElementById('nav-toggle');
    var nav = document.getElementById('nav-principal');
    if (!bouton || !nav) { return; }

    function fermer() {
      nav.classList.remove('is-open');
      bouton.setAttribute('aria-expanded', 'false');
    }

    bouton.addEventListener('click', function () {
      var ouvert = nav.classList.toggle('is-open');
      bouton.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target && event.target.closest && event.target.closest('a')) { fermer(); }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { fermer(); }
    });
  }

  /* ---------------------------- Année ------------------------------- */
  function majAnnee() {
    var el = document.getElementById('annee');
    if (el) { el.textContent = String(new Date().getFullYear()); }
  }

  function init() {
    initMenu();
    majStatut();
    majAnnee();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
