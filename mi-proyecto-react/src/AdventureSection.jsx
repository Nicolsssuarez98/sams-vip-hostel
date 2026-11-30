import { useMemo, useState } from "react";

const adventures = [
  { id:"suarez", name:{es:"Rafting en el Río Suárez",en:"Rafting on the Suárez River"}, intro:{es:"Rápidos clase IV–V",en:"Class IV–V rapids"}, description:{es:"El día de agua grande: una hora de carretera y luego rápidos donde rema todo el bote.",en:"A big-water day: about an hour on the road, followed by rapids where everyone paddles."}, level:"deep", kind:"water", duration:{es:"1,5–3 horas en el agua; reserva casi todo el día.",en:"1.5–3 hours on the water; allow almost a full day."}, image:"/images/activities/rafting-suarez-1280.avif", booking:true },
  { id:"parapente", name:{es:"Parapente en el Cañón del Chicamocha",en:"Paragliding in Chicamocha Canyon"}, intro:{es:"Vuelo biplaza · sin experiencia",en:"Tandem flight · no experience needed"}, description:{es:"Unos pasos de carrera en Dos Ventanas y debajo de tus pies solo queda cañón.",en:"A few running steps at Dos Ventanas, and the canyon opens beneath your feet."}, level:"more", kind:"air", duration:{es:"20–30 minutos en el cañón; en Curití, 12–15 minutos.",en:"20–30 minutes in the canyon; 12–15 minutes in Curití."}, image:"/images/activities/paragliding-776.avif", booking:true },
  { id:"tubing", name:{es:"Tubing en el Río Fonce",en:"Tubing on the Fonce River"}, intro:{es:"Tu propio neumático, rápidos de verdad",en:"Your own tube, real rapids"}, description:{es:"El mismo río del rafting en el Fonce, pero esta vez el bote eres tú.",en:"The same Fonce River as the rafting trip, but this time you are the boat."}, level:"start", kind:"water", duration:{es:"Aproximadamente 3 horas; confirmar con el operador.",en:"Approximately 3 hours; confirm with the operator."}, image:"/images/activities/river-tubing.jpg", booking:true },
  { id:"fonce", name:{es:"Rafting en el Río Fonce",en:"Rafting on the Fonce River"}, intro:{es:"Clase II–III · ideal para la primera vez",en:"Class II–III · great for first-timers"}, description:{es:"El río de la casa: rápidos movidos, paradas para nadar y llegada junto al parque.",en:"The local river: lively rapids, swimming stops and a finish beside the park."}, level:"start", kind:"water", duration:{es:"1–1,5 horas en el agua; 2–3 horas en total.",en:"1–1.5 hours on the water; 2–3 hours total."}, image:"/images/activities/rafting-fonce.jpg", booking:true },
  { id:"bungee", name:{es:"Bungee cerca de San Gil",en:"Bungee near San Gil"}, intro:{es:"70 m o 140 m: tú decides",en:"70 m or 140 m: you decide"}, description:{es:"Diez segundos de física y un día entero contándolo.",en:"Ten seconds of physics and a whole day of stories."}, level:"deep", kind:"air", duration:{es:"Alrededor de una hora en el sitio; confirmar.",en:"Around one hour on site; confirm."}, image:"/images/activities/bungee.jpg", booking:true },
  { id:"juancuri", name:{es:"Torrentismo en las Cascadas de Juan Curí",en:"Waterfall rappelling at Juan Curí"}, intro:{es:"Rapel por una cascada",en:"Rappel down a waterfall"}, description:{es:"Te echas para atrás, bajas caminando por la roca y la cascada grita por ti.",en:"Lean back, descend the rock face and let the waterfall do the shouting."}, level:"more", kind:"water", duration:{es:"2–3 horas, según el operador.",en:"2–3 hours, depending on the operator."}, image:"/images/activities/las-gachas.jpg", booking:true },
  { id:"caves", name:{es:"Espeleología: Cueva del Indio y Cueva de la Vaca",en:"Caving: Cueva del Indio and Cueva de la Vaca"}, intro:{es:"Dos cuevas, dos planes",en:"Two caves, two kinds of adventure"}, description:{es:"Murciélagos, barro y agua oscura: pregunta en recepción cuál cueva encaja contigo.",en:"Bats, mud and dark water: ask reception which cave suits you."}, level:"more", kind:"underground", duration:{es:"Unas 2 horas por cueva; confirmar.",en:"About 2 hours per cave; confirm."}, image:"/images/activities/cueva-vaca.jpg", booking:false },
  { id:"tejo", name:{es:"Noche de tejo",en:"Tejo night"}, intro:{es:"El deporte nacional, con estallido",en:"Colombia’s national sport, with a bang"}, description:{es:"Lanzas un disco de metal, le pegas a la mecha y todo el lugar celebra el totazo.",en:"Throw a metal disc, hit the fuse and the whole place celebrates the bang."}, level:"start", kind:"social", duration:{es:"Consultar en recepción.",en:"Ask reception."}, image:"/images/activities/rafting-fonce.jpg", booking:true }
];

