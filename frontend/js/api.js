// pas de jeton : retour a la page de connexion
if (!localStorage.getItem('jeton')) {
    window.location.href = 'index.html';
}

// fonction commune pour parler a l'api avec le jeton
async function appelApi(url, methode = 'GET', corps) {
    const reponse = await fetch(url, {
        method: methode,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('jeton'),
        },
        body: corps ? JSON.stringify(corps) : undefined,
    });
    // jeton expire ou invalide : retour page de connexion
    if (reponse.status === 401) {
        localStorage.removeItem('jeton');
        window.location.href = 'index.html';
        return null;
    }
    const donnees = await reponse.json();
    return {ok: reponse.ok, donnees: donnees};
}

// bouton de deconnexion
const boutonDeconnexion = document.getElementById('deconnexion');
if (boutonDeconnexion) {
    boutonDeconnexion.addEventListener('click', () => {
        localStorage.removeItem('jeton');
        window.location.href = 'index.html';
    });
}