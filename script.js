// THEME 
const btnTheme = document.getElementById("toggle-theme");
const body = document.body;

if (btnTheme) {
  body.classList.add("dark-mode");
  btnTheme.textContent = "Mode clair";

  btnTheme.addEventListener("click", () => {
    const isDark = body.classList.toggle("dark-mode");
    btnTheme.textContent = isDark ? "Mode clair" : "Mode sombre";
  });
}


// SIDE MENU
const burgerButton = document.getElementById("burger-btn");
const sideMenu = document.getElementById("side-menu");
const menuOverlay = document.getElementById("menu-overlay");
const closeMenuBtn = document.getElementById("close-menu");

function openMenu() {
  sideMenu.classList.add("open");
  menuOverlay.hidden = false;
  burgerButton.setAttribute("aria-expanded", "true");
  sideMenu.setAttribute("aria-hidden", "false");
}

function closeMenu() {
  sideMenu.classList.remove("open");
  menuOverlay.hidden = true;
  burgerButton.setAttribute("aria-expanded", "false");
  sideMenu.setAttribute("aria-hidden", "true");
}


if (burgerButton && sideMenu && menuOverlay && closeMenuBtn) {

  burgerButton.addEventListener("click", () => {
    if (sideMenu.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  closeMenuBtn.addEventListener("click", closeMenu);
  menuOverlay.addEventListener("click", closeMenu);

  sideMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

}

// FAVORIS (LOCAL STORAGE)
const LS_FAVS = "nightagent_favs";
let favs = [];

try {
  favs = JSON.parse(localStorage.getItem(LS_FAVS)) || [];
} catch {
  favs = [];
}

function saveFavs() {
  localStorage.setItem(LS_FAVS, JSON.stringify(favs));
}

function isFav(id) {
  return favs.includes(id);
}

function toggleFav(id) {
  if (isFav(id)) {
    favs = favs.filter((x) => x !== id);
  } else {
    favs.push(id);
  }
  saveFavs();
}


// COEURS 
const HEART_EMPTY = "&#9825;"; // ♡
const HEART_FULL = "&#9829;";  // ♥

document.querySelectorAll(".card").forEach((card) => {
  const id = card.dataset.id;
  const btn = card.querySelector(".heart");

  if (!id || !btn) return;

  // état initial
  const fav = isFav(id);
  btn.classList.toggle("isFav", fav);
  btn.setAttribute("aria-pressed", String(fav));
  btn.innerHTML = fav ? HEART_FULL : HEART_EMPTY;

  // click
  btn.addEventListener("click", () => {
    toggleFav(id);

    const nowFav = isFav(id);
    btn.classList.toggle("isFav", nowFav);
    btn.setAttribute("aria-pressed", String(nowFav));
    btn.innerHTML = nowFav ? HEART_FULL : HEART_EMPTY;

    showNotif(); //  notif
  });
});


// NOTIFICATION 
function showNotif() {
  const notif = document.getElementById("notif");

  if (!notif) return;

  notif.classList.add("active");

  setTimeout(() => {
    notif.classList.remove("active");
  }, 2000);
}

// AFFICHER FAVORIS SUR PROFIL 
const container = document.getElementById("favoris-container");

if (container) {

  let favs = [];

  try {
    favs = JSON.parse(localStorage.getItem("nightagent_favs")) || [];
  } catch {
    favs = [];
  }

  const personnages = {
    peter: {
      nom: "Peter Sutherland",
      image: "https://i.pinimg.com/1200x/22/8e/c1/228ec1cedaae645687f7704a8b8f30d8.jpg"
    },
    rose: {
      nom: "Rose Larkin",
      image: "https://i.pinimg.com/736x/aa/a5/13/aaa51326256dafb38e9655a885115ab7.jpg"
    },
    noor: {
  nom: "Noor Taheri",
  image: "https://s.yimg.com/ny/api/res/1.2/5PPm_xSZagkIzkQEDAbV3Q--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyNDI7aD04Mjg7Y2Y9d2VicA--/https://media.zenfs.com/en/decider_articles_194/686430220fbccd1a3d04938fdf0c861a"
    },
    diane: {
      nom: "Diane Farr",
      image: "https://i.pinimg.com/736x/5a/f5/73/5af573f3b76f9515e7186f401a44e47c.jpg"
    },
    chelsea: {
      nom: "Chelsea Arrington",
      image: "https://cdn.mos.cms.futurecdn.net/v2/t:0,l:280,cw:720,ch:720,q:80,w:720/nh9FwtjiafzJFqtAGYkBfX.jpg"
    
    },
    maddie: {
      nom: "Maddie Redfield",
      image: "https://i.pinimg.com/1200x/5a/f2/14/5af21405181122768c6b4c4767b58892.jpg"
    }
    
  };

  favs.forEach(id => {
    const perso = personnages[id];

    if (!perso) return;

    const card = document.createElement("div");
    card.classList.add("carte");

    card.innerHTML = `
      <img class="image-carte" src="${perso.image}" alt="${perso.nom}">
      <p class="nom-carte">${perso.nom}</p>
    `;

    container.appendChild(card);
  });

}
// VALIDATION FORMULAIRE 
const formConnexion = document.getElementById("formConnexion");

if (formConnexion) {
  formConnexion.addEventListener("submit", function(e) {
    e.preventDefault(); // empêche le reload

    // ici tu peux ajouter une validation si tu veux

    // redirection vers accueil
    window.location.href = "index.html";
  });
}
const formInscription = document.getElementById("formInscription");

if (formInscription) {

  formInscription.addEventListener("submit", function(e){
    e.preventDefault();

    const pseudo = document.getElementById("pseudo");
    const email = document.getElementById("email");
    const mdp = document.getElementById("motdepasse");
    const confirm = document.getElementById("confirmer");
    const message = document.getElementById("message");
    const genre = document.querySelector('input[name="genre"]:checked');

    let valid = true;
    let error = ""

    // PSEUDO 
    if(pseudo.value.length < 6){
      pseudo.style.border = "2px solid red";
      valid = false;
      error = "Le pseudo doit faire plus de 6 caractères"
    } else {
      pseudo.style.border = "2px solid green";
    }

    // EMAIL
    if(email.value === ""){
      email.style.border = "2px solid red";
      valid = false;
      error = "L'email est invalide"
    } else {
      email.style.border = "2px solid green";
    }

    // MOT DE PASSE 
    if(mdp.value.length < 8){
      mdp.style.border = "2px solid red";
      valid = false;
      error = "Le mdp doit faire plus de 8 caractères"
    } else {
      mdp.style.border = "2px solid green";
    }

    // CONFIRMATION MDP
    if(confirm.value !== mdp.value || confirm.value === ""){
      confirm.style.border = "2px solid red";
      valid = false;
      error = "Les mot de passe ne sont pas identique"
    } else {
      confirm.style.border = "2px solid green";
    }

    // GENRE
    if(!genre){
      valid = false;
      error = "Veuillez sélectionner un genre";
    } 

    // MESSAGE
    if(valid){
      message.innerText = "Inscription réussie ! Redirection vers la page de connexion.";
      message.style.color = "green";

      setTimeout(() => {
        window.location.href = "connexion.html";
      }, 2500);

    } else {
      message.innerText = error
      message.style.color = "red";
    }

  });

}

const lightbox = GLightbox({
  selector: '.glightbox'
});