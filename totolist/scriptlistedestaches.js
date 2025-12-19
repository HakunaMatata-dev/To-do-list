// Récupérer et envoyer API de liste des tâches
    
    let majtableau = function() {
        fetch('http://localhost:3000/todos')
        .then (data => data.json())
        .then (listeafaire => {

            // Récupérer le tableau de la page et vidage
            let tableaucorps = document.querySelector("#tableau-corps")
            tableaucorps.innerHTML =""

            // Faire macro pour chaque tâche
            listeafaire[0].todolist.forEach (choseafaire => {
                
                // Créer ligne tableau
                let ligne = document.createElement("tr")
                ligne.className = "ligne"
                
                // Créer cellule ID
                let celluleid = document.createElement("td")
                celluleid.className = "id"
                celluleid.textContent = choseafaire.id

                // Créer cellule texte
                let celluletext = document.createElement("td")
                celluletext.textContent = choseafaire.text

                // Créer cellule terminé
                let celluletermine = document.createElement("td")
                let termine = choseafaire.is_complete
                if (termine === true) {
                    celluletermine.classList = "action-termine"
                    celluletermine.textContent = "Terminé"
                } else {
                    celluletermine.classList = "action-afaire"
                    celluletermine.textContent = "A faire"
                }

                // Créer cellule bouton
                let cellulebouton = document.createElement("td")
                const bouton = document.createElement("button")
                bouton.className = "button-detail"
                bouton.textContent = "Détails"
                    // Afficher les détails en cliquant sur le bouton du tableau
                    bouton.addEventListener ("click", function() {
                        const pagedetail = window.open(href = 'detailtaches.html', "_blank", "width=600,height=500");
                        pagedetail.onload = function () {
                            // Remplir la tache
                            const baliseTache = pagedetail.document.getElementById("nomtache")
                            baliseTache.textContent = choseafaire.text

                            // Remplir l'ID
                            const baliseId = pagedetail.document.getElementById("id")
                            const id = `${baliseId.textContent} ${choseafaire.id}`
                            baliseId.textContent = id

                            // Remplir la date
                            const baliseCreation = pagedetail.document.getElementById("date")
                            const creation = `${baliseCreation.textContent} ${choseafaire.created_at}`
                            baliseCreation.textContent = creation

                            // Remplir les tags
                            const baliseTag = pagedetail.document.getElementById("tag")
                            const tag = `${baliseTag.textContent} ${choseafaire.Tags}`
                            baliseTag.textContent = tag

                            // Remplir le statut et le bouton de cloture ou réouverture tâche
                            const baliseStatut = pagedetail.document.getElementById("statut") 
                            const baliseBoutonStatut = pagedetail.document.getElementById("btn-statut")
                            let statut = ""
                            let boutonStatut = ""
                            if (choseafaire.is_complete === true) {
                                statut = "Terminé"
                                boutonStatut = "Réouvrir tâche"
                            } else {
                                statut = "A faire"
                                boutonStatut = "Cloturer tâche"
                            }                      
                            const valeurStatut = `${baliseStatut.textContent} ${statut}`
                            baliseStatut.textContent = valeurStatut
                            baliseBoutonStatut.textContent = boutonStatut
                        }
                    })
                    cellulebouton.appendChild(bouton)
                
                
                // Envoyer dans la page
                ligne.appendChild(celluleid)
                ligne.appendChild(celluletext)
                ligne.appendChild(celluletermine)
                ligne.appendChild(cellulebouton)
                tableaucorps.appendChild(ligne)
            })
        })
        .catch(error => console.error("Erreur:", error));
    }
        
majtableau()

/*________________________________________________________________________________________________________*/

// Créer une tâche via le bouton de création de tâche

    // Faire apparaître ou disparaitre le formulaire de création de tâche en cliquant sur le bouton 
    let btnnvlletache = document.getElementById("btn-nvlletache")
    
    btnnvlletache.addEventListener ("click", function () {
        const formnvlletache = document.getElementById("form-nvlletache")    
        if (formnvlletache.style.display != "flex") {
            formnvlletache.style.display = "flex"
        } else {
            formnvlletache.style.display = "none"
        }
    })

    // Intégrer la nouvelle tâche dans le tableau
    let formnvlletache = document.getElementById("form-nvlletache")
    
    formnvlletache.addEventListener ("submit", function () {
        event.preventDefault()
        // Récupération des données
        const nomtache = document.getElementById("nom").value
        const tag1 = document.getElementById("tag1").value
        const tag2 = document.getElementById("tag2").value
        let aujourdhui = new Date ()
        // Concaténation des données
        const data = [
            {text : nomtache, created_at : aujourdhui, Tags : [tag1,tag2], is_complete : false}
        ]
        // Envoi des données
        fetch('http://localhost:3000/todos', {
            method : "POST",
            headers: {"Content-type":"application/json"},
            body : JSON.stringify(data[0])
        })
        // Mettre à jour le tableau et faire disparaître le formulaire
        majtableau()
        alert("Tableau mis à jour");
        formnvlletache.style.display = "none"
    })