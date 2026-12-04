"use strict";

const btnTrocaDeTema = document.querySelector("#trocaDeTema");

btnTrocaDeTema.addEventListener("click", function () {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === "light" ? "dark" : "light";

  btnTrocaDeTema.innerHTML =
    html.dataset.theme === "dark" ? "modo claro" : "modo escuro";
});

// const copiarEmail = document.querySelector("#copiarEmail");

// copiarEmail.addEventListener("click", async () => {
//   const email = "daniel.augusto.cadore.ff@gmail.com";

//   try {
//     await navigator.clipboard.writeText(email);
//   } catch {
//     const campo = document.createElement("textarea");
//     campo.value = email;
//     document.body.appendChild(campo);
//     campo.select();
//     const copiou = document.execCommand("copy");
//     campo.remove();

//     if (!copiou) {
//       alert("Não foi possível copiar o e-mail.");
//       return;
//     }
//   }

//   alert("E-mail copiado!");
// });
