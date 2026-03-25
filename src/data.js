import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY);
export const POLES = {
  creation:  { label:"Création jardins", color:"#2A7A2A", bg:"#D0EDD0", icon:"🌿" },
  entretien: { label:"Entretien",        color:"#5A8A1A", bg:"#E4F0CC", icon:"✂️" },
  terrasse:  { label:"Terrasse / Allée", color:"#7A5A1A", bg:"#EDE0CC", icon:"🪨" },
  arrosage:  { label:"Arrosage auto",    color:"#1A6A8A", bg:"#CCE4EE", icon:"💧" },
};
export const CLIENT_TYPES = {
  particulier:  { label:"Particulier",   color:"#2A7A2A", bg:"#D0EDD0" },
  syndic:       { label:"Syndic / Copro",color:"#5A8A1A", bg:"#E4F0CC" },
  entreprise:   { label:"Entreprise",    color:"#7A5A1A", bg:"#EDE0CC" },
  collectivite: { label:"Collectivité",  color:"#1A6A8A", bg:"#CCE4EE" },
};
export const initClients = [
  { id:1,  nom:"M. et Mme Fontaine",      ville:"Aix-en-Provence (13)",contact:"06 11 22 33 44",               siren:"",          type:"particulier",  acquisition:"Bouche-à-oreille",ca:8400,  derniereCommande:"2025-07-20", notes:"Jardin 800m². Contrat entretien mensuel + création pergola.",    pole:"creation" },
  { id:2,  nom:"Résidence Les Oliviers",  ville:"Aix-en-Provence (13)",contact:"Syndic — 04 42 11 22 33",      siren:"501000100", type:"syndic",       acquisition:"Appel d'offres",  ca:22000, derniereCommande:"2025-07-15", notes:"72 lots. Contrat espaces verts annuel + taille haies trim.", pole:"entretien" },
  { id:3,  nom:"Hôtel Mas Provençal",     ville:"Rousset (13)",        contact:"M. Blanc — 04 42 44 55 66",    siren:"412001234", type:"entreprise",   acquisition:"Recommandation",  ca:12000, derniereCommande:"2025-07-10", notes:"Parc 2ha. Entretien + projets création ponctuels.",          pole:"entretien" },
  { id:4,  nom:"Mairie de Pertuis",       ville:"Pertuis (84)",        contact:"M. Perrin — 04 90 11 22 33",   siren:"218400100", type:"collectivite", acquisition:"AO",              ca:18000, derniereCommande:"2025-06-30", notes:"Espaces publics. Contrat 3 ans entretien parcs et jardins.",  pole:"entretien" },
  { id:5,  nom:"M. Durand Alain",        ville:"Meyreuil (13)",       contact:"06 55 44 33 22",               siren:"",          type:"particulier",  acquisition:"Site web",        ca:4800,  derniereCommande:"2025-07-18", notes:"Piscine + terrasse + jardin à créer. Terrain nu.",            pole:"terrasse" },
  { id:6,  nom:"M. Renard Jacques",      ville:"Puyricard (13)",      contact:"06 77 88 99 00",               siren:"",          type:"particulier",  acquisition:"Réseaux sociaux", ca:2200,  derniereCommande:"2025-07-05", notes:"Arrosage automatique + potager.",                             pole:"arrosage" },
];
export const INFOGRAPHIE_CATS = ["Création jardin","Entretien régulier","Terrasse / Allée","Arrosage automatique","Élagage / Abattage"];
export const initProjets = [
  { id:1, pole:"creation",  nom:"Jardin Méditerranéen — M. et Mme Fontaine",    client:1, statut:"En cours",  datedemande:"2025-07-01", date:"2025-09-15", montant:14800, heures:60, heuresSaisies:28, responsable:"Julien (paysagiste)", desc:"Terrasse bois composite 60m² + massifs vivaces + olivier centenaire + éclairage basse tension.", avancement:47, adresse:"12 chemin des Amandiers, 13100 Aix", dateConfirmee:true,  sav:false },
  { id:2, pole:"entretien", nom:"Contrat espaces verts — Résidence Oliviers",    client:2, statut:"En cours",  datedemande:"2025-01-01", date:"2025-12-31", montant:12000, heures:48, heuresSaisies:24, responsable:"Nadia (jardinière)", desc:"12 passages/an : tonte, taille, désherbage, soufflage. 2400m² espaces verts.", avancement:50, adresse:"Résidence Les Oliviers, Aix-en-Provence", dateConfirmee:true,  sav:false },
  { id:3, pole:"terrasse",  nom:"Terrasse + allée — M. Durand",                  client:5, statut:"Planifié",  datedemande:"2025-07-15", date:"2025-08-30", montant:9600,  heures:32, heuresSaisies:0,  responsable:"Julien (paysagiste)", desc:"Terrasse béton balayé 80m² + allée gravillons bordurés 40ml + massifs.", avancement:0,  adresse:"Route de Meyreuil, 13590 Meyreuil",  dateConfirmee:true,  sav:false },
  { id:4, pole:"arrosage",  nom:"Arrosage automatique intégré — M. Renard",      client:6, statut:"Terminé",   datedemande:"2025-06-20", date:"2025-07-10", montant:3200,  heures:12, heuresSaisies:12, responsable:"Thomas (arrosage)",  desc:"14 zones + programmateur 9 stations + récupérateur eau de pluie 1000L.", avancement:100,adresse:"Chemin du Moulin, 13540 Puyricard",  dateConfirmee:true,  sav:false },
  { id:5, pole:"entretien", nom:"Parc Hôtel Mas Provençal — 2ha",               client:3, statut:"En cours",  datedemande:"2025-04-01", date:"2025-12-31", montant:8000,  heures:40, heuresSaisies:20, responsable:"Nadia (jardinière)", desc:"Entretien biannuel parc 2ha + interventions ponctuelles piscine + haies.", avancement:50, adresse:"Route de Trets, 13790 Rousset",       dateConfirmee:true,  sav:false },
  { id:6, pole:"entretien", nom:"Espaces publics — Mairie de Pertuis Q3",       client:4, statut:"À faire",   datedemande:"2025-07-20", date:"2025-09-30", montant:4500,  heures:20, heuresSaisies:0,  responsable:"Nadia (jardinière)", desc:"Tonte parcs + taille arbustes places publiques + débroussaillage.", avancement:0,  adresse:"Pertuis (84)",                        dateConfirmee:false, sav:false },
];
export const initStocks = [
  { id:1,  nom:"Gravillons blancs calibre 10/14 (tonne)",categorie:"Minéraux",   pole:"terrasse", qty:8,   unite:"tonne",  seuil:3,  prixAchat:42,  fournisseur:"Carrière Peyrolles" },
  { id:2,  nom:"Béton désactivé (sac 40kg)",             categorie:"Liants",     pole:"terrasse", qty:24,  unite:"sac",    seuil:10, prixAchat:14,  fournisseur:"Point P" },
  { id:3,  nom:"Lame terrasse composite 140x23 (4m)",    categorie:"Bois / Composite",pole:"terrasse",qty:40,unite:"lame",seuil:15, prixAchat:18,  fournisseur:"Silvadec" },
  { id:4,  nom:"Bordurette béton grise (ml)",            categorie:"Minéraux",   pole:"terrasse", qty:120, unite:"ml",     seuil:40, prixAchat:5.5, fournisseur:"BigMat" },
  { id:5,  nom:"Terreau universel 70L",                  categorie:"Végétaux",   pole:"creation", qty:15,  unite:"sac",    seuil:6,  prixAchat:12,  fournisseur:"Espace vert Pro" },
  { id:6,  nom:"Gazon en rouleau (m²)",                  categorie:"Végétaux",   pole:"creation", qty:200, unite:"m²",     seuil:50, prixAchat:4.5, fournisseur:"Graminor" },
  { id:7,  nom:"Lavande Hidcote (pot 2L)",               categorie:"Végétaux",   pole:"creation", qty:30,  unite:"u",      seuil:10, prixAchat:4.2, fournisseur:"Pépinière Provence" },
  { id:8,  nom:"Tuyau arrosage enterré 25mm (rouleau 50m)",categorie:"Arrosage", pole:"arrosage", qty:4,   unite:"rouleau",seuil:2,  prixAchat:65,  fournisseur:"Rain Bird" },
  { id:9,  nom:"Tête arroseur escamotable 30cm",         categorie:"Arrosage",   pole:"arrosage", qty:20,  unite:"u",      seuil:8,  prixAchat:12,  fournisseur:"Rain Bird" },
  { id:10, nom:"Programmateur 9 stations",               categorie:"Arrosage",   pole:"arrosage", qty:3,   unite:"u",      seuil:1,  prixAchat:85,  fournisseur:"Hunter" },
  { id:11, nom:"Engrais granulé longue durée (5kg)",     categorie:"Produits",   pole:"entretien",qty:8,   unite:"sac",    seuil:4,  prixAchat:22,  fournisseur:"Osmocote" },
  { id:12, nom:"Fil nylon taille haie 3mm (bobine)",     categorie:"Consommable",pole:"entretien",qty:6,   unite:"bobine", seuil:3,  prixAchat:18,  fournisseur:"Husqvarna" },
];
export const initFactures = [
  { id:"F-2025-021", client:1, pole:"creation",  montant:5920,  emise:"2025-07-10", echeance:"2025-08-10", statut:"En attente", desc:"Acompte 40% — Jardin méditerranéen Fontaine" },
  { id:"F-2025-022", client:2, pole:"entretien", montant:3000,  emise:"2025-07-01", echeance:"2025-07-31", statut:"En retard",  desc:"Entretien Résidence Oliviers Q2 2025" },
  { id:"F-2025-023", client:5, pole:"terrasse",  montant:2880,  emise:"2025-07-16", echeance:"2025-08-16", statut:"En attente", desc:"Acompte 30% — Terrasse + allée M. Durand" },
  { id:"F-2025-024", client:6, pole:"arrosage",  montant:3200,  emise:"2025-07-12", echeance:"2025-07-26", statut:"Payée",      desc:"Arrosage automatique complet M. Renard" },
];
export const initArchives = [
  { id:101, pole:"creation", nom:"Jardin contemporain 600m² — Particulier Aix", client:1, dateDebut:"2025-04-01", dateFin:"2025-06-15", montant:18000, heuresSaisies:72, responsable:"Julien", adresse:"Aix-en-Provence", desc:"Jardin néerlandais : plantation, terrasse 80m², piscine naturelle, éclairage.", bilan:"Chantier référence. Photos publiées sur site web.", photos:[{nom:"Avant",type:"avant",url:"",date:"2025-04-01"},{nom:"Après",type:"apres",url:"",date:"2025-06-15"}], docs:[{nom:"Facture F-2025-014.pdf",type:"facture",url:""}], accesPosteur:null, sav:false, notesSav:"", avancement:100 },
];
export const initAO = [
  { id:1, titre:"Entretien espaces verts — Communauté Pays d'Aix", donneur:"CPA", montantEstime:45000, dateLimite:"2025-10-01", statut:"Veille", description:"Marché 3 ans entretien espaces verts communautaires.", notes:"Surveiller publication BOAMP.", pieces:{dc1:false,dc2:false,kbis:true,rc:true,urssaf:false,fisc:false,memo:false,refs:false,devis:false,assur:false} },
];
export const initDevis = [
  { id:1, numero:"DEV-2025-001", client:5, statut:"Accepté", dateCreation:"2025-07-12", dateValidite:"2025-08-12", objet:"Terrasse béton balayé + allée gravillons M. Durand", notes:"Acompte 30% commande, solde réception.", lignes:[{id:1,desc:"Terrassement + décaissement 120m²",qte:1,unite:"forfait",prixUnit:1200,tva:20},{id:2,desc:"Terrasse béton balayé 80m²",qte:80,unite:"m²",prixUnit:55,tva:20},{id:3,desc:"Allée gravillons bordurée 40ml",qte:40,unite:"ml",prixUnit:68,tva:20},{id:4,desc:"Massifs vivaces 3 zones",qte:1,unite:"forfait",prixUnit:1800,tva:20}] },
];
export const initCommandes3d = [
  { id:"SVC-2025-001", client:2, statut:"Payé",    datedemande:"2025-07-01", date:"2025-07-05", montant:480,  benefice:144, ville:"Aix",    desc:"Passage entretien juin — tonte + taille 12 haies + soufflage.",      service:"Entretien régulier" },
  { id:"SVC-2025-002", client:3, statut:"Confirmé",datedemande:"2025-07-18", date:"2025-07-25", montant:680,  benefice:204, ville:"Rousset", desc:"Taille palmiers + nettoyage piscine naturelle + massifs.",           service:"Entretien régulier" },
  { id:"SVC-2025-003", client:4, statut:"Payé",    datedemande:"2025-06-28", date:"2025-07-02", montant:1200, benefice:360, ville:"Pertuis", desc:"Débroussaillage estival bords de routes communales 3ha.",            service:"Entretien espaces publics" },
];
export const initFluxInterpoles = [];
export const initEquipes = [
  { id:1, nom:"Équipe Création",  responsable:"Julien Vernier",  membres:["Julien Vernier","Alex Morin"],  couleur:"#2A7A2A", poles:["creation","terrasse"] },
  { id:2, nom:"Équipe Entretien", responsable:"Nadia Ben Youssef",membres:["Nadia Ben Youssef","Seb Roy"], couleur:"#5A8A1A", poles:["entretien","arrosage"] },
];
export const chantiersMap = [
  { id:1, nom:"Jardin Fontaine — création", adresse:"12 chemin des Amandiers, 13100 Aix", lat:43.5297, lng:5.4474, statut:"En cours", pole:"creation" },
  { id:3, nom:"Terrasse Durand",            adresse:"Route de Meyreuil, 13590 Meyreuil",  lat:43.5100, lng:5.4900, statut:"Planifié", pole:"terrasse" },
];
export const initPoseurs = [
  { id:1, token:"TECH-001", nom:"Julien Vernier",    role:"Paysagiste concepteur",   email:"j.vernier@paysagiste.fr",   tel:"06 40 50 60 01", avatar:"JV", couleur:"#2A7A2A", chantiers:[1,3], stats:{chantiersFaits:42,caGenere:112000,savOuverts:0,noteMoyenne:4.9} },
  { id:2, token:"TECH-002", nom:"Nadia Ben Youssef", role:"Jardinière / Entretien",  email:"n.benyoussef@paysagiste.fr",tel:"06 40 50 60 02", avatar:"NB", couleur:"#5A8A1A", chantiers:[2,5,6],stats:{chantiersFaits:58,caGenere:82000, savOuverts:0,noteMoyenne:4.8} },
  { id:3, token:"TECH-003", nom:"Alex Morin",        role:"Ouvrier paysagiste",      email:"a.morin@paysagiste.fr",     tel:"06 40 50 60 03", avatar:"AM", couleur:"#7A5A1A", chantiers:[1,4], stats:{chantiersFaits:28,caGenere:48000, savOuverts:0,noteMoyenne:4.7} },
  { id:4, token:"TECH-004", nom:"Thomas Roux",       role:"Arrosage / Irrigation",   email:"t.roux@paysagiste.fr",      tel:"06 40 50 60 04", avatar:"TR", couleur:"#1A6A8A", chantiers:[4,6], stats:{chantiersFaits:22,caGenere:38000, savOuverts:0,noteMoyenne:4.9} },
  { id:5, token:"TECH-005", nom:"Sabine Olivier",    role:"Admin / Devis",           email:"s.olivier@paysagiste.fr",   tel:"06 40 50 60 05", avatar:"SO", couleur:"#8A7A4A", chantiers:[],    stats:{chantiersFaits:0, caGenere:0,     savOuverts:0,noteMoyenne:5.0} },
];
export const services = [
  { id:1, nom:"Main d'œuvre paysagiste",    pole:"creation",  tarif:52,  unite:"heure",   desc:"Plantation, création, aménagement" },
  { id:2, nom:"Tonte gazon (forfait/m²)",   pole:"entretien", tarif:0.35,unite:"m²",      desc:"Ramassage herbe inclus" },
  { id:3, nom:"Taille haies",               pole:"entretien", tarif:45,  unite:"heure",   desc:"Taille + évacuation déchets verts" },
  { id:4, nom:"Création massif vivaces",    pole:"creation",  tarif:35,  unite:"m²",      desc:"Fourniture + plantation" },
  { id:5, nom:"Arrosage automatique",       pole:"arrosage",  tarif:28,  unite:"m²",      desc:"Fourniture + pose + programmation" },
  { id:6, nom:"Terrasse composite",         pole:"terrasse",  tarif:95,  unite:"m²",      desc:"Fourniture + pose, lame composite" },
];
