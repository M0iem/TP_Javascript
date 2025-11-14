// MERIEM YAFIR  

// EXERCICE 1 : 

function changerTexte() { 

    const p = document.querySelector("#texte1"); 

    p.innerText = "Texte modifié !"; 

} 

  

// EXERCICE 2 : 

function changerCouleur() { 

    const titre = document.querySelector("#titre2"); 

    titre.style.color = "red"; 

} 

  

function changerCouleurVert() { 

    const titre = document.querySelector("#titre2"); 

    titre.style.color = "green"; 

} 

  

function changerCouleurBleu() { 

    const titre = document.querySelector("#titre2"); 

    titre.style.color = "blue"; 

} 

  

// EXERCICE 3 :  

function ajouterContenu() { 

    const div = document.querySelector("#conteneur3"); 

    div.innerHTML = "<h4>Nouveau titre</h4><p>Nouveau paragraphe</p>"; 

} 

  

function effacerContenu() { 

    const div = document.querySelector("#conteneur3"); 

    div.innerHTML = ""; 

} 

// EXERCICE 4 : 

function ajouterClasse() { 

    const p = document.querySelector("#paragraphe4"); 

    p.classList.add("rouge", "grand-texte"); 

} 

  

function enleverClasse() { 

    const p = document.querySelector("#paragraphe4"); 

    p.classList.remove("rouge", "grand-texte"); 

} 

  

function basculerClasse() { 

    const p = document.querySelector("#paragraphe4"); 

    p.classList.toggle("bordure"); 

} 

// EXERCICE 5 : 

function colorierTous() { 

    const items = document.querySelectorAll(".item"); 

    items.forEach(function (item) { 

        item.style.backgroundColor = "yellow"; 

    }); 

} 

  

function numeroteTous() { 

    const items = document.querySelectorAll(".item"); 

    items.forEach(function (item, index) { 

        // On enlève éventuellement une numérotation précédente 

        const texteSansNumero = item.innerText.replace(/^\d+\.\s*/, ""); 

        item.innerText = (index + 1) + ". " + texteSansNumero; 

    }); 

} 

// EXERCICE 6 : 

function changerFond(couleur) { 

    // Changer le fond de la page 

    document.body.style.backgroundColor = couleur; 

  

    // Gérer la classe "actif" sur les boîtes 

    const boites = document.querySelectorAll(".boite"); 

    boites.forEach(function (boite) { 

        if (boite.style.backgroundColor === couleur) { 

            boite.classList.add("actif"); 

        } else { 

            boite.classList.remove("actif"); 

        } 

    }); 

} 

  

function reinitialiserFond() { 

    document.body.style.backgroundColor = ""; 

  

    const boites = document.querySelectorAll(".boite"); 

    boites.forEach(function (boite) { 

        boite.classList.remove("actif"); 

    }); 

} 

// EXERCICE 7 : 

function afficherNom() { 

    const nom = document.querySelector("#nom").value; 

    const p = document.querySelector("#affichage7"); 

  

    if (nom.trim() === "") { 

        p.innerText = "Votre nom apparaîtra ici"; 

    } else { 

        p.innerText = "Bonjour " + nom + " !"; 

    } 

} 

  

function appliquerCouleur() { 

    const select = document.querySelector("#couleur"); 

    const couleur = select.value; 

    const p = document.querySelector("#affichage7"); 

  

    if (couleur) { 

        p.style.color = couleur; 

    } else { 

        p.style.color = "black"; 

    } 

} 

// EXERCICE 8 : 

function ajouterTache() { 

    const input = document.querySelector("#tache"); 

    const texte = input.value.trim(); 

    const liste = document.querySelector("#listeTaches"); 

  

    if (texte === "") return; 

  

    const li = document.createElement("li"); 

    li.innerText = texte + " "; 

  

    const bouton = document.createElement("button"); 

    bouton.innerText = "X"; 

    bouton.onclick = function () { 

        supprimerTache(bouton); 

    }; 

  

    li.appendChild(bouton); 

    liste.appendChild(li); 

  

    input.value = ""; 

} 

  

function supprimerTache(bouton) { 

    const li = bouton.parentElement; 

    li.remove(); 

} 

  

function effacerTout() { 

    const liste = document.querySelector("#listeTaches"); 

    liste.innerHTML = ""; 

} 

// EXERCICE 9 : 
function incrementer() { 

    const h = document.querySelector("#compteur"); 

    let valeur = parseInt(h.innerText); 

    valeur++; 

    h.innerText = valeur; 

    ajusterCouleur(valeur); 

} 

  

function decrementer() { 

    const h = document.querySelector("#compteur"); 

    let valeur = parseInt(h.innerText); 

    valeur--; 

    h.innerText = valeur; 

    ajusterCouleur(valeur); 

} 

  

function reinitialiser() { 

    const h = document.querySelector("#compteur"); 

    h.innerText = 0; 

    ajusterCouleur(0); 

} 

  

function ajusterCouleur(valeur) { 

    const h = document.querySelector("#compteur"); 

    if (valeur > 0) { 

        h.style.color = "green"; 

    } else if (valeur < 0) { 

        h.style.color = "red"; 

    } else { 

        h.style.color = "black"; 

    } 

} 
// EXERCICE 10 : 

function afficherOnglet(numero) { 

    // 1. Cacher tous les contenus 

    const contenus = document.querySelectorAll(".contenu-onglet"); 

    contenus.forEach(function (c) { 

        c.classList.remove("visible"); 

        c.classList.add("cache"); 

    }); 

  

    // 2. Afficher le contenu sélectionné 

    const contenuActif = document.querySelector("#contenu" + numero); 

    contenuActif.classList.remove("cache"); 

    contenuActif.classList.add("visible"); 

  

    // 3. Enlever "actif" de tous les boutons 

    const boutons = document.querySelectorAll(".onglet"); 

    boutons.forEach(function (b) { 

        b.classList.remove("actif"); 

    }); 

  

    // 4. Ajouter "actif" au bouton correspondant 

    // (onglet 1 -> index 0, onglet 2 -> index 1, etc.) 

    boutons[numero - 1].classList.add("actif"); 

} 