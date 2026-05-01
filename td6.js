
let maDiv = document.createElement("div");


let p = document.createElement("p");
p.textContent = "Ceci est un paragraphe";


let btnText = document.createElement("button");
btnText.textContent = "Changer texte";


let btnStyle = document.createElement("button");
btnStyle.textContent = "Changer style";


maDiv.appendChild(p);
maDiv.appendChild(btnText);
maDiv.appendChild(btnStyle);


document.body.appendChild(maDiv);


btnText.addEventListener("click", function () {
  p.textContent = "Le texte a été modifié";
});

// 🎯 Événement bouton style
btnStyle.addEventListener("click", function () {
  p.style.backgroundColor = "lightblue";
  p.style.textAlign = "center";
});
