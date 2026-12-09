const listeClients = document.getElementById('listeClients');
const formClient = document.getElementById('formClient');
const message = document.getElementById('message');

async function afficherClients() {
    const resultat = await appelApi('/api/clients');
    listeClients.innerHTML = '';

    for (const client of resultat.donnees) {
        const ligne = document.createElement('tr');
        const valeurs = [client.nom, client.telephone, client.email, client.adresse];

        for (const valeur of valeurs) {
            const cellule = document.createElement('td');
            cellule.textContent = valeur; // textContent : le texte n'est jamais lu comme du HTML
            ligne.appendChild(cellule);
        }
        listeClients.appendChild(ligne);
    }
}

formClient.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();

    const resultat = await appelApi('/api/clients', 'POST', {
        nom: document.getElementById('nom').value,
        telephone: document.getElementById('telephone').value,
        email: document.getElementById('email').value,
        adresse: document.getElementById('adresse').value,
    });

    if (!resultat.ok) {
        message.className = 'text-danger';
        message.textContent = resultat.donnees.message;
        return;
    }

    formClient.reset();
    message.className = 'text-success';
    message.textContent = 'Client ajoute';
    afficherClients();
});

afficherClients();