const listeRdv = document.getElementById('listeRdv');
const formLien = document.getElementById('formLien');
const selectClient = document.getElementById('client');
const message = document.getElementById('message');
const champLien = document.getElementById('lien');

async function afficherRdv() {
    const resultat = await appelApi('/api/rendez-vous');
    listeRdv.innerHTML = '';

    for (const rdv of resultat.donnees) {
        const ligne = document.createElement('tr');
        for (const valeur of [rdv.date_rdv, rdv.heure_rdv, rdv.client_nom]) {
            const cellule = document.createElement('td');
            cellule.textContent = valeur;
            ligne.appendChild(cellule);
        }

        const celluleBouton = document.createElement('td');
        const bouton = document.createElement('button');
        bouton.className = 'btn btn-outline-danger btn-sm';
        bouton.textContent = 'Annuler';
        bouton.addEventListener('click', async () => {
            if (!confirm('Annuler ce rendez-vous ?')) {
                return;
            }
            await appelApi('/api/rendez-vous/' + rdv.id, 'DELETE');
            afficherRdv();
        });
        celluleBouton.appendChild(bouton);
        ligne.appendChild(celluleBouton);

        listeRdv.appendChild(ligne);
    }
}

async function remplirClients() {
    const resultat = await appelApi('/api/clients');
    for (const client of resultat.donnees) {
        const option = document.createElement('option');
        option.value = client.id;
        option.textContent = client.nom;
        selectClient.appendChild(option);
    }
}

formLien.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();

    const resultat = await appelApi('/api/clients/' + selectClient.value + '/lien-rdv', 'POST');
    if (!resultat.ok) {
        message.className = 'text-danger';
        message.textContent = resultat.donnees.message;
        return;
    }

    // lien a envoyer au client
    champLien.value = window.location.origin + '/prendre-rdv.html?code=' + resultat.donnees.code;
    champLien.hidden = false;
    message.className = 'text-success';
    message.textContent = 'Lien cree (valable 7 jours, 1 seule utilisation) :';
});

remplirClients();
afficherRdv();
