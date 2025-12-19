// Gérer le bouton suppression de la tâche
    const btnSupprimer = document.getElementById("btn-supprimer")
    btnSupprimer.addEventListener ("click", function () {
        // Récupérer l'ID
        const baliseId = document.getElementById("id")
        const id = baliseId.textContent
        console.log(id)
    })



// Gérer le bouton réouverture de la tâche ou cloture de la tâche