const email = document.getElementById("email");
const password = document.getElementById("password");
const btnseconnecter = document.getElementById("btnseconnecter");

btnseconnecter.addEventListener("click", function() {
    const emailValue = email.value;
    const passwordValue = password.value;

    // Vous pouvez ajouter ici la logique de validation ou d'envoi des données
    console.log("Email:", emailValue);
    console.log("Mot de passe:", passwordValue);
    alert("Connexion réussie !, " + " Votre email est : " + emailValue + " " + "votre mot de passe est : " +   passwordValue); // Affiche une alerte de succès (vous pouvez personnaliser ce message)
    window.location.href = "accueil.html"; // Redirige vers la page d'accueil après la connexion
});


const seconnecterbtn = document.getElementById("btncochoix");
console.log(seconnecterbtn);

const formconnexion = document.getElementById("formconnexion");
console.log(formconnexion);



const btnchoix2 = document.getElementById("btnchoix2");
console.log(btnchoix2);


const forminscription = document.getElementById("forminscription");
console.log(forminscription);













seconnecterbtn.addEventListener("click", function() {
    formconnexion.style.display = "flex";
    forminscription.style.display = "none";

});



btnchoix2.addEventListener("click", function() {
    forminscription.style.display = "flex";
    formconnexion.style.display = "none";
}); 

const oeilconnexion = document.getElementById("oeilconnexion");
const passwordInput = document.querySelector(".mamanoeil input");

oeilconnexion.addEventListener("click", function() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
});

const oeilinscription = document.getElementById("oeilinscription");
const passwordInputInscription = document.querySelector(".mamanoeil input");

oeilinscription.addEventListener("click", function() {
    if (passwordInputInscription.type === "password") {
        passwordInputInscription.type = "text";
    } else {
        passwordInputInscription.type = "password";
    }
});