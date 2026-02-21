document.getElementById("recrutementForm").addEventListener("submit", function(e){
    e.preventDefault();

    // Récupérer les données
    let candidat = {
        id: Date.now(),
        nom: document.getElementById("nom").value,
        dateNaissance: document.getElementById("dateNaissance").value,
        sexe: document.getElementById("sexe").value,
        adresse: document.getElementById("adresse").value,
        telephone: document.getElementById("telephone").value,
        email: document.getElementById("email").value,
        poste: document.getElementById("poste").value,
        niveau: document.getElementById("niveau").value,
        motivation: document.getElementById("motivation").value
    };

    // Récupérer anciens candidats
    let candidats = JSON.parse(localStorage.getItem("candidats")) || [];

    // Ajouter nouveau candidat
    candidats.push(candidat);

    // Sauvegarder dans localStorage
    localStorage.setItem("candidats", JSON.stringify(candidats));

    alert("Candidature enregistrée avec succès !");
    window.location.href = "confirmation.html";
});