const destinations = [
  {id:"barichara",name:{es:"Barichara y el Camino Real a Guane",en:"Barichara and the Camino Real to Guane"},tag:{es:"Pueblo patrimonio + camino de piedra",en:"Heritage town + stone path"},desc:{es:"Paredes blancas, tejas de barro y luego 5,5 km de camino empedrado hasta Guane.",en:"Whitewashed walls, clay roof tiles and a 5.5 km cobbled trail to Guane."},image:"https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=85"},
  {id:"gallineral",name:{es:"Parque Natural El Gallineral",en:"El Gallineral Natural Park"},tag:{es:"Naturaleza a seis cuadras de SamS",en:"Nature six blocks from SamS"},desc:{es:"Árboles con barbas de viejo, caminos de piedra y el Fonce sonando al lado.",en:"Trees draped in Spanish moss, stone paths and the sound of the Fonce nearby."},image:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85"},
  {id:"panachi",name:{es:"Parque Nacional del Chicamocha (Panachi)",en:"Chicamocha National Park (Panachi)"},tag:{es:"Miradores y teleférico de 6,3 km",en:"Viewpoints and a 6.3 km cable car"},desc:{es:"Cruza el Cañón del Chicamocha en teleférico: 6,3 km de aire bajo tus pies.",en:"Cross Chicamocha Canyon by cable car, with 6.3 km of open air beneath you."},image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"},
  {id:"pozos",name:{es:"Pozos naturales: Pozo Azul y Pescaderito",en:"Natural pools: Pozo Azul and Pescaderito"},tag:{es:"Agua fría, piedras calientes",en:"Cool water, warm rocks"},desc:{es:"Un día tranquilo de pozos naturales, sol en las piedras y cero afán.",en:"A relaxed day of natural pools, sunshine on the rocks and no rush."},image:"https://images.unsplash.com/photo-1439405326854-014607f694d7?auto=format&fit=crop&w=1000&q=85"}
];

const words = {
 es:{eyebrow:"",title:"Rema. Vuela. Salta. Gatea.",intro:"12 formas de pasar el día en San Gil: experiencias que puedes consultar con recepción y lugares para explorar por tu cuenta. Compara con honestidad el tipo de aventura, el nivel y el tiempo estimado.",explore:"Encuentra tu aventura",reserve:"Consultar disponibilidad",bookTitle:"Resérvalas con SamS",bookIntro:"Las actividades las operan empresas locales. Recepción consulta fechas, grupo, precio vigente y qué incluye. La confirmación se realiza directamente con el operador.",level:"Nivel",type:"Tipo",duration:"Duración estimada",action:"Reserva",ask:"Pregunta en recepción",start:"Para empezar",more:"Con más ganas",deep:"A fondo",water:"Agua",air:"Aire",underground:"Bajo tierra",social:"Social",filters:["Todas","Pura adrenalina","Agua y aventura","Paisajes y naturaleza","Algo social","Algo tranquilo"],compare:"Compara de un vistazo",compareIntro:"Tiempos y condiciones según la información de los operadores; confírmalos siempre para tu fecha.",selfTitle:"Explora por tu cuenta",selfIntro:"Días más tranquilos, buses locales y zapatos para caminar. Pregunta en recepción por horarios y cómo llegar.",self:"Explóralo por tu cuenta",stepsTitle:"Cómo se reserva una aventura",steps:[["Cuéntanos qué quieres","Elige actividades, fecha y tamaño del grupo. La consulta llega a recepción en un solo mensaje."],["Recepción consulta al operador","Te confirmamos qué opera ese día, el precio actual, la recogida y qué llevar."],["Tú confirmas — o no","Esta web no confirma reservas. El nivel del río y el viento pueden cambiar los planes."]],formTitle:"Consulta tus aventuras",formIntro:"Los precios dependen del operador, la fecha y el grupo. Elige una o varias experiencias y te confirmaremos las condiciones actuales.",activities:"Aventuras con SamS",independent:"Para explorar por tu cuenta",date:"Fecha preferida",flexible:"Déjala vacía si tienes flexibilidad",people:"Personas",name:"Tu nombre (opcional)",stay:"También quiero cama o habitación en SamS",questions:"Preguntas para recepción (opcional)",message:"Tu mensaje",choose:"Elige al menos una aventura y verás aquí el mensaje.",send:"Enviar por WhatsApp",email:"Prefiero enviarlo por correo",disclaimer:"Al enviar se abrirá WhatsApp con el mensaje listo. Nada queda reservado hasta que recepción responda y confirme.",difficulty:"Nivel",category:"Categoría",all:"Todas",copy:"Copiar mensaje",copied:"Mensaje copiado",footer:"Vive la aventura allá afuera. Vuelve a casa aquí arriba."},
 en:{eyebrow:"ADVENTURES · FROM RECEPTION",title:"Paddle. Fly. Jump. Crawl.",intro:"12 ways to spend the day in San Gil: experiences to enquire about at reception and places to explore on your own. Compare the adventure type, level and estimated time.",explore:"Find your adventure",reserve:"Check availability",bookTitle:"Book with SamS",bookIntro:"Activities are operated by local companies. Reception checks dates, group size, current price and inclusions. Confirmation is made directly with the operator.",level:"Level",type:"Type",duration:"Estimated duration",action:"Booking",ask:"Ask at reception",start:"Getting started",more:"Up for more",deep:"Full-on",water:"Water",air:"Air",underground:"Underground",social:"Social",filters:["All","Pure adrenaline","Water & adventure","Scenery & nature","Something social","Something relaxed"],compare:"Compare at a glance",compareIntro:"Times and conditions are based on operator information; always confirm for your date.",selfTitle:"Explore on your own",selfIntro:"Slower days, local buses and walking shoes. Ask reception for schedules and directions.",self:"Explore independently",stepsTitle:"How to book an adventure",steps:[["Tell us what you want","Choose activities, date and group size. Your enquiry reaches reception in one message."],["Reception checks with the operator","We confirm what runs that day, current price, pickup and what to bring."],["You decide whether to confirm","This website does not confirm bookings. River levels and wind can change plans."]],formTitle:"Ask about your adventures",formIntro:"Prices depend on the operator, date and group. Choose one or more experiences and we will confirm current conditions.",activities:"Adventures with SamS",independent:"Explore independently",date:"Preferred date",flexible:"Leave blank if you are flexible",people:"People",name:"Your name (optional)",stay:"I am also interested in a bed or room at SamS",questions:"Questions for reception (optional)",message:"Your message",choose:"Choose at least one adventure to preview your message.",send:"Send by WhatsApp",email:"I prefer to email",disclaimer:"WhatsApp opens with your message ready. Nothing is booked until reception replies and confirms.",difficulty:"Level",category:"Category",all:"All",copy:"Copy message",copied:"Message copied",footer:"Adventure out there. Come home up here."}
};

export default function AdventureSection({language="es"}) {
 const [filter,setFilter]=useState("all");
 const [selected,setSelected]=useState([]);
 const [date,setDate]=useState("");
 const [people,setPeople]=useState("2");
 const [guest,setGuest]=useState("");
 const [stay,setStay]=useState(false);
 const [notes,setNotes]=useState("");
 const [copied,setCopied]=useState(false);
 const t=words[language] || words.es;
 const text=(v)=>v[language] || v.es;
 const labels={start:t.start,more:t.more,deep:t.deep,water:t.water,air:t.air,underground:t.underground,social:t.social};
 const visible=useMemo(()=>adventures.filter(a=>filter==="all" || (filter==="adrenaline" && ["deep","more"].includes(a.level)) || (filter==="water" && a.kind==="water") || (filter==="social" && a.kind==="social") || (filter==="nature" && ["underground","water"].includes(a.kind)) || (filter==="relaxed" && a.level==="start")),[filter]);
 const chosen=[...adventures.filter(a=>selected.includes(a.id)),...destinations.filter(d=>selected.includes(d.id))];
 const message=useMemo(()=>{
  if(!chosen.length) return "";
  const lines=[language==="es"?"Hola, Sam's VIP Hostel. Quisiera consultar estas experiencias:":"Hello, Sam's VIP Hostel. I would like to enquire about these experiences:",...chosen.map(x=>`• ${text(x.name)}`),`${t.date}: ${date || (language==="es"?"Tengo flexibilidad":"I am flexible")}`,`${t.people}: ${people || "2"}`,guest?`${t.name}: ${guest}`:null,stay?(language==="es"?"También me interesa alojamiento en SamS.":"I am also interested in accommodation at SamS."):null,notes?`${t.questions}: ${notes}`:null,language==="es"?"Por favor confirmen disponibilidad, precio vigente, horarios y qué incluye. Entiendo que esto es una consulta, no una reserva confirmada.":"Please confirm availability, current price, schedule and inclusions. I understand this is an enquiry, not a confirmed booking."].filter(Boolean);
  return lines.join("\n");
 },[chosen,date,people,guest,stay,notes,language]);
 const whatsapp=`https://wa.me/573102497400?text=${encodeURIComponent(message)}`;
 const toggle=(id)=>setSelected(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
 const filters=[["all",t.filters[0]],["adrenaline",t.filters[1]],["water",t.filters[2]],["nature",t.filters[3]],["social",t.filters[4]],["relaxed",t.filters[5]]];
 const levelLabel=(a)=>labels[a.level];
 const difficultyCount=(a)=>a.level==="start"?1:a.level==="more"?2:3;
 return <section className="adventure-page" id="aventuras" style={{ scrollMarginTop: "100px" }}>
  <div className="adventure-hero">
   <div className="adventure-hero-copy">
    <span>{t.eyebrow}</span>
    <h1 aria-label={t.title}>
     <span className="hero-word hero-word-cream">{language === "es" ? "REMA." : "PADDLE."}</span>
     <span className="hero-word hero-word-outline">{language === "es" ? "VUELA." : "FLY."}</span>
     <span className="hero-word hero-word-yellow">{language === "es" ? "SALTA." : "JUMP."}</span>
     <span className="hero-word hero-word-orange">{language === "es" ? "GATEA." : "CRAWL."}</span>
    </h1>
    <p>{t.intro}</p>
    <div className="adventure-hero-actions"><a href="#encuentra-aventura">{t.explore} ↓</a><a className="outline" href="#consulta-aventuras">{t.reserve} ↗</a></div>
    <small>6°33′N 73°08′W · San Gil, Santander</small>
   </div>
   <div className="adventure-hero-art" aria-label="Aventuras al aire libre en San Gil">
    <div className="hero-main-photo"><img src="/images/activities/rafting-suarez-1280.avif" alt="Rafting en el río Suárez"/></div>
    <div className="hero-small-photo hero-photo-one"><img src="/images/activities/paragliding-776.avif" alt="Parapente en el Cañón del Chicamocha"/></div>
    <div className="hero-small-photo hero-photo-two"><img src="/images/activities/c-juan-curi-640.avif" alt="Paisaje natural de Santander"/></div>
    <div className="hero-small-photo hero-photo-three"><img src="/images/activities/tejo-night-640.avif" alt="Tejo en San Gil"/></div>
    
<div className="adventure-hero-stamp">
  <svg className="stamp-circle-text" viewBox="0 0 200 200">
    <defs>
      <path
        id="stamp-text-path"
        d="M 100,100 m -76,0 a 76,76 0 1,1 152,0 a 76,76 0 1,1 -152,0"
      />
    </defs>
    <text>
      <textPath
  href="#stamp-text-path"
  startOffset="0%"
  textLength="470"
  lengthAdjust="spacing"
>
  RÍO SUÁREZ · RÍO FONCE · CHICAMOCHA · JUAN CURÍ ·
</textPath>
    </text>
  </svg>
  <b>✥</b>
</div>

   </div>
  </div>
  <div className="adventure-section-inner">
   <div className="adventure-heading adventure-booking-heading">
     <span>01 / {t.eyebrow}</span>
     <h2 className="booking-display-title">
      {language === "es" ? (
       <><span>RESÉRVALAS</span><span>CON SAM'S</span></>
      ) : (
       <><span>BOOK WITH</span><span>SAM'S</span></>
      )}
     </h2>
     <p>{t.bookIntro}</p>
    </div>
   <div className="adventure-feature-grid">
    {adventures.map((a,i)=><article className="adventure-feature" key={a.id}>
     <div className="adventure-feature-photo"><img src={a.image} alt={text(a.name)} loading="lazy" onError={e=>{e.currentTarget.style.display="none";}}/><span>{String(i+1).padStart(2,"0")}</span></div>
     <div className="adventure-feature-body">
      <small>{text(a.intro)}</small>
      <h3>{text(a.name)}</h3>
      <p>{text(a.description)}</p>
      <div className="adventure-card-meta">
       <span className="difficulty-pill">
        <span className="difficulty-label">{t.level}</span>
        <span className="difficulty-dots" role="img" aria-label={`${difficultyCount(a)} ${language==="es"?"de 3 niveles":"of 3 levels"}`}>
         {[1,2,3].map(dot=><i key={dot} className={dot<=difficultyCount(a)?"active":""}/>)}
        </span>
        <span className="difficulty-text">{levelLabel(a)}</span>
       </span>
       <span className="activity-type">{labels[a.kind]}</span>
      </div>
      <button onClick={()=>{toggle(a.id);document.getElementById("consulta-aventuras")?.scrollIntoView({behavior:"smooth"});}}>{selected.includes(a.id)?(language==="es"?"✓ Añadida":"✓ Added"):(a.booking?t.reserve:t.ask)} ↗</button>
     </div>
    </article>)}
   </div>
   <div className="adventure-filter-block" id="encuentra-aventura">
    <div className="adventure-filter-title">
     <h2 aria-label={t.explore}>
      {language === "es" ? <><span className="filter-title-solid">ENCUENTRA</span><span className="filter-title-outline">TU</span><span className="filter-title-outline">AVENTURA</span></> : <><span className="filter-title-solid">FIND</span><span className="filter-title-outline">YOUR</span><span className="filter-title-outline">ADVENTURE</span></>}
     </h2>
    </div>
    <div className="adventure-filters">{filters.map(([id,label])=><button key={id} className={filter===id?"active":""} onClick={()=>setFilter(id)}>{label} <span aria-hidden="true">→</span></button>)}</div>
   </div>
   <section className="adventure-compare-section" aria-labelledby="compara-vistazo">
    <div className="adventure-compare-content">
     <div className="adventure-compare-heading" id="compara-vistazo" style={{ scrollMarginTop: "110px" }}>
      <span className="compare-number">02 / {t.compare}</span>
      <h2>{t.compare}</h2>
      <p>{t.compareIntro}</p>
     </div>
     <div className="adventure-table-wrap">
      <table className="adventure-table">
       <thead><tr><th>{t.activities}</th><th>{t.level}</th><th>{t.type}</th><th>{t.duration}</th><th>{t.action}</th></tr></thead>
       <tbody>{visible.map(a=><tr key={a.id}>
        <td><strong>{text(a.name)}</strong><small>{text(a.intro)}</small></td>
        <td><span className="compare-level-dots" role="img" aria-label={`${difficultyCount(a)} ${language==="es"?"de 3 niveles":"of 3 levels"}`}>{[1,2,3].map(dot=><i key={dot} className={dot<=difficultyCount(a)?"active":""}/>)}</span><span className="compare-level-label">{levelLabel(a)}</span></td>
        <td>{labels[a.kind]}</td>
        <td>{text(a.duration)}</td>
        <td><button type="button" className="compare-reserve-link" onClick={()=>toggle(a.id)}>{selected.includes(a.id)?"✓":(language==="es"?"Elegir":"Select")}</button></td>
       </tr>)}</tbody>
      </table>
     </div>
    </div>
   </section>
   <div className="adventure-heading self-heading" id="explora-cuenta" style={{ scrollMarginTop: "110px" }}><span>04 / {t.selfTitle}</span><h2>{t.selfTitle}</h2><p>{t.selfIntro}</p></div>
   <div className="destination-grid">{destinations.map((d,i)=><article className="destination-card" key={d.id}><img src={d.image} alt={text(d.name)} loading="lazy"/><div><small>{text(d.tag)}</small><h3>{text(d.name)}</h3><p>{text(d.desc)}</p><button onClick={()=>toggle(d.id)}>{selected.includes(d.id)?"✓": "+"} {t.self}</button></div></article>)}</div>
   <div className="adventure-steps" id="como-reservar" style={{ scrollMarginTop: "110px" }}><div className="adventure-heading"><span>05 / {t.stepsTitle}</span><h2>{t.stepsTitle}</h2></div><div className="steps-grid">{t.steps.map((s,i)=><article key={s[0]}><b>0{i+1}</b><h3>{s[0]}</h3><p>{s[1]}</p></article>)}</div></div>
   <div className="adventure-booking" id="consulta-aventuras"><div className="booking-intro"><span>06 / SAM'S VIP HOSTEL</span><h2>{t.formTitle}</h2><p>{t.formIntro}</p><div className="booking-note">ⓘ {t.disclaimer}</div></div>
    <form className="adventure-form" onSubmit={e=>{e.preventDefault();if(message)window.open(whatsapp,"_blank","noopener,noreferrer");}}>
     <fieldset><legend>{t.activities}</legend><div className="booking-check-grid">{adventures.map(a=><label key={a.id}><input type="checkbox" checked={selected.includes(a.id)} onChange={()=>toggle(a.id)}/><span>{text(a.name)}</span></label>)}</div></fieldset>
     <fieldset><legend>{t.independent}</legend><div className="booking-check-grid">{destinations.map(d=><label key={d.id}><input type="checkbox" checked={selected.includes(d.id)} onChange={()=>toggle(d.id)}/><span>{text(d.name)}</span></label>)}</div></fieldset>
     <div className="booking-input-grid"><label>{t.date}<input type="date" min={new Date().toLocaleDateString("en-CA")} value={date} onChange={e=>setDate(e.target.value)}/><small>{t.flexible}</small></label><label>{t.people}<input type="number" min="1" max="99" value={people} onChange={e=>setPeople(e.target.value)}/></label><label>{t.name}<input value={guest} onChange={e=>setGuest(e.target.value)} placeholder={language==="es"?"Nombre":"Name"}/></label></div>
     <label className="stay-check"><input type="checkbox" checked={stay} onChange={e=>setStay(e.target.checked)}/>{t.stay}</label>
     <label className="notes-label">{t.questions}<textarea rows="3" value={notes} onChange={e=>setNotes(e.target.value)} placeholder={language==="es"?"Cuéntanos qué necesitas saber...":"Tell us what you would like to know..."}/></label>
     <div className="message-preview"><strong>{t.message}</strong><pre>{message || t.choose}</pre></div>
     <div className="booking-actions"><button type="submit" disabled={!selected.length}>{t.send} ↗</button><a href="mailto:samshostel@gmail.com?subject=Consulta%20de%20aventuras">{t.email}</a><button type="button" className="copy-message" disabled={!message} onClick={()=>{navigator.clipboard?.writeText(message);setCopied(true);}}>{copied?t.copied:t.copy}</button></div>
     <small className="booking-disclaimer">{t.disclaimer}</small>
    </form>
   </div>
  </div>
 </section>;
}
