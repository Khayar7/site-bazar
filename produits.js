/* ============================================================
   LE SEUL FICHIER À MODIFIER AU QUOTIDIEN
   1. BOUTIQUE : nom, numéro WhatsApp, livraison, horaires
   2. RAYONS   : les catégories
   3. PRODUITS : un bloc { ... } par article
   ============================================================ */

window.BOUTIQUE = {
  nom: "Le Bazar",               // nom provisoire
  logo: "",                      // ex. "images/logo.png" ; vide = le nom s'affiche en texte
  whatsapp: "33639980000",       // numéro FICTIF : indicatif + numéro, sans + ni espaces
  telephone: "06 39 98 00 00",
  email: "bonjour@exemple.fr",
  adresse: "Adresse de la boutique à compléter",
  horaires: "Horaires à compléter",
  devise: "XOF",                 // XOF : Sénégal, Côte d'Ivoire... / XAF : Cameroun, Gabon...
  fraisLivraison: 1500,
  livraisonOfferteDes: 50000,       // 0 = jamais offerte
  exemple: true                  // mettre false quand les vrais articles sont en place
};

window.RAYONS = [
  { id: "parfums", nom: "Parfums" },
  { id: "maison",  nom: "Maison" },
  { id: "mode",    nom: "Mode" },
  { id: "tech",    nom: "High-tech" },
  { id: "enfants", nom: "Enfants" },
  { id: "voyage",  nom: "Voyage" }
];

/* id         : court, unique, sans accent ni espace
   prix       : en chiffres, sans espace (9500)
   ancienPrix : facultatif, affiche une promotion
   choix      : facultatif, tailles ou couleurs ; chacun peut avoir son prix
   stock      : quantité disponible, 0 = épuisé
   nouveau    : true pour l'étiquette « Nouveau »
   photo      : "images/mon-article.jpg" (sinon un dessin est utilisé)
   fond       : couleur derrière l'article                                  */
window.PRODUITS = [
  { id: "ambre", rayon: "parfums", nom: "Eau de parfum Ambre et figue", prix: 5500, stock: 14, nouveau: true, fond: "#f7c8cf", photo: "images/ambre.jpg",
    choix: [{ nom: "50 ml", prix: 5500 }, { nom: "100 ml", prix: 9500 }],
    description: "Un parfum chaud et enveloppant : figue mûre en ouverture, ambre et bois doux ensuite. Mixte, plutôt pour le soir." },
  { id: "oranger", rayon: "parfums", nom: "Eau de parfum Fleur d'oranger", prix: 5000, stock: 9, fond: "#cdbdea", photo: "images/oranger.jpg",
    choix: [{ nom: "50 ml", prix: 5000 }, { nom: "100 ml", prix: 8000 }],
    description: "Floral et lumineux, avec une pointe d'agrumes. Facile à porter tous les jours." },
  { id: "bougie", rayon: "parfums", nom: "Bougie parfumée Cèdre", prix: 4500, stock: 22, fond: "#f6b02c", photo: "images/bougie.jpg",
    description: "Cire végétale dans un verre teinté réutilisable. Environ 40 heures de combustion." },
  { id: "lampe", rayon: "maison", nom: "Lampe de chevet design", prix: 12500, stock: 5, nouveau: true, fond: "#12505b", photo: "images/lampe.jpg",
    description: "Tête inclinable et lumière douce, pour une table de chevet ou un bureau. Alimentation par câble." },
  { id: "vase", rayon: "maison", nom: "Vase en céramique", prix: 8000, stock: 8, fond: "#f6b02c", photo: "images/vase.jpg",
    description: "Forme élancée, vert pâle, idéal pour des fleurs séchées. Hauteur 24 cm. Vendu sans les fleurs." },
  { id: "theiere", rayon: "maison", nom: "Théière style fonte 1 L", prix: 9500, ancienPrix: 12000, stock: 6, fond: "#cdbdea", photo: "images/theiere.jpg",
    description: "Finition texturée et anse rabattable. Lavage à la main conseillé." },
  { id: "sac", rayon: "mode", nom: "Cabas au crochet", prix: 14900, stock: 4, fond: "#bfe0ea", photo: "images/sac.jpg",
    choix: [{ nom: "Multicolore" }, { nom: "Rose" }],
    description: "Fait au crochet, anses robustes façon cuir. Chaque pièce varie légèrement." },
  { id: "lunettes", rayon: "mode", nom: "Lunettes de soleil écaille", prix: 4500, stock: 17, fond: "#f6b02c", photo: "images/lunettes.jpg",
    description: "Monture papillon effet écaille et verres teintés UV400. Vendues à l'unité, avec un étui souple." },
  { id: "montre", rayon: "mode", nom: "Montre à cadran blanc", prix: 12000, stock: 3, fond: "#cdbdea", photo: "images/montre.jpg",
    description: "Cadran épuré, boîtier doré rose et bracelet façon cuir. Mouvement à quartz." },
  { id: "casque", rayon: "tech", nom: "Casque Bluetooth", prix: 10000, stock: 7, nouveau: true, fond: "#f7c8cf", photo: "images/casque.jpg",
    description: "Micro intégré pour les appels et port pour carte mémoire. Se plie pour tenir dans un sac." },
  { id: "enceinte", rayon: "tech", nom: "Enceinte Bluetooth lumineuse", prix: 10900, ancienPrix: 12500, stock: 11, fond: "#a3163f", photo: "images/enceinte.jpg",
    description: "Lumières LED colorées, commandes tactiles et batterie rechargeable." },
  { id: "voiture", rayon: "enfants", nom: "Camion en bois coloré", prix: 6500, stock: 13, fond: "#bfe0ea", photo: "images/voiture.jpg",
    description: "Pièces en bois peint, facile à prendre en main pour les petits. À partir de 3 ans." },
  { id: "ballon", rayon: "enfants", nom: "Ballon de plage", prix: 2500, stock: 30, fond: "#12505b", photo: "images/ballon.jpg",
    description: "Gonflable et léger, pour la plage ou le jardin. Diamètre 35 cm, livré dégonflé." },
  { id: "cubes", rayon: "enfants", nom: "Cubes chiffres en bois", prix: 9000, stock: 0, fond: "#f7c8cf", photo: "images/cubes.jpg",
    description: "Cubes en bois gravés et colorés pour apprendre à compter. À partir de 3 ans." },
  { id: "valise", rayon: "voyage", nom: "Valise cabine", prix: 65000, stock: 6, fond: "#a3163f", photo: "images/valise.jpg",
    description: "Coque rigide jaune, quatre roues et poignée télescopique. Format cabine." },
  { id: "parapluie", rayon: "voyage", nom: "Parapluie rouge", prix: 4000, stock: 10, fond: "#cdbdea", photo: "images/parapluie.jpg",
    description: "Grande toile rouge et armature souple. Diamètre 100 cm." }
];
