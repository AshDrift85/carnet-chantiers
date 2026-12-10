const formulaire = document.getElementById('formConnexion');
const message = document.getElementById('message');
console.log('login.js charge');

formulaire.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();
    console.log('formulaire envoye');

    const reponse = await fetch('api/connexion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: document.getElementById('email').value,
            password: document.getElementById('password').value,
        }),
    });
    console.log('statut', reponse.status);

    const donnees = await reponse.json();
    // ... le reste ne change pas

    if (!reponse.ok) {
        message.className = 'text-danger';
        message.textContent = donnees.message;
        return;
    }
    // Garde le jeton dans le navigateur pour les autres pages
    localStorage.setItem('jeton', donnees.jeton);
window.location.href = 'clients.html'
});

