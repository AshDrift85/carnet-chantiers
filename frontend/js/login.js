const formulaire = document.getElementById('formConnexion');
const message = document.getElementById('message');

formulaire.addEventListener('submit', async (evenement) => {
    evenement.preventDefault(); //empeche le rechargement de la page

    const reponse = await fetch('api/connexion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: document.getElementById('email').value,
            password: document.getElementById('password').value,
        }),
    });
    const donnees = await reponse.json();

    if (!reponse.ok) {
        message.className = 'text-danger';
        message.textContent = donnees.message;
        return;
    }
    // Garde le jeton dans le navigateur pour les autres pages
    localStorage.setItem('jeton', donnees.jeton);
window.location.href = 'clients.html'
});

