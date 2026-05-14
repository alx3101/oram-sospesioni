import { useState, useEffect, useRef, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Gauge, Mountain, Bike, Wrench, X } from 'lucide-react'
import Img from '../components/Img'

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } },
      { threshold: 0.06 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return ref
}

/* ── Category definitions ────────────────────────── */
const categories = [
  { id: 'auto',      label: 'Auto',           icon: Gauge,    code: 'SYS.01', accent: 'var(--oram-red)'    },
  { id: '4x4',       label: '4×4 / Off-Road', icon: Mountain, code: 'SYS.02', accent: 'var(--oram-red)'    },
  { id: 'moto',      label: 'Moto',           icon: Bike,     code: 'SYS.03', accent: 'var(--oram-green)'  },
  { id: 'revisione', label: 'Revisione',      icon: Wrench,   code: 'SYS.04', accent: 'var(--oram-silver)' },
]

/* ── Product data ────────────────────────────────── */
const products = {
  auto: [
    {
      code: 'REF: AMM-RALLY-GRP-N',
      name: 'Rally / Gruppo N',
      sub: 'Competizione — Stradali Omologati',
      tags: ['Competizione', 'Rally'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_f3b01d8d81da4e759bbbc641469b3ece.jpg',
      imgLabel: 'Ammortizzatore rally ORAM monotubo gas — lavorazione officina',
      specs: [
        ['Tipo',          'Monotubo pressurizzato a gas'],
        ['Regolazione',   'Compressione + estensione esterna'],
        ['Corpo',         'Ricavato dal pieno CNC — acciaio / ergal'],
        ['Test',          'Banco prova dinamico su ogni unità'],
        ['Omologazione',  'FIA Gruppo N compatibile'],
      ],
      applications: ['Rally nazionali e internazionali', 'Velocità in salita', 'Gruppo N', 'Turismo veloce'],
      desc: 'Ammortizzatori regolabili a gas per il rally e la velocità in salita. Geometria ottimizzata CAD, corsa e taratura su misura per il setup del pilota. Usati da Christian Merli (Campione Europeo Velocità in Salita 2025) e da numerosi piloti del campionato italiano.',
    },
    {
      code: 'REF: AMM-SALITA-R2',
      name: 'Velocità in Salita',
      sub: 'Hillclimb — Asfalto — Formula e GT',
      tags: ['Competizione', 'Salita'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_80974a72512c4c5886956d697a22f00e~mv2.jpg',
      imgLabel: 'Ammortizzatore velocità in salita — corpo ergal CNC anodizzato',
      specs: [
        ['Tipo',          'Monotubo pressurizzato, corpo alluminio'],
        ['Corpo',         'Ergal CNC, anodizzato duro'],
        ['Regolazione',   'Doppia esterna C + E + precarico molla'],
        ['Corsa',         'Su misura per ogni vettura'],
        ['Omologazione',  'FIA / CNHI Hillclimb'],
      ],
      applications: ['Velocità in salita nazionale ed europea', 'Formula racing', 'GT asfalto', 'Slalom'],
      desc: 'Sviluppato con Christian Merli per il campionato europeo. Massima rigidità strutturale con peso minimo. Setup specifico per asfalto: curva di smorzamento ottimizzata per le velocità di percorrenza tipiche delle salite. Corpo in ergal anodizzato duro per resistenza agli urti.',
    },
    {
      code: 'REF: AMM-TURISMO-V',
      name: 'Turismo Veloce',
      sub: 'Competizione — Campionati Turismo e Monomarca',
      tags: ['Competizione', 'Turismo'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_900d5b21f1cb42b4b657aa3c620bda86~mv2.jpeg',
      imgLabel: 'Ammortizzatori turismo veloce — monotubo gas compressione esterna',
      specs: [
        ['Tipo',          'Monotubo pressurizzato a gas'],
        ['Regolazione',   'Compressione esterna'],
        ['Omologazione',  'Compatibile regolamenti turismo nazionali'],
        ['Corpo',         'Acciaio / ergal CNC'],
        ['Test',          'Banco dinamico certificato'],
      ],
      applications: ['Campionati turismo', 'Serie monomarca', 'Superstar Series', 'Turismo Endurance'],
      desc: 'Per campionati turismo e serie monomarca. Utilizzati in Superstar Series da Liuzzi, Ferrara, Pigoli. Soluzioni robuste per competizioni con calendario intenso, revisione rapida inter-gara disponibile.',
    },
    {
      code: 'REF: AMM-GT-STRADA',
      name: 'Stradali Sport / Gran Turismo',
      sub: 'Upgrade Sospensioni — Uso Stradale',
      tags: ['Stradale', 'GT'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_c861106c894c4630bc53b05f21ab1a4a~mv2.jpg',
      imgLabel: 'Ammortizzatori stradali sport — coppia su auto GT',
      specs: [
        ['Tipo',          'Monotubo o bitubbo, gas o olio'],
        ['Regolazione',   'Singola o doppia regolazione esterna'],
        ['Interasse',     'Su misura per ogni modello vettura'],
        ['Finitura',      'Verniciatura anti-corrosione'],
        ['Taratura',      'Personalizzata su richiesta'],
      ],
      applications: ['GT e turismo sportivo', 'Uso misto pista/strada', 'Elaborazioni estreme', 'Track day'],
      desc: 'Upgrade per uso stradale sportivo. Risposta dinamica migliorata senza compromettere il comfort quotidiano. Ogni unità tarata sul peso e sullo stile di guida del cliente.',
    },
    {
      code: 'REF: AMM-COIL-R',
      name: 'Kit Coilover Regolabile',
      sub: 'Stradale — Altezza + Durezza Regolabile',
      tags: ['Stradale', 'Regolabile'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_40c60051c30e4c2295e59329f2f2a383~mv2.jpg',
      imgLabel: 'Kit coilover ORAM — filetto alluminio, molla progressiva',
      specs: [
        ['Tipo',              'Coilover monotubo, molla integrata'],
        ['Regolazione altezza','Filetto in alluminio anodizzato'],
        ['Regolazione durezza','16 click compressione esterna'],
        ['Molla',             'Progressiva o lineare su richiesta'],
        ['Garanzia',          '2 anni'],
      ],
      applications: ['Elaborazioni stradali', 'Assetto personalizzato', 'Track day occasionale', 'Show car e uso quotidiano'],
      desc: 'Kit coilover per elaborazioni stradali. Regolazione altezza indipendente dalla molla — mantiene la corsa utile a qualsiasi altezza. 16 posizioni di regolazione della durezza accessibili senza smontaggio.',
    },
    {
      code: 'REF: REVISIONE-AUTO',
      name: 'Revisione Ammortizzatori Auto',
      sub: 'Service — Restauro — Ricondizionamento',
      tags: ['Revisione'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_dbe8ff5d36c14fefa6ca65bbda4d8127~mv2.jpg',
      imgLabel: 'Banco prova dinamica — revisione ammortizzatori ORAM',
      specs: [
        ['Servizio',    'Smontaggio, pulizia, valutazione'],
        ['Intervento',  'Sostituzione guarnizioni e valvole'],
        ['Test',        'Banco prova prima e dopo la revisione'],
        ['Taratura',    'Originale o modificata su richiesta'],
        ['Tempi',       'Da concordare in base al carico'],
      ],
      applications: ['Ammortizzatori originali usurati', 'Ammortizzatori racing da ripristinare', 'Messa a punto setup'],
      desc: 'Revisione completa di ammortizzatori auto. Compatibilità con la maggior parte dei sistemi aftermarket e OEM. Include test dinamico pre e post intervento su banco certificato.',
    },
  ],

  '4x4': [
    {
      code: 'REF: 4WD-MECH',
      name: '4×4 Meccanico Standard',
      sub: 'Monotubo — Fuoristrada Leggero/Medio',
      tags: ['Standard', 'Meccanico'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_4e937568f88547708ae9416c22263551~mv2.jpg',
      imgLabel: 'Ammortizzatore 4×4 monotubo — fuoristrada in azione',
      specs: [
        ['Tipo',         'Monotubo pressurizzato a gas'],
        ['Corsa',        'Standard o allungata su richiesta'],
        ['Corpo',        'Acciaio CNC'],
        ['Regolazione',  'Precarico molla esterno'],
        ['Applicazioni', 'Fuoristrada leggero–medio'],
      ],
      applications: ['Fuoristrada standard', 'Escursionismo 4×4', 'Uso misto stradale/off-road'],
      desc: 'Ammortizzatore monotubo pressurizzato. Miglioramento della tenuta rispetto all\'originale, compatibilità di installazione mantenuta. Soluzione base per chi cerca un upgrade funzionale senza modifiche strutturali.',
    },
    {
      code: 'REF: 4WD-LIFT',
      name: 'Lift Kit +40 mm',
      sub: 'Rialzo Assetto — Trail e Allestimenti Avventura',
      tags: ['Standard', 'Rialzo'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_a330341c1941406cb2361e1ffab8146b~mv2.jpg',
      imgLabel: 'Kit rialzo 4×4 — ammortizzatori allungati con adattamenti geometria',
      specs: [
        ['Tipo',          'Monotubo pressurizzato a gas'],
        ['Rialzo',        '+40 mm rispetto all\'originale'],
        ['Corsa',         'Allungata in proporzione al rialzo'],
        ['Corpo',         'Acciaio, verniciatura nera'],
        ['Compatibilità', 'Adattamento su misura per ogni modello'],
      ],
      applications: ['Fuoristrada con pneumatici sovradimensionati', 'Trail e avventura', 'Allestimenti overland'],
      desc: 'Rialzo per uso con pneumatici di maggiore dimensione. Geometrie corrette e angoli di sterzo mantenuti entro i limiti di progetto. Adatto per uso misto trail/strada con allestimento avventura o overland.',
    },
    {
      code: 'REF: 4WD-EL-STEP',
      name: '4×4 Elettrico Step 3/4/5',
      sub: 'Regolazione in Abitacolo — Derivazione Militare',
      tags: ['Elettrico', 'Raid'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_4e937568f88547708ae9416c22263551~mv2.jpg',
      imgLabel: 'Kit Step 4 — serbatoio separato, componenti ergal CNC',
      specs: [
        ['Tipo',          'Monotubo pressurizzato con serbatoio separato'],
        ['Regolazione',   'Step 3/4/5 con interruttore in abitacolo'],
        ['Costruzione',   'Acciaio e ergal, ricavati dal pieno CNC'],
        ['Serbatoio',     'Separato (floating piston)'],
        ['Origine',       'Derivazione specifiche militari'],
      ],
      applications: ['Raid e competizione off-road', 'Uso intensivo fuoristrada', 'Regolazione rapida del setup'],
      desc: 'Derivazione da specifiche militari. Serbatoio separato elimina la schiuma nelle condizioni più estreme. La regolazione Step in abitacolo adatta la risposta al tipo di terreno senza scendere dal veicolo.',
    },
    {
      code: 'REF: 4WD-RAID-LT',
      name: 'Kit Raid Long Travel',
      sub: 'Competizione Off-road — Corsa Allungata',
      tags: ['Raid', 'Competizione'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_a330341c1941406cb2361e1ffab8146b~mv2.jpg',
      imgLabel: 'Kit Raid Long Travel — monotubo bypass con serbatoio 1.5L',
      specs: [
        ['Tipo',         'Monotubo bypass pressurizzato'],
        ['Serbatoio',    'Separato da 1.5 L'],
        ['Corsa',        '+60–100 mm rispetto all\'originale'],
        ['Corpo',        'Ergal CNC, Ø 46 mm'],
        ['Regolazione',  'Estensione + LSC esterna'],
      ],
      applications: ['Raid e gare off-road di lunga percorrenza', 'Baja e maratone fuoristrada', 'Veicoli preparati per competizioni'],
      desc: 'Per raid e competizioni off-road di lunga percorrenza. Corsa aumentata per assorbire ostacoli a velocità sostenuta. Serbatoio da 1.5 L garantisce prestazioni costanti dopo ore di guida continua su sterrato.',
    },
    {
      code: 'REF: 4WD-CAMPER',
      name: 'Camper / Veicoli Speciali',
      sub: 'Carichi Elevati — Geometrie Personalizzate',
      tags: ['Camper'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_25e243c0f2e3451aab04cf11f52604e5.jpg',
      imgLabel: 'Ammortizzatori carichi elevati — camper e veicoli speciali',
      specs: [
        ['Tipo',       'Monotubo o bitubbo, gas'],
        ['Carico',     'Taratura per carichi superiori allo standard'],
        ['Corsa',      'Su misura per il veicolo'],
        ['Test',       'Banco prova a carico reale'],
        ['Consegna',   'Unità verificate e certificate'],
      ],
      applications: ['Camper e motorhome', 'Ambulanze e veicoli speciali', 'Van fuoristrada allestiti'],
      desc: 'Sospensioni per veicoli con carichi superiori alla media. Taratura specifica per il peso reale del mezzo allestito. Geometria su misura se le dimensioni differiscono dallo standard OEM.',
    },
  ],

  moto: [
    {
      code: 'REF: MOTO-TWIN',
      name: 'Ammortizzatori Twin',
      sub: 'Posteriore — Vintage & Classiche',
      tags: ['Posteriore', 'Vintage'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_ae1a2d4d1ab746ca877e252f0b00a60f~mv2.jpeg',
      imgLabel: 'Coppia ammortizzatori twin moto d\'epoca — ORAM',
      specs: [
        ['Tipo',        'Bitubbo a gas, corpo in alluminio'],
        ['Regolazione', 'Precarico molla + estensione'],
        ['Molle',       'Disponibili in varie gradazioni'],
        ['Finitura',    'Anodizzato / verniciato su richiesta'],
        ['Taratura',    'Su peso e stile di guida'],
      ],
      applications: ['Regolarità d\'epoca', 'Classiche da competizione', 'Moto stradali vintage', 'Enduro vintage'],
      desc: 'Perfetta tenuta su strada sconnessa, contatto costante ruota-superficie. Per moto d\'epoca competitive e per chi cerca risposta affidabile e tarabile. Referenza consolidata nel mondo enduro e regolarità vintage.',
    },
    {
      code: 'REF: MOTO-TWIN-R',
      name: 'Twin Racing',
      sub: 'Posteriore — Competizione Motocross & Enduro',
      tags: ['Posteriore', 'Competizione'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_88e67052b6f34ef7954e362886f6b9b4~mv2.jpg',
      imgLabel: 'Twin Racing ORAM — doppia regolazione HSC/LSC alluminio CNC',
      specs: [
        ['Tipo',        'Bitubbo pressurizzato a gas'],
        ['Regolazione', 'Compressione HSC+LSC + estensione + precarico'],
        ['Corpo',       'Alluminio aeronautico CNC'],
        ['Corsa',       'Su misura per la moto'],
        ['Test',        'Banco dinamico, curva smorzamento certificata'],
      ],
      applications: ['Motocross competizione', 'Enduro agonistico', 'Cross country racing', 'Hard enduro'],
      desc: 'Versione racing degli ammortizzatori twin. Doppia regolazione idraulica separata — alta e bassa velocità in compressione. Taratura personalizzata per peso pilota e tipo di terreno. Disponibile con molla titaniomn su richiesta.',
    },
    {
      code: 'REF: MOTO-MONO',
      name: 'Ammortizzatore Mono',
      sub: 'Posteriore — Racing Moderno',
      tags: ['Posteriore', 'Competizione'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_6bcb71405e7f4fc2a12883d1327ca545.png',
      imgLabel: 'Monoammortizzatore moto racing — corpo alluminio CNC',
      specs: [
        ['Tipo',        'Monotubo pressurizzato a gas'],
        ['Serbatoio',   'Integrato o separato su richiesta'],
        ['Regolazione', 'Compressione + estensione + precarico molla'],
        ['Corpo',       'Alluminio aeronautico CNC'],
        ['Test',        'Banco dinamico su ogni unità'],
      ],
      applications: ['Moto da enduro', 'Supermotard', 'Cross', 'Racing moderno'],
      desc: 'Concentrato di tecnologia e idraulica, migliorato anno dopo anno. Geometria interna ottimizzata per massimizzare l\'efficienza dello smorzamento anche nelle condizioni termiche più critiche.',
    },
    {
      code: 'REF: MOTO-MONO-E',
      name: 'Mono Enduro / Cross Country',
      sub: 'Posteriore — Serbatoio Remoto',
      tags: ['Posteriore', 'Enduro'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_374a5cd0dfed475f8a82f4a752d11af2~mv2.jpeg',
      imgLabel: 'Mono enduro ORAM — serbatoio remoto, tubo flessibile',
      specs: [
        ['Tipo',          'Monotubo a gas con serbatoio separato'],
        ['Serbatoio',     'Remoto con tubo flessibile'],
        ['Regolazione',   'Estensione + precarico molla'],
        ['Corpo',         'Alluminio, Ø 40 mm'],
        ['Compatibilità', 'Interasse su misura per ogni moto'],
      ],
      applications: ['Enduro cross country', 'Maratona enduro', 'Hard enduro', 'ISDE e competizioni FIM'],
      desc: 'Serbatoio remoto per dissipare meglio il calore durante gare di lunga durata. Evita la cavitazione nelle fasi più intense. Taratura specifica per enduro cross country e maratona — risposta lineare dopo ore di guida.',
    },
    {
      code: 'REF: MOTO-FORCELLA',
      name: 'Cartucce Forcella',
      sub: 'Anteriore — Racing Stradale e Pista',
      tags: ['Anteriore', 'Competizione'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_e28dd60bc3804e5792ca4991b6185b87~mv2.jpg',
      imgLabel: 'Cartucce forcella pressurizzate — dettaglio stelo e pistone',
      specs: [
        ['Stelo',           '12 mm'],
        ['Pistone',         '25 mm'],
        ['Regolazione',     'Compressione + estensione + precarico molla'],
        ['Compatibilità',   'Showa / Kayaba / WP / Sachs / Marzocchi'],
        ['Taratura',        'Personalizzata su peso e stile'],
      ],
      applications: ['Moto da competizione pista', 'Superbike', 'Trail sportivo', 'Supermotard'],
      desc: 'Stelo 12 mm, pistone 25 mm. Tutta la regolazione è accessibile dall\'esterno. Compatibili con le principali marche di forcelle. Taratura personalizzata inclusa su misura del pilota.',
    },
    {
      code: 'REF: MOTO-FORC-E',
      name: 'Cartucce Forcella Enduro',
      sub: 'Anteriore — Kit Specifico Off-road',
      tags: ['Anteriore', 'Enduro'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_ae1a2d4d1ab746ca877e252f0b00a60f~mv2.jpeg',
      imgLabel: 'Cartucce forcella enduro — olio bassa viscosità, click 12 posizioni',
      specs: [
        ['Stelo',         '12 mm'],
        ['Pistone',       '25 mm'],
        ['Olio',          'Bassa viscosità (stabile in freddo)'],
        ['Regolazione',   'Compressione esterna 12 click'],
        ['Compatibilità', 'Showa / Kayaba (verifica su richiesta)'],
      ],
      applications: ['Enduro agonistico', 'Hard enduro', 'Cross country', 'Fuoristrada misto'],
      desc: 'Versione enduro delle cartucce pressurizzate. Olio a bassa viscosità per comportamento costante a basse temperature. Taratura più permissiva per fondo irregolare, regolazione rapida dall\'esterno in gara.',
    },
    {
      code: 'REF: MOTO-ACC',
      name: 'Accessori Forcella',
      sub: 'Tappi Regolabili — Kit Molla Esterna',
      tags: ['Accessori'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_205e6955e48c4c40827c9563a78a3414~mv2.png',
      imgLabel: 'Tappi forcella regolabili ergal anodizzato — ORAM',
      specs: [
        ['Prodotto',      'Tappi forcella regolabili in compressione'],
        ['Materiale',     'Ergal anodizzato'],
        ['Molla',         'Kit molla esterna opzionale'],
        ['Regolazione',   'Click esterno (8–12 posizioni)'],
        ['Compatibilità', 'Verifica su richiesta'],
      ],
      applications: ['Upgrade forcelle stradali e enduro', 'Messa a punto senza sostituzione cartucce'],
      desc: 'Trasformano una forcella standard in un sistema mettibile a punto. Intervento economico per miglioramento significativo senza sostituzione completa della cartuccia. Disponibili in diverse misure.',
    },
  ],

  revisione: [
    {
      code: 'REF: REV-STORICO',
      name: 'Restauro Ammortizzatori Storici',
      sub: 'Epoca — Vintage — Regolarità',
      tags: ['Vintage', 'Auto', 'Moto'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_f37eee77e5f046e5a86ee4c3c641b0bc~mv2_d_2592_1728_s_2.jpg',
      imgLabel: 'Restauro ammortizzatori d\'epoca — lavoro su pezzo storico',
      specs: [
        ['Intervento',     'Restauro completo: pulizia, rimozione corrosione'],
        ['Ricambi',        'Guarnizioni, valvole, O-ring ricostruiti su misura'],
        ['Finitura',       'Ripristino verniciatura originale'],
        ['Test',           'Banco prova con taratura originale o modificata'],
        ['Documentazione', 'Report di lavoro incluso'],
      ],
      applications: ['Regolarità d\'epoca', 'Auto storiche da competizione', 'Moto d\'epoca — Corte & Cosso e altri'],
      desc: 'Restauro ammortizzatori storici per moto e auto d\'epoca. Esperienza specifica con pezzi rari e fuori produzione: i ricambi mancanti vengono ricavati dal pieno internamente. Referenza consolidata nel mondo enduro e regolarità vintage.',
    },
    {
      code: 'REF: REV-OEM',
      name: 'Revisione Ammortizzatori OEM',
      sub: 'Originali — Aftermarket — Specialistici',
      tags: ['OEM', 'Auto', 'Moto'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_dbe8ff5d36c14fefa6ca65bbda4d8127~mv2.jpg',
      imgLabel: 'Banco prova — ammortizzatori OEM prima e dopo revisione',
      specs: [
        ['Compatibilità', 'Ammortizzatori originali e aftermarket'],
        ['Esempio',       'Tokico autolivellanti Subaru, Bilstein, Koni'],
        ['Processo',      'Smontaggio → diagnosi → intervento → test'],
        ['Taratura',      'Ripristino originale o modifica su richiesta'],
        ['Garanzia',      'Lavoro garantito con certificato di test'],
      ],
      applications: ['Auto stradali e sportive', 'Vetture da competizione', 'Moto stradali e racing'],
      desc: 'Revisione completa di ammortizzatori originali di fabbrica e aftermarket. Ogni unità testata su banco prima e dopo l\'intervento. Certificato di test incluso.',
    },
    {
      code: 'REF: REV-RACING',
      name: 'Revisione Ammortizzatori Racing',
      sub: 'Service Inter-gara — Competizione',
      tags: ['Racing', 'Competizione'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_d2f3aa3d3ede472d8162b0760fd7cf6d~mv2.jpg',
      imgLabel: 'Revisione racing ORAM — inter-gara, sostituzione guarnizioni racing',
      specs: [
        ['Servizio',   'Smontaggio, valutazione, clean-up completo'],
        ['Componenti', 'Guarnizioni, valvole, O-ring racing'],
        ['Taratura',   'Su dati telemetria o feedback pilota'],
        ['Tempi',      '24–48 h in stagione'],
        ['Garanzia',   'Prestazioni certificate su banco'],
      ],
      applications: ['Ammortizzatori da competizione auto e moto', 'Service inter-gara', 'Revisione fine stagione'],
      desc: 'Service inter-gara per ammortizzatori da competizione. Disassemblaggio completo, sostituzione guarnizioni racing, re-taratura su dati del pilota o telemetria. Tempistiche urgenti disponibili durante la stagione.',
    },
    {
      code: 'REF: REV-FORC',
      name: 'Riqualificazione Forcelle',
      sub: 'Revisione + Upgrade Cartucce',
      tags: ['Moto', 'Forcella'],
      imgSrc: 'https://static.wixstatic.com/media/cad8bc_363b1c80062941c69e193f03bad6a774~mv2.jpg',
      imgLabel: 'Riqualificazione forcella moto — smontaggio e sostituzione steli',
      specs: [
        ['Intervento',  'Disassemblaggio, pulizia, misura steli'],
        ['Upgrade',     'Installazione cartucce ORAM (opzionale)'],
        ['Steli',       'Rettifica o sostituzione se fuori tolleranza'],
        ['Olio',        'Sostituzione completa con olio specifico'],
        ['Test',        'Banco + test su strada'],
      ],
      applications: ['Moto stradali con forcelle usurate', 'Moto da competizione', 'Upgrade da cartucce standard a ORAM'],
      desc: 'Revisione completa forcelle moto: dall\'olio alla rettifica degli steli fuori tolleranza. Possibilità di upgrade con cartucce ORAM pressurizzate per trasformare le prestazioni della forcella originale.',
    },
  ],
}

/* ── Product card ────────────────────────────────── */
function ProductCard({ code, name, sub, tags, specs, applications, desc, imgLabel, imgSrc, accent }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal tech-card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
      {/* Image */}
      <div style={{ flexShrink: 0 }}>
        <Img src={imgSrc} label={imgLabel || name} aspect="16/9" />
      </div>

      <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <span className="tech-code">{code}</span>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {tags.map(t => (
                <span key={t} style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.55rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: accent || 'var(--oram-silver)',
                  background: 'var(--oram-steel)',
                  border: `1px solid ${accent || 'var(--oram-metal)'}`,
                  padding: '2px 6px',
                  borderRadius: 2,
                  opacity: 0.85,
                }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--oram-white)', lineHeight: 1.1, marginBottom: 3 }}>
            {name}
          </h3>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', fontWeight: 600, color: accent || 'var(--oram-red)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {sub}
          </div>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--oram-silver)', lineHeight: 1.7, marginBottom: 18 }}>
          {desc}
        </p>

        {/* Specs */}
        <div style={{ background: 'var(--oram-steel)', padding: '12px 14px', borderRadius: 2, marginBottom: 16 }}>
          {specs.map(([k, v]) => (
            <div key={k} style={{ display: 'flex', gap: 12, padding: '4px 0', borderBottom: '1px solid var(--oram-metal)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.1em', color: 'var(--oram-metal)', minWidth: 110, paddingTop: 2, textTransform: 'uppercase' }}>{k}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--oram-silver)' }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Applications */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', letterSpacing: '0.18em', color: 'var(--oram-metal)', textTransform: 'uppercase', marginBottom: 7 }}>
            APPLICAZIONI
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {applications.map(a => (
              <span key={a} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--oram-silver)', background: 'var(--oram-steel)', padding: '2px 7px', borderRadius: 2, border: '1px solid var(--oram-metal)' }}>
                {a}
              </span>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <Link to={`/contatti?ref=${code}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.78rem' }}>
            Richiedi configurazione <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  )
}

/* ── Main Catalogo page ──────────────────────────── */
export default function Catalogo() {
  const [activeCat, setActiveCat]       = useState('auto')
  const [activeFilter, setActiveFilter] = useState('Tutti')

  /* Reset filter when category changes */
  const handleCatChange = (id) => {
    setActiveCat(id)
    setActiveFilter('Tutti')
  }

  /* Derive unique tag list for current category */
  const availableTags = useMemo(() => {
    const all = products[activeCat].flatMap(p => p.tags)
    return ['Tutti', ...new Set(all)]
  }, [activeCat])

  /* Filtered product list */
  const filtered = useMemo(() => {
    if (activeFilter === 'Tutti') return products[activeCat]
    return products[activeCat].filter(p => p.tags.includes(activeFilter))
  }, [activeCat, activeFilter])

  const activeCatDef = categories.find(c => c.id === activeCat)
  const isFiltered   = activeFilter !== 'Tutti'

  return (
    <>
      {/* ── PAGE HEADER ─────────────────────────── */}
      <header className="page-header blueprint-bg">
        <div className="page-header-inner">
          <div className="page-header-tag">CATALOGO TECNICO // REF: CAT.2025</div>
          <h1 className="page-header-title">Catalogo Tecnico</h1>
          <p className="page-header-sub">
            Sistemi di sospensione per auto, moto e 4×4. Nessun prezzo. Configurazione su richiesta.
          </p>
        </div>
      </header>

      {/* ── STICKY BAR: category tabs + tag filters ── */}
      <div style={{
        background: 'var(--oram-graphite)',
        borderBottom: '1px solid var(--oram-steel)',
        position: 'sticky',
        top: 'var(--nav-height)',
        zIndex: 100,
      }}>
        {/* Category tabs */}
        <div style={{ borderBottom: '1px solid var(--oram-steel)' }}>
          <div className="container">
            <div style={{ display: 'flex', overflowX: 'auto' }}>
              {categories.map(cat => {
                const Icon = cat.icon
                const isActive = activeCat === cat.id
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCatChange(cat.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      padding: '14px 20px',
                      background: 'none', border: 'none',
                      borderBottom: isActive ? `2px solid ${cat.accent}` : '2px solid transparent',
                      color: isActive ? 'var(--oram-white)' : 'var(--oram-silver)',
                      fontFamily: 'var(--font-heading)', fontWeight: 600,
                      fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                      cursor: 'pointer', whiteSpace: 'nowrap',
                      transition: 'color var(--t-fast), border-color var(--t-fast)',
                    }}
                  >
                    <Icon size={14} strokeWidth={1.5} color={isActive ? cat.accent : 'currentColor'} />
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.5rem', letterSpacing: '0.18em', color: isActive ? cat.accent : 'var(--oram-metal)' }}>
                        {cat.code}
                      </span>
                      {cat.label}
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: '0.55rem',
                      color: isActive ? cat.accent : 'var(--oram-metal)',
                      background: 'var(--oram-steel)',
                      padding: '1px 6px', borderRadius: 2,
                      marginLeft: 4,
                    }}>
                      {products[cat.id].length}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Tag filter row */}
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 0', overflowX: 'auto' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.14em', color: 'var(--oram-metal)', textTransform: 'uppercase', whiteSpace: 'nowrap', flexShrink: 0 }}>
              FILTRA:
            </span>
            {availableTags.map(tag => {
              const isActive = activeFilter === tag
              return (
                <button
                  key={tag}
                  onClick={() => setActiveFilter(tag)}
                  style={{
                    fontFamily: 'var(--font-mono)', fontWeight: 500,
                    fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                    padding: '4px 11px',
                    border: `1px solid ${isActive ? activeCatDef.accent : 'var(--oram-steel)'}`,
                    background: isActive ? `rgba(${activeCatDef.accent === 'var(--oram-green)' ? '58,170,98' : '196,30,30'},0.1)` : 'transparent',
                    color: isActive ? 'var(--oram-white)' : 'var(--oram-silver)',
                    borderRadius: 2, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
                    transition: 'all var(--t-fast)',
                  }}
                >
                  {tag}
                </button>
              )
            })}

            {/* Result count + clear */}
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.1em', color: isFiltered ? activeCatDef.accent : 'var(--oram-metal)', whiteSpace: 'nowrap' }}>
                {filtered.length} {filtered.length === 1 ? 'sistema' : 'sistemi'}
              </span>
              {isFiltered && (
                <button
                  onClick={() => setActiveFilter('Tutti')}
                  style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', color: 'var(--oram-silver)', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '2px 6px', borderRadius: 2, transition: 'color var(--t-fast)' }}
                >
                  <X size={10} />
                  RESET
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── PRODUCTS GRID ───────────────────────── */}
      <section style={{ padding: 'var(--section-gap) 0', background: 'var(--oram-black)', minHeight: 400 }}>
        <div className="container">
          {/* Section label */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--oram-silver)' }}>
              <span style={{ width: 2, height: 14, background: activeCatDef?.accent || 'var(--oram-red)', display: 'block', flexShrink: 0 }} />
              {activeCatDef?.code} — {activeCatDef?.label.toUpperCase()}
              {isFiltered && (
                <span style={{ color: activeCatDef?.accent, marginLeft: 4 }}>
                  / {activeFilter.toUpperCase()}
                </span>
              )}
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.1em', color: 'var(--oram-metal)' }}>
              {filtered.length} / {products[activeCat].length} sistemi
            </span>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div
              key={`${activeCat}-${activeFilter}`}
              className="products-grid"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, animation: 'pageFadeIn 180ms ease-out' }}
            >
              {filtered.map(p => (
                <ProductCard key={p.code} {...p} accent={activeCatDef?.accent} />
              ))}
            </div>
          ) : (
            <div style={{ padding: '80px 0', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--oram-metal)', letterSpacing: '0.14em', marginBottom: 16 }}>
                // NESSUN SISTEMA PER QUESTO FILTRO
              </div>
              <button onClick={() => setActiveFilter('Tutti')} className="btn btn-secondary" style={{ fontSize: '0.8rem' }}>
                Mostra tutti <X size={12} />
              </button>
            </div>
          )}
        </div>
        <style>{`
          @media (max-width: 1024px) { .products-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 640px)  { .products-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>

      {/* ── NOTE ────────────────────────────────── */}
      <section className="section-dark" style={{ background: '#000000', borderTop: '2px solid #C41E1E', padding: '40px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }} className="note-grid">
            <div style={{ padding: '22px', border: '1px solid var(--oram-steel)', borderRadius: 2, borderLeft: '2px solid var(--oram-red)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.18em', color: 'var(--oram-red)', textTransform: 'uppercase', marginBottom: 10 }}>
                // NOTA — PREZZI
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--oram-silver)', lineHeight: 1.7 }}>
                Catalogo a uso consultivo tecnico. Nessun prezzo indicato: ogni configurazione è preventivata su specifiche del cliente. Contattaci con i dati del veicolo.
              </p>
            </div>
            <div style={{ padding: '22px', border: '1px solid var(--oram-steel)', borderRadius: 2, borderLeft: '2px solid var(--oram-green)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.18em', color: 'var(--oram-green)', textTransform: 'uppercase', marginBottom: 10 }}>
                // NOTA — TARATURE
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--oram-silver)', lineHeight: 1.7 }}>
                Ogni ammortizzatore ORAM è tarato su specifiche del pilota: peso, stile di guida, tipo di terreno, setup del veicolo. La taratura è inclusa nel preventivo.
              </p>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){.note-grid{grid-template-columns:1fr !important;}}`}</style>
      </section>
    </>
  )
}
