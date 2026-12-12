// 1. QUI INSERISCI MAN MANO I MOSTRI PRONTI (copia un blocco e cambia numero/testi)
const mostriPronti = [
  {
    id: "m1",
    name: "001 - Gotobrop",
    icon: "1 Gotobrop.jpg",
    desc: "Mostro Fruttolotl",
    arts: [
      {  img: "IMG_1834.jpeg",  artist: "popc.horn",  bio: "",  link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ=="  },
	  {  img: "1 Gotobrop.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
  
{
    id: "m2",
    name: "002 - Protobag",
    icon: "2 Protobag.jpg",
    desc: "Mostro Fruttomandra",
    arts: [
      { img: "IMG_1835.jpeg", artist: "popc.horn", bio: "Note...", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	 {  img: "2 Protobag.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m3",
    name: "003 - Gottbragugo",
    icon: "3 Gottbragugo.jpg",
    desc: "Mostro Re dei Frutti",
    arts: [
      { img: "IMG_1836.jpeg", artist: "popc.horn", bio: "Note...", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "3 Gottbragugo.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m4",
    name: "004 - Frestipox",
    icon: "4 Frestipox.jpg",
    desc: "Mostro Fuocostrello nano",
    arts: [
      { img: "IMG_1837.jpeg", artist: "popc.horn", bio: "Note...", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "4 Frestipox.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m5",
    name: "005 - Potifresti",
    icon: "5 Potifresti.jpg",
    desc: "Mostro Fuocostrello",
    arts: [
      { img: "IMG_1838.jpeg", artist: "popc.horn", bio: "Note...", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "5 Potifresti.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m6",
    name: "006 - Fatterproni",
    icon: "6 Fatterproni.jpg",
    desc: "Mostro Barone Chimico",
    arts: [
      { img: "IMG_1839.jpeg", artist: "popc.horn", bio: "Note...", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "6 Fatterproni.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m7",
    name: "007 - Cablatan",
    icon: "7 Cablatan.jpg",
    desc: "Mostro Cetacquerello",
    arts: [
      { img: "IMG_1840.jpeg", artist: "popc.horn", bio: "Note...", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "7 Cablatan.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m8",
    name: "008 - Tuddrot",
    icon: "8 Tuddrot.jpg",
    desc: "Mostro Cetacrilico",
    arts: [
      { img: "IMG_1841.jpeg", artist: "popc.horn", bio: "Note...", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "8 Tuddrot.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m9",
    name: "009 - Cetofresco",
    icon: "9 Cetofresco.jpg",
    desc: "Mostro Sborracolore ",
    arts: [
      { img: "IMG_1842.jpeg", artist: "popc.horn", bio: "Note...", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "9 Cetofresco.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m10",
    name: "010 - Sastruno",
    icon: "10 Sastruno.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m11",
    name: "011 - Lemoringo",
    icon: "11 Lemoringo.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m12",
    name: "012 - Quop",
    icon: "12 Quop.jpg",
    desc: "Mostro Mascotte",
    arts: []
  },
{  
   id: "m13",
    name: "013 - Chop",
    icon: "13 Chop.jpg",
    desc: "Mostro Mascotte",
    arts: []
  },
{  
   id: "m14",
    name: "014 - Chopoquop",
    icon: "14 Chopoquop.jpg",
    desc: "Mostro Mascotte",
    arts: []
  },
{  
   id: "m15",
    name: "015 - Wyrco",
    icon: "15 Wyrco.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m16",
    name: "016 - Merywma",
    icon: "16 Merywma.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m17",
    name: "017 - Zywumma",
    icon: "17 Zywumma.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
  },
{  
   id: "m18",
    name: "018 - Zalpama",
    icon: "17 Zalpama.jpg",
    desc: "Mostro Cimice",
    arts: [
      { img: "IMG_1843.jpeg", artist: "popc.horn", bio: "Note...", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "17 Zalpama.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m19",
    name: "019 - Fetokesco",
    icon: "18 Fetokesco.jpg",
    desc: "Mostro Infiltrato",
    arts: [
      { img: "IMG_1844.jpeg", artist: "popc.horn", bio: "Note...", link: "https://www.instagram.com/pop.chorn?stkn=MTdhcThvcTQzMHRtaQ==" },
	   {  img: "18 Fetokesco.jpg",  artist: "Gravier",  bio: "",  link: "https://www.youtube.com/@Gravier."  }
    ]
  },
{  
   id: "m20",
    name: "020 - Ebbaluna",
    icon: "19 Ebbaluna.jpg",
    desc: "Descrizione del secondo mostro...",
    arts: []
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
