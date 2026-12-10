// l'id du chantier est dans l'adresse : chantier.html?id=3
const idChantier = new URLSearchParams(window.location.search).get('id');
if (!idChantier) {
    window.location.href = 'chantiers.html';
}

const listeMateriel = document.getElementById('listeMateriel');
const formMateriel = document.getElementById('formMateriel');
const messageMateriel = document.getElementById('messageMateriel');
const listeNotes = document.getElementById('listeNotes');
const formNote = document.getElementById('formNote');
const messageNote = document.getElementById('messageNote');

async function afficherChantier() {
    const resultat = await appelApi('/api/chantiers/' + idChantier);
    if (!resultat.ok) {
        window.location.href = 'chantiers.html';
        return;
    }
    const chantier = resultat.donnees;
    document.getElementById('titreChantier').textContent = chantier.titre;
    document.getElementById('clientChantier').textContent = chantier.client_nom;
    document.getElementById('statutChantier').textContent = chantier.statut;
    document.getElementById('debutChantier').textContent = chantier.date_debut ? chantier.date_debut.slice(0, 10) : '-';
    document.getElementById('descriptionChantier').textContent = chantier.description || '';

    // remplit le formulaire de modification avec les valeurs actuelles
    document.getElementById('modTitre').value = chantier.titre;
    document.getElementById('modDescription').value = chantier.description || '';
    document.getElementById('modStatut').value = chantier.statut;
    document.getElementById('modDateDebut').value = chantier.date_debut ? chantier.date_debut.slice(0, 10) : '';
}

async function afficherMateriel() {
    const resultat = await appelApi('/api/chantiers/' + idChantier + '/materiel');
    listeMateriel.innerHTML = '';

    for (const piece of resultat.donnees) {
        const ligne = document.createElement('tr');
        for (const valeur of [piece.designation, piece.quantite, piece.prix_unitaire]) {
            const cellule = document.createElement('td');
            cellule.textContent = valeur === null ? '' : valeur;
            ligne.appendChild(cellule);
        }
        listeMateriel.appendChild(ligne);
    }
}

async function afficherNotes() {
    const resultat = await appelApi('/api/chantiers/' + idChantier + '/notes');
    listeNotes.innerHTML = '';

    for (const note of resultat.donnees) {
        const element = document.createElement('li');
        element.className = 'list-group-item';
        const date = new Date(note.createdAt).toLocaleString('fr-FR');
        element.textContent = date + ' - ' + note.contenu;
        listeNotes.appendChild(element);
    }
}

formMateriel.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();

    const resultat = await appelApi('/api/chantiers/' + idChantier + '/materiel', 'POST', {
        designation: document.getElementById('designation').value,
        quantite: document.getElementById('quantite').value,
        prix_unitaire: document.getElementById('prix').value || null,
    });

    if (!resultat.ok) {
        messageMateriel.className = 'text-danger';
        messageMateriel.textContent = resultat.donnees.message;
        return;
    }
    formMateriel.reset();
    messageMateriel.className = 'text-success';
    messageMateriel.textContent = 'Materiel ajoute';
    afficherMateriel();
});

formNote.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();

    const resultat = await appelApi('/api/chantiers/' + idChantier + '/notes', 'POST', {
        contenu: document.getElementById('contenu').value,
    });

    if (!resultat.ok) {
        messageNote.className = 'text-danger';
        messageNote.textContent = resultat.donnees.message;
        return;
    }
    formNote.reset();
    messageNote.className = 'text-success';
    messageNote.textContent = 'Note ajoutee';
    afficherNotes();
});

const formModifier = document.getElementById('formModifier');
const messageModifier = document.getElementById('messageModifier');

formModifier.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();

    const resultat = await appelApi('/api/chantiers/' + idChantier, 'PUT', {
        titre: document.getElementById('modTitre').value,
        description: document.getElementById('modDescription').value,
        statut: document.getElementById('modStatut').value,
        date_debut: document.getElementById('modDateDebut').value || null,
    });

    if (!resultat.ok) {
        messageModifier.className = 'text-danger';
        messageModifier.textContent = resultat.donnees.message;
        return;
    }
    messageModifier.className = 'text-success';
    messageModifier.textContent = 'Chantier modifie';
    afficherChantier();
});

document.getElementById('supprimerChantier').addEventListener('click', async () => {
    if (!confirm('Supprimer ce chantier ?')) {
        return;
    }
    await appelApi('/api/chantiers/' + idChantier, 'DELETE');
    window.location.href = 'chantiers.html';
});

afficherChantier();
afficherMateriel();
afficherNotes();
