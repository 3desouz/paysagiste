import React, { useState } from "react";
import { T } from "../theme.js";
import { useMobile } from "../utils.jsx";
import { Card, Stitle, KpiCard } from "../components/UI.jsx";
const GRILLE = [
  {categorie:"Création jardins",prestation:"Main d'œuvre paysagiste",unite:"heure",prix_min:48,prix_max:65,notes:"Plantation, aménagement"},
  {categorie:"Création jardins",prestation:"Création massif vivaces fourni + posé",unite:"m²",prix_min:35,prix_max:55,notes:"Végétaux + plantation"},
  {categorie:"Création jardins",prestation:"Pose gazon en rouleau",unite:"m²",prix_min:4,prix_max:6,notes:"Fourniture + préparation sol"},
  {categorie:"Création jardins",prestation:"Ensemencement gazon",unite:"m²",prix_min:2,prix_max:4,notes:"Préparation + semis + arrosage"},
  {categorie:"Création jardins",prestation:"Fourniture + plantation arbre",unite:"u",prix_min:80,prix_max:400,notes:"Selon essence et taille"},
  {categorie:"Création jardins",prestation:"Fourniture + plantation haie",unite:"ml",prix_min:25,prix_max:60,notes:"Selon essence"},
  {categorie:"Création jardins",prestation:"Éclairage basse tension (par point)",unite:"u",prix_min:85,prix_max:160,notes:"Fourniture + pose"},
  {categorie:"Création jardins",prestation:"Bassin de jardin (forfait)",unite:"m²",prix_min:280,prix_max:480,notes:"Liner + filtration + plantes"},
  {categorie:"Entretien",prestation:"Tonte gazon + ramassage",unite:"m²",prix_min:0.30,prix_max:0.55,notes:"Par passage"},
  {categorie:"Entretien",prestation:"Taille haies",unite:"heure",prix_min:45,prix_max:65,notes:"Taille + évacuation déchets"},
  {categorie:"Entretien",prestation:"Taille arbustes + massifs",unite:"heure",prix_min:45,prix_max:65,notes:""},
  {categorie:"Entretien",prestation:"Désherbage manuel",unite:"heure",prix_min:42,prix_max:58,notes:""},
  {categorie:"Entretien",prestation:"Traitement phytosanitaire",unite:"m²",prix_min:0.80,prix_max:1.50,notes:"Produits homologués"},
  {categorie:"Entretien",prestation:"Contrat entretien annuel (12 passages)",unite:"forfait",prix_min:1200,prix_max:3600,notes:"Selon surface"},
  {categorie:"Terrasse & Allée",prestation:"Terrassement + décaissement",unite:"m²",prix_min:15,prix_max:28,notes:"Évacuation déblais incluse"},
  {categorie:"Terrasse & Allée",prestation:"Terrasse béton balayé",unite:"m²",prix_min:55,prix_max:85,notes:"Couleur sur option"},
  {categorie:"Terrasse & Allée",prestation:"Terrasse composite lame 140mm",unite:"m²",prix_min:85,prix_max:120,notes:"Fourniture + pose structure"},
  {categorie:"Terrasse & Allée",prestation:"Terrasse dalle sur plots",unite:"m²",prix_min:70,prix_max:110,notes:""},
  {categorie:"Terrasse & Allée",prestation:"Allée gravillons bordurée",unite:"ml",prix_min:45,prix_max:75,notes:"Bordurettes + géotextile + gravier"},
  {categorie:"Terrasse & Allée",prestation:"Allée dalles béton",unite:"m²",prix_min:65,prix_max:95,notes:""},
  {categorie:"Arrosage automatique",prestation:"Arrosage intégré (par zone)",unite:"zone",prix_min:280,prix_max:480,notes:"Tuyaux + tête + raccords"},
  {categorie:"Arrosage automatique",prestation:"Programmateur 6 stations",unite:"u",prix_min:180,prix_max:320,notes:"Fourniture + pose + paramétrage"},
  {categorie:"Arrosage automatique",prestation:"Récupérateur eau de pluie 1000L",unite:"u",prix_min:480,prix_max:780,notes:"Cuve + installation"},
  {categorie:"Arrosage automatique",prestation:"Micro-irrigation potager",unite:"forfait",prix_min:180,prix_max:350,notes:"Goutte à goutte + programmateur"},
];
const CATS = ['Création jardins', 'Entretien', 'Terrasse & Allée', 'Arrosage automatique'];
const CAT_COLORS = {"Création jardins":"#2A7A2A","Entretien":"#5A8A1A","Terrasse & Allée":"#7A5A1A","Arrosage automatique":"#1A6A8A"};
export default function PageTarifs() {
  const isMobile = useMobile();
  const [cat,setCat] = useState("Tous");
  const [q,setQ] = useState("");
  const rows = GRILLE.filter(r=>(cat==="Tous"||r.categorie===cat)&&(!q||r.prestation.toLowerCase().includes(q.toLowerCase())));
  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
        <div>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:isMobile?22:28,fontWeight:400,color:T.ink}}>Grille tarifaire</h1>
          <p style={{fontSize:12,color:T.inkMuted}}>Tarifs indicatifs HT — Aix-en-Provence & région PACA · 2025</p>
        </div>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="🔍 Rechercher..." style={{padding:"8px 14px",fontSize:12,fontFamily:"Syne,sans-serif",border:`1px solid ${T.border}`,borderRadius:8,background:T.surfaceAlt,color:T.ink,outline:"none",width:200}}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"repeat(2,1fr)":"repeat(4,1fr)",gap:14}}>
        <KpiCard key="Prestations" label="Prestations" value="32" sub="4 catégories" accent={T.gold}/>,<KpiCard key="MO paysagiste" label="MO paysagiste" value="48–65 €/h" sub="Création et entretien" accent={T.gold}/>,<KpiCard key="Gazon rouleau" label="Gazon rouleau" value="4–6 €/m²" sub="Fourniture + pose" accent={T.gold}/>,<KpiCard key="Terrasse composite" label="Terrasse composite" value="85–120 €/m²" sub="Fourniture + pose" accent={T.gold}/>
      </div>
      <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        {["Tous",...CATS].map(c=>{
          const color=c==="Tous"?T.gold:CAT_COLORS[c]||T.inkMuted;
          const active=cat===c;
          return(<button key={c} onClick={()=>setCat(c)} style={{background:active?color:"transparent",color:active?"#fff":color,border:`1.5px solid ${color}`,borderRadius:20,padding:"5px 14px",cursor:"pointer",fontSize:11,fontFamily:"Syne,sans-serif",fontWeight:active?700:500}}>{c}</button>);
        })}
        <span style={{marginLeft:"auto",fontSize:11,color:T.inkFaint}}>{rows.length} prestation{rows.length>1?"s":""}</span>
      </div>
      {CATS.filter(c=>cat==="Tous"||cat===c).map(c=>{
        const r=rows.filter(x=>x.categorie===c); if(!r.length) return null;
        const color=CAT_COLORS[c]||T.gold;
        return (<Card key={c}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
            <div style={{width:4,height:22,borderRadius:2,background:color,flexShrink:0}}/>
            <Stitle style={{marginBottom:0,color}}>{""+c}</Stitle>
            <span style={{fontSize:11,color:T.inkFaint,marginLeft:"auto"}}>{r.length} prestation{r.length>1?"s":""}</span>
          </div>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",minWidth:500,borderCollapse:"collapse"}}>
              <thead><tr>{[["prestation","Prestation"],["unite","Unité"],["prix_min","Min HT"],["prix_max","Max HT"],["notes","Remarques"]].map(([k,l])=><th key={k} className="th">{l}</th>)}</tr></thead>
              <tbody>{r.map((x,i)=>{
                const m=x.prix_max>0&&x.prix_min!==x.prix_max?Math.round((x.prix_min+x.prix_max)/2):null;
                return(<tr key={i} className="rh">
                  <td className="td" style={{fontWeight:600}}>{""+x.prestation}</td>
                  <td className="td"><span className="pill" style={{background:T.surfaceAlt,color:T.inkMuted}}>{""+x.unite}</span></td>
                  <td className="td" style={{color:T.ok,fontWeight:700}}>{""+( x.prix_min>0?x.prix_min+" €":"Sur devis" )}</td>
                  <td className="td"><div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontWeight:700,color:T.danger}}>{""+( x.prix_max>0?x.prix_max+" €":"—" )}</span>{m&&<span style={{fontSize:10,color:T.inkFaint,background:T.surfaceAlt,borderRadius:4,padding:"1px 6px"}}>moy.{m}€</span>}</div></td>
                  <td className="td" style={{color:T.inkFaint,fontSize:11}}>{""+( x.notes||"—" )}</td>
                </tr>);
              })}
              </tbody>
            </table>
          </div>
        </Card>);
      })}
      <div style={{background:T.surfaceAlt,border:`1px solid ${T.border}`,borderRadius:12,padding:"14px 18px",display:"flex",gap:10}}>
        <span style={{fontSize:16}}>ℹ️</span>
        <p style={{fontSize:11,color:T.inkMuted,lineHeight:1.7}}><strong>Prix indicatifs HT 2025.</strong> Ces tarifs sont donnés à titre indicatif. Tout engagement de prix fait l'objet d'un devis signé. TVA applicable selon réglementation en vigueur.</p>
      </div>
    </div>
  );
}