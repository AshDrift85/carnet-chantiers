// page publique : pas de connexion, le client arrive avec le code dans l'adresse
const code = new URLSearchParams(window.location.search).get('code');
const formRdv = document.getElementById('formRdv');
const selectDate = document.getElementById('date');
const selectHeure = document.getElementById('heure');
const message = document.getElementById('message');

let creneaux = [];

// remplit la liste des heures pour le jour choisi
function remplirHeures() {
    selectHeure.innerHTML = '';
    for (const creneau of creneaux) {
        if (creneau.date === selectDate.value) {
            const option = document.createElement('option');
            option.value = creneau.heure;
            option.textContent = creneau.heure;
            selectHeure.appendChild(option);
        }
    }
}

async function chargerCreneaux() {
    const reponse = await fetch('/api/rdv/' + code);
    const donnees = await reponse.json();

    if (!reponse.ok) {
        message.className = 'text-danger';
        message.textContent = donnees.message;
        return;
    }

    creneaux = donnees;
    // un seul choix par jour dans la liste des jours
    const jours = [...new Set(creneaux.map((c) => c.date))];
    for (const jour of jours) {
        const option = document.createElement('option');
        option.value = jour;
        option.textContent = jour;
        selectDate.appendChild(option);
    }
    remplirHeures();
    formRdv.hidden = false;
}

selectDate.addEventListener('change', remplirHeures);

formRdv.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();

    const reponse = await fetch('/api/rdv/' + code, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: selectDate.value, heure: selectHeure.value }),
    });
    const donnees = await reponse.json();

    if (!reponse.ok) {
        message.className = 'text-danger';
        message.textContent = donnees.message;
        return;
    }

    formRdv.hidden = true;
    message.className = 'text-success';
    message.textContent = 'Rendez-vous confirme le ' + selectDate.value + ' a ' + selectHeure.value;
});

chargerCreneaux();
