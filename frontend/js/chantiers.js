const listeChantiers = document.getElementById('listeChantiers');
const formChantier = document.getElementById('formChantier');
const selectClient = document.getElementById('client');
const message = document.getElementById('message');

async function afficherChantiers() {
    const resultat = await appelApi('/api/chantiers');
    listeChantiers.innerHTML = '';

    for (const chantier of resultat.donnees) {
        const ligne = document.createElement('tr');
        const valeurs = [
            chantier.titre,
            chantier.client_nom,
            chantier.statut,
            chantier.date_debut ? chantier.date_debut.slice(0, 10) : '',
        ];

        for (const valeur of valeurs) {
            const cellule = document.createElement('td');
            if (valeur === chantier.titre) {
                // le titre est un lien vers la page du chantier
                const lien = document.createElement('a');
                lien.href = 'chantier.html?id=' + chantier.id;
                lien.textContent = valeur;
                cellule.appendChild(lien);
            } else {
                cellule.textContent = valeur;
            }
            ligne.appendChild(cellule);
        }
        listeChantiers.appendChild(ligne);
    }
}

// remplit la liste deroulante avec les clients
async function remplirClients() {
    const resultat = await appelApi('/api/clients');

    for (const client of resultat.donnees) {
        const option = document.createElement('option');
        option.value = client.id;
        option.textContent = client.nom;
        selectClient.appendChild(option);
    }
}

formChantier.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();

    const resultat = await appelApi('/api/chantiers', 'POST', {
        client_id: selectClient.value,
        titre: document.getElementById('titre').value,
        description: document.getElementById('description').value,
        statut: document.getElementById('statut').value,
        date_debut: document.getElementById('dateDebut').value || null,
    });

    if (!resultat.ok) {
        message.className = 'text-danger';
        message.textContent = resultat.donnees.message;
        return;
    }

    formChantier.reset();
    message.className = 'text-success';
    message.textContent = 'Chantier ajoute';
    afficherChantiers();
});

remplirClients();
afficherChantiers();