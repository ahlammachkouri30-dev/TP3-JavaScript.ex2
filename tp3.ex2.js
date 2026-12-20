function fraisCarte(montant) {
    return montant * 0.02;
}

function fraisWallet(montant) {
    return montant * 0.01;
}

function fraisLivraison(montant) {
    return 20;
}

function effectuerPaiement(montant, calculerFrais) {
    if (montant <= 0) {
        console.log("Montant invalide");
        return;
    }

    let frais = calculerFrais(montant);
    let total = montant + frais;

    console.log("Montant initial :", montant, "DH");
    console.log("Frais :", frais, "DH");
    console.log("Total :", total, "DH");
}

effectuerPaiement(1000, fraisCarte);
effectuerPaiement(1000, fraisWallet);
effectuerPaiement(1000, fraisLivraison);

function fraisVirement(montant) {
    return 0;
}

effectuerPaiement(1000, fraisVirement);

function confirmerEmail(total) {
    console.log("Email : paiement confirmé de", total, "DH");
}

function confirmerSMS(total) {
    console.log("SMS : paiement confirmé de", total, "DH");
}

function effectuerPaiement(montant, calculerFrais, confirmer) {
    if (montant <= 0) {
        console.log("Montant invalide");
        return;
    }

    let frais = calculerFrais(montant);
    let total = montant + frais;

    console.log("Montant initial :", montant, "DH");
    console.log("Frais :", frais, "DH");
    console.log("Total :", total, "DH");

    if (confirmer)
        confirmer(total);
}

effectuerPaiement(1000, fraisCarte, confirmerEmail);

effectuerPaiement(500, fraisWallet, confirmerSMS);

effectuerPaiement(
    1000,
    function(montant) {
        return montant * 0.02;
    },
    total => console.log("Paiement confirme :", total, "DH")
);