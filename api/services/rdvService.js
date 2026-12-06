const db = require('../db');
const HEURES = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

async function listerCreneauxLibres() {
    // les crenaux pris
    const [pris] = await db.query(
        `SELECT DATE_FORMAT(date_rdv,'%Y-%m-%d') AS date_rdv,
                TIME_FORMAT(heure_rdv, '%H:%i') AS heure_rdv
        FROM rendez_vous
        WHERE statut = 'confirme' AND date_rdv >= CURDATE()`
    );

    const libres = [];
    //  les 30 prochains jours sans samedi et dimanche
    for (let i= 1; i <=30; i++) {
        const jour = new Date();
        jour.setDate(jour.getDate() +i);
        if (jour.getDay() === 0 || jour.getDay() === 6) continue;

        const date = jour.toLocaleDateString('sv-SE'); // format AAAA-MM-JJ
        for (const heure of HEURES) {
            const dejaPris = pris.some(
                (p) => p.date_rdv === date && p.heure_rdv === heure
            );
            if (!dejaPris) {
                libres.push({ date, heure });
            }
        }
    }
    return libres;
}

async function ajouterRdv(clientId, date, heure) {
    const [resultat] = await db.query(
        `INSERT INTO rendez_vous (client_id, date_rdv, heure_rdv, statut)
        VALUES (?, ?, ?, 'confirme')`,
        [clientId, date, heure]
    );
    return resultat.insertId;
}

async function listerRdv() {
    const [lignes] = await db.query(
        ` SELECT rendez_vous.id,
                 DATE_FORMAT(rendez_vous.date_rdv, '%Y-%m-%d') AS date_rdv,
                 TIME_FORMAT(rendez_vous.heure_rdv, '%H:%i') AS heure_rdv,
                 rendez_vous.statut,
                 client.nom AS client_nom
          FROM rendez_vous
          JOIN client ON rendez_vous.client_id = client.id
          WHERE rendez_vous.date_rdv >= CURDATE()
          ORDER BY rendez_vous.date_rdv, rendez_vous.heure_rdv`
    );
    return lignes;
}

async function trouverRdvParId(id) {
    const [lignes] = await db.query(
        'SELECT * FROM rendez_vous WHERE id = ?',
        [id]
    );
    return lignes[0];
}

async function supprimerRdv(id) {
    await db.query('DELETE FROM rendez_vous WHERE id = ?', [id]);
}

module.exports = { listerCreneauxLibres, ajouterRdv, listerRdv, trouverRdvParId, supprimerRdv };

