const btnClose = document.querySelector("#btnClose");
const btnOpen = document.querySelector("#btnOpen");
const topMenu = document.querySelector(".topnav__menu");
const body = document.querySelector("body");
const main = document.querySelector("main");
const menuOverlay = document.querySelector("#menuOverlay");
const media = window.matchMedia("(width < 75em)");

console.log(btnClose);
function setUpTopnav(e) {
  if (!topMenu || !body) return;
  if (e.matches) {
    topMenu.setAttribute("inert", "");
    topMenu.classList.add("remove-transition");
  } else {
    topMenu.classList.remove("remove-transition");

    topMenu.removeAttribute("inert");
  }
}

function openMobileMenu() {
  if (!btnOpen || !topMenu || !main || !body) return;
  btnOpen.setAttribute("aria-expanded", "true");
  topMenu.removeAttribute("inert");
  topMenu.classList.remove("remove-transition");
  main.setAttribute("inert", "");
  bodyScrollLockUpgrade.disableBodyScroll(body);

  menuOverlay.classList.add("active");
}

function closeMobileMenu() {
  if (!btnOpen || !topMenu || !main || !body) return;
  btnOpen.setAttribute("aria-expanded", "false");
  topMenu.setAttribute("inert", "");
  main.removeAttribute("inert");
  bodyScrollLockUpgrade.enableBodyScroll(body);
  setTimeout(() => {
    topMenu.classList.add("remove-transition");
  }, 500);
  menuOverlay.classList.remove("active");
}

btnOpen?.addEventListener("click", openMobileMenu);

btnClose?.addEventListener("click", closeMobileMenu);

setUpTopnav(media);
media?.addEventListener("change", (e) => {
  setUpTopnav(e);
});
