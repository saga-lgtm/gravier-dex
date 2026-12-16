// 1. QUI INSERISCI MAN MANO I MOSTRI PRONTI (copia un blocco e cambia numero/testi)
const mostriPronti = [
  {
    id: "m1",
    name: "001 - Gotobrop",
    icon: "1 Gotobrop.jpg",
	 type: "Naturale",
  height: "0.60 m",
  weight: "7.8 kg",
    desc: "Mostro Fruttolotl",
    arts: [
      {  img: "IMG_1834.jpeg",  artist: "popc.horn",  bio: "Incapaci di respirare normalmente, i Gotobrop sintetizzano ossigeno nel corpo grazie a luce solare e acqua. Di notte invece diventano meno attivi per assorbirlo dall'aria. I minuscoli semi neri sulla pelle fungono da pori respiratori, mentre i deboli polmoni rilasciano i gas in sbuffi di vapore.",  link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ=="  },
	  {  img: "1 Gotobrop.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
  
{
    id: "m2",
    name: "002 - Protobag",
    icon: "2 Protobag.jpg",
	 type: "Naturale",
  height: "1.15 m",
  weight: "30,8 kg",
    desc: "Mostro Fruttomandra",
    arts: [
      { img: "IMG_1835.jpeg", artist: "popc.horn", bio: "La sua coda è un organo pulsante che ne regola l'umore: quando il battito accelera troppo, il corpo si surriscalda rendendolo estremamente aggressivo. Poco dopo secerne un liquido refrigerante che lo raffredda e ne stabilizza il comportamento.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	 {  img: "2 Protobag.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m3",
    name: "003 - Gottbragugo",
    icon: "3 Gottbragugo.jpg",
	 type: "Naturale / Drago",
  height: "2.35 m",
  weight: "195.8 kg",
    desc: "Mostro Re dei Frutti",
    arts: [
      { img: "IMG_1836.jpeg", artist: "popc.horn", bio: "Più si nutre, più il frutto sulla sua coda cresce di volume, alimentando una spaventosa energia draconica. Accecato da un'ingordigia insaziabile, non distingue più ciò che inghiotte e finisce per divorare persino la sua stessa progenie.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "3 Gottbragugo.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m4",
    name: "004 - Frestipox",
    icon: "4 Frestipox.jpg",
	 type: "Fiamma",
  height: "0.55 m",
  weight: "9.5 kg",
    desc: "Mostro Fuocostrello nano",
    arts: [
      { img: "IMG_1837.jpeg", artist: "popc.horn", bio: "Trascorre quasi tutta la giornata appeso a testa in giù dormendo. Quando gli adulti fanno ritorno con le prede, la fiamma blu sulla sua testa si ravviva per assorbirne l'energia vitale e nutrirlo.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "4 Frestipox.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m5",
    name: "005 - Potifresti",
    icon: "5 Potifresti.jpg",
	 type: "Fiamma",
  height: "1.20 m",
  weight: "19.0 kg",
    desc: "Mostro Fuocostrello",
    arts: [
      { img: "IMG_1838.jpeg", artist: "popc.horn", bio: "I Potifresti hanno sviluppato un corpo agile da rapace che permette loro di spingersi ben oltre il proprio habitat. Molto dispettosi, saccheggiano le zone abitate e le contaminano con fuochi chimici che sprigionano un tanfo insopportabile.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "5 Potifresti.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m6",
    name: "006 - Fatterproni",
    icon: "6 Fatterproni.jpg",
	 type: "Fiamma / Spettrale",
  height: "1.65 m",
  weight: "54.0 kg",
    desc: "Mostro Barone Chimico",
    arts: [
      { img: "IMG_1855.jpeg", artist: "popc.horn", bio: "Le ali dei Fatterproni sono impregnate di sostanze chimiche altamente infiammabili. Se un intruso varca il loro territorio, le innescano avvolgendosi in fiamme spettrali che ne ingigantiscono la sagoma per metterlo in fuga.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "6 Fatterproni.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m7",
    name: "007 - Cablatan",
    icon: "7 Cablatan.jpg",
	 type: "Marino",
  height: "0.65 m",
  weight: "16.8 kg",
    desc: "Mostro Cetacquerello",
    arts: [
      { img: "IMG_1840.jpeg", artist: "popc.horn", bio: "Ogni volta che prova gioia scodinzola con la sua coda a pennello, spruzzando colore ovunque e creando vivaci opere astratte. Più è entusiasta, più le tonalità dei suoi dipinti diventano brillanti.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "7 Cablatan.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m8",
    name: "008 - Tuddrot",
    icon: "8 Tuddrot.jpg",
	 type: "Marino",
  height: "1.35 m",
  weight: "68.0 kg",
    desc: "Mostro Cetacrilico",
    arts: [
      { img: "IMG_1841.jpeg", artist: "popc.horn", bio: "Con la trasformazione delle zampe in pinne, i Tuddrot diventano goffi sulla terraferma e riescono a muoversi solo saltellando. La scarsa attività fisica li rende molto pigri, portandoli ad accumulare uno spesso strato di grasso.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "8 Tuddrot.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m9",
    name: "009 - Cetofresco",
    icon: "9 Cetofresco.jpg",
	 type: "Marino / Fantasia",
  height: "2.65 m",
  weight: "295.0 kg",
    desc: "Mostro Sborracolore ",
    arts: [
      { img: "IMG_1842.jpeg", artist: "popc.horn", bio: "La sua pelle è completamente rivestita di colore vivo. Dai pori sulla pancia secerne un pigmento più fluido che si distende nell'aria come un mare, permettendogli di nuotare liberamente nel cielo.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "9 Cetofresco.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m10",
    name: "010 - Sastruno",
    icon: "10 Sastruno.jpg",
	 type: "Gelo",
	 height: "0.40 m",
  weight: "5.2 kg",
    desc: "Mostro Coniglio delle Nevi",
    arts: [
	{ img: "IMG_1850.jpeg", artist: "popc.horn", bio: "La folta pelliccia che gli cresce sul capo ha reso questo coniglio molto ricercato per confezionare capi morbidissimi. Esportato per questo dal suo habitat tipicamente innevato, oggi vive comunemente accanto a centri abitati.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	 {  img: "10 Sastruno.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
	]
  },
{  
   id: "m11",
    name: "011 - Lemoringo",
    icon: "11 Lemoringo.jpg",
	 type: "Gelo",
		 height: "1.35 m",
  weight: "34.2 kg",
    desc: "Mostro Furry delle Nevi",
    arts: [
	{ img: "IMG_1851.jpeg", artist: "popc.horn", bio: "La popolazione dei Lemoringo risiede quasi interamente nelle zone selvagge d'origine. Per i Sastruno importati nei centri abitati, riuscire a evolversi è un evento rarissimo.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	 {  img: "11 Lemoringo.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
	]
  },
{  
   id: "m12",
    name: "012 - Quop",
    icon: "12 Quop.jpg",
	 type: "Aria",
  height: "0.45 m",
  weight: "1.8 kg",
    desc: "Mostro Mascotte",
    arts: [
	 { img: "IMG_1847.jpeg", artist: "popc.horn", bio: "Mostro creato artificialmente nelle Gravier Industries, casa specializzata nel settore dei giocattoli. Prima versione del modello, fatta in legno, è ideata con l'intento di raggiungere il massimo livello di aereodinamicità possibile per un giocattolo.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	 {  img: "12 Quop.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
	]
  },
{  
   id: "m13",
    name: "013 - Chop",
    icon: "13 Chop.jpg",
	 type: "Aria",
  height: "0.85 m",
  weight: "38.5 kg",
    desc: "Mostro Mascotte",
    arts: [
	 { img: "IMG_1848.jpeg", artist: "popc.horn", bio: "Seconda versione del modello. Vista la fragilità del primo modello, viene ideata una versione peluche in grado di assorbire meglio i colpi, ciò però ha comportato alla totale incapacità della creatura al volo.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	 {  img: "13 Chop.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
	]
  },
{  
   id: "m14",
    name: "014 - Chopoquop",
    icon: "14 Chopoquop.jpg",
	 type: "Aria",
  height: "1.70 m",
  weight: "148.0 kg",
    desc: "Mostro Mascotte",
    arts: [
	 { img: "IMG_1849.jpeg", artist: "popc.horn", bio: "Versione definitiva del modello. Grazie al corpo metallico la sua resistenza è aumentata notevolmente e, nonostante l'incremento sostanziale del peso, riesce a sovrastare i nemici nel combattimento aereo grazie alle gambe robotiche in grado di regolarte la propria altezza a piacimento. Ciò lo rende il connubio perfetto tra gli elementi contraddistintivi delle sue preevoluzioni.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	 {  img: "14 Chopoquop.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
	]
  },
{  
   id: "m15",
    name: "015 - Wyrco",
    icon: "15 Wyrco.jpg",
	 type: "Insetto",
		 height: "0.45 m",
  weight: "6.8 kg",
    desc: "Mostro Larva delle Dune",
    arts: [
	{ img: "IMG_1852.jpeg", artist: "popc.horn", bio: "Non essendo ancora in grado di scavare sottoterra come gli adulti, questa larva del deserto possiede una speciale composizione corporea che mantiene bassa la sua temperatura e la protegge dal caldo in superficie.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	 {  img: "15 Wyrco.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
	]
  },
{  
   id: "m16",
    name: "016 - Merywma",
    icon: "16 Merywma.jpg",
	type: "Insetto",
		 height: "1.40 m",
  weight: "60.2 kg",
    desc: "Mostro Verme delle Dune",
    arts: [
	{ img: "IMG_1853.jpeg", artist: "popc.horn", bio: "Dotati di robuste fauci a forma di pala, i Meriwma abbandonano la superficie per vivere nel sottosuolo. Ruotando su sé stessi trasformano il corpo in una potente trivella, scavando gallerie a grande velocità.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	{  img: "16 Merywma.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
	]
  },
{  
   id: "m17",
    name: "017 - Zywumma",
    icon: "17 Zywumma.jpg",
	type: "Insetto",
		 height: "6.50 m",
  weight: "420.0 kg",
    desc: "Mostro Graboid Regina",
    arts: [
	{ img: "IMG_1854.jpeg", artist: "popc.horn", bio: "Le gallerie sotterranee scavate dagli Zywumma sono talmente vaste da aver provocato il crollo delle città desertiche soprastanti.  In passato gli umani provarono a cacciarli per proteggere gli insediamenti, scatenando tuttavia una furia che spazzò via intere civiltà.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	{  img: "17 Zywumma.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
	]
  },
{  
   id: "m18",
    name: "018 - Zalpama",
    icon: "17 Zalpama.jpg",
	 type: "Insetto",
  height: "0.30 m",
  weight: "2.4 kg",
    desc: "Mostro Cimice",
    arts: [
      { img: "IMG_1843.jpeg", artist: "popc.horn", bio: "Gli Zalpama sono piccoli insetti che si aggrappano alla schiena delle persone fingendosi dei semplici cappucci. Durante questa silenziosa convivenza parassitaria, osservano e studiano attentamente il comportamento umano.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "17 Zalpama.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m19",
    name: "019 - Fetokesco",
    icon: "18 Fetokesco.jpg",
	 type: "Insetto",
  height: "1.65 m",
  weight: "9.8 kg",
    desc: "Mostro Infiltrato",
    arts: [
      { img: "IMG_1844.jpeg", artist: "popc.horn", bio: "Dopo aver studiato a fondo il comportamento umano, tre Zalpama si uniscono sotto un'unica cappa per infiltrarsi nella società. La prossima volta che incrocerai uno sconosciuto, saprai distinguere un umano da un Fetokesco?", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "18 Fetokesco.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m20",
    name: "020 - Ebbaluna",
    icon: "19 Ebbaluna.jpg",
	 type: "Naturale",
  height: "2.10 m",
  weight: "215.8 kg",
    desc: "Mostro Guardiano della Natura",
    arts: [
	 { img: "IMG_1856.jpeg", artist: "popc.horn", bio: "Nonostante l'imponente stazza, si mimetizza alla perfezione tra gli alberi grazie alle ramificazioni sul corpo e al pelo simile a fitto fogliame. Veglia silenzioso sulla foresta, proteggendo la natura di cui è guardiano.", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	 {  img: "19 Ebbaluna.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
	]
  },
{  
   id: "m21",
    name: "021 - Agadabula",
    icon: "20 Agadabula.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m22",
    name: "022 - Fiompepero",
    icon: "21 Fiompepero.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m23",
    name: "023 - Grocchio",
    icon: "22 Grocchio.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m24",
    name: "024 - Kartino",
    icon: "23 Kartino.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m25",
    name: "025 - Zaccabula",
    icon: "24 Zaccabula.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m26",
    name: "026 - Trastip",
    icon: "25 Trastip.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m27",
    name: "027 - Sottomara",
    icon: "26 Sottomara.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m27",
    name: "027 - Sottomara",
    icon: "26 Sottomara.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m28",
    name: "028 - Batarutta",
    icon: "27 Batarutta.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m29",
    name: "029 - Nestopok",
    icon: "28 Nestopok.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m30",
    name: "030 - Mattalattattuga",
    icon: "29 Mattalattattuga.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m31",
    name: "031 - Soberieta",
    icon: "30 Soberieta.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m32",
    name: "032 - Maddalusa",
    icon: "31 Maddalusa.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m33",
    name: "033 - Dannoda",
    icon: "32 Dannoda.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m34",
    name: "034 - Pelcolta",
    icon: "33 Pelcolta.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m35",
    name: "035 - Loggiuga",
    icon: "34 Loggiuga.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m36",
    name: "036 - Fullupoli",
    icon: "35 Fullupoli.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m37",
    name: "037 - Okkopok",
    icon: "36 Okkopok.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m38",
    name: "038 - Ogaranga",
    icon: "37 Ogaranga.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m39",
    name: "039 - Moruki",
    icon: "38 Moruki.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m40",
    name: "040 - Mogoruki",
    icon: "39 Mogoruki.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m41",
    name: "041 - Mogorogoruki",
    icon: "40 Mogorogoruki.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m42",
    name: "042 - Scinza",
    icon: "41 Scinza.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m43",
    name: "043 - Sodorietta",
    icon: "42 Sodorietta.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m44",
    name: "044 - Tripoghiazo",
    icon: "43 Tripoghiazo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m45",
    name: "045 - Moscudiba",
    icon: "44 Moscudiba.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m46",
    name: "046 - Zerezza",
    icon: "45 Zerezza.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m47",
    name: "047 - Dadia",
    icon: "46 Dadia.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m48",
    name: "048 - Popio",
    icon: "47 Popio.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m49",
    name: "049 - Cotopino",
    icon: "48 Cotopino.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m50",
    name: "050 - Ianizibo",
    icon: "49 Ianizibo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m51",
    name: "051 - Geterobeppo",
    icon: "50 Geterobeppo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m52",
    name: "052 - Pagari",
    icon: "51 Pagari.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m53",
    name: "053 - Edegobiap",
    icon: "52 Edegobiap.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m54",
    name: "054 - Frattapuga",
    icon: "53 Frattapuga.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m55",
    name: "055 - Essessesco",
    icon: "54 Essessesco.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m56",
    name: "056 - Digirin",
    icon: "55 Digirin.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m57",
    name: "057 - Dagiobin",
    icon: "56 Dagiobin.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m58",
    name: "058 - Dion",
    icon: "57 Dion.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m59",
    name: "059 - Pimpiento",
    icon: "58 Pimpiento.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m60",
    name: "060 - Curcquax",
    icon: "59 Curcquax.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m61",
    name: "061 - Fetteropag",
    icon: "60 Fetteropag.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m62",
    name: "062 - Vavdop",
    icon: "61 Vavdop.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m63",
    name: "063 - Uvipino",
    icon: "62 Uvipino.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m64",
    name: "064 - Revdopallo",
    icon: "63 Revdopallo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m65",
    name: "065 - Gabialla",
    icon: "64 Gabialla.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m66",
    name: "066 - Sotofovo",
    icon: "65 Sotofovo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m67",
    name: "067 - Hahhuna",
    icon: "66 Hahhuna.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m68",
    name: "068 - Requambo",
    icon: "67 Requambo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m69",
    name: "069 - Piaston",
    icon: "68 Piaston.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m70",
    name: "070 - Lematuba",
    icon: "69 Lematuba .jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m71",
    name: "071 - Zeteropal",
    icon: "70 Zeteropal.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m72",
    name: "072 - Ruccoppetto",
    icon: "71 Ruccoppetto.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m73",
    name: "073 - Ragatundo",
    icon: "72 Ragatundo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m74",
    name: "074 - Piloblaizo",
    icon: "73 Piloblaizo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m75",
    name: "075 - Cerciondo",
    icon: "74 Cerciondo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m76",
    name: "076 - Vadapino",
    icon: "75 Vadapino.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m77",
    name: "077 - Korillino",
    icon: "76 Korillino.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m78",
    name: "078 - Meccarome",
    icon: "77 Meccarome.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m79",
    name: "079 - Ramattolo",
    icon: "78 Ramattolo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m80",
    name: "080 - Gombemmina",
    icon: "79 Gombemmina.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m81",
    name: "081 - Solaspinge",
    icon: "80 Solaspinge.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m82",
    name: "082 - Lungatone",
    icon: "81 Lungatone.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m83",
    name: "083 - Ecorino",
    icon: "82 Ecorino.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m84",
    name: "084 - Sfinto",
    icon: "83 Sfinto.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m85",
    name: "085 - Atopam",
    icon: "84 Atopam.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m86",
    name: "086 - Botosso",
    icon: "85 Botosso.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m87",
    name: "087 - Chikotap",
    icon: "86 Chikotap.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m88",
    name: "088 - Orotop",
    icon: "87 Orotop.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m89",
    name: "089 - Fengoro",
    icon: "88 Fengoro.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m90",
    name: "090 - Setoplab",
    icon: "89 Setoplab.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m91",
    name: "091 - Fortunga",
    icon: "90 Fortunga.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m92",
    name: "092 - Assetoblo",
    icon: "91 Assetoblo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m93",
    name: "093 - Drublo",
    icon: "92 Drublo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m94",
    name: "094 - Drassublo",
    icon: "93 Drassublo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m95",
    name: "095 - Espogolo",
    icon: "94 Espogolo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m96",
    name: "096 - ",
    icon: "95 .jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m97",
    name: "097 - Kekoroco ",
    icon: "96 Kekoroco.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m98",
    name: "098 - Feroccio ",
    icon: "97 Feroccio.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m99",
    name: "099 - Birdomina ",
    icon: "98 Birdomina.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m100",
    name: "100 - Badrumpus ",
    icon: "99 Badrumpus.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
];

// 2. GENERATORE AUTOMATICO FINO A 99 SLOT
const data = [];
for (let i = 1; i <= 100; i++) {
  const id = "m" + i;
  const num = String(i).padStart(3, "0");
  const esistente = mostriPronti.find(m => m.id === id);

  if (esistente) {
    data.push(esistente);
  } else {
    data.push({
      id: id,
      name: num + " - ???",
      icon: "https://placehold.co" + num,
      desc: "Creatura ancora avvolta nel mistero...",
      arts: [] // Vuoto = slot bloccato in grigio!
    });
  }
}
