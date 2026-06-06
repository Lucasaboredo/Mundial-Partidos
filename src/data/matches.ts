export interface Match {
  group: string;
  date: string;
  time: string;
  city: string;
  homeTeam: string;
  homeFlag: string;
  awayTeam: string;
  awayFlag: string;
}

export const matches: Match[] = [
  // ══════════════════ GRUPO A ══════════════════
  { group: "Grupo A", date: "11/06", time: "16:00", city: "México", homeTeam: "México", homeFlag: "https://flagcdn.com/w80/mx.png", awayTeam: "Sudáfrica", awayFlag: "https://flagcdn.com/w80/za.png" },
  { group: "Grupo A", date: "11/06", time: "23:00", city: "Guadalajara", homeTeam: "Corea del Sur", homeFlag: "https://flagcdn.com/w80/kr.png", awayTeam: "Rep. Checa", awayFlag: "https://flagcdn.com/w80/cz.png" },
  { group: "Grupo A", date: "18/06", time: "13:00", city: "Atlanta", homeTeam: "Rep. Checa", homeFlag: "https://flagcdn.com/w80/cz.png", awayTeam: "Sudáfrica", awayFlag: "https://flagcdn.com/w80/za.png" },
  { group: "Grupo A", date: "18/06", time: "22:00", city: "Guadalajara", homeTeam: "México", homeFlag: "https://flagcdn.com/w80/mx.png", awayTeam: "Corea del Sur", awayFlag: "https://flagcdn.com/w80/kr.png" },
  { group: "Grupo A", date: "24/06", time: "22:00", city: "México", homeTeam: "Rep. Checa", homeFlag: "https://flagcdn.com/w80/cz.png", awayTeam: "México", awayFlag: "https://flagcdn.com/w80/mx.png" },
  { group: "Grupo A", date: "24/06", time: "22:00", city: "Monterrey", homeTeam: "Sudáfrica", homeFlag: "https://flagcdn.com/w80/za.png", awayTeam: "Corea del Sur", awayFlag: "https://flagcdn.com/w80/kr.png" },

  // ══════════════════ GRUPO B ══════════════════
  { group: "Grupo B", date: "12/06", time: "16:00", city: "Toronto", homeTeam: "Canadá", homeFlag: "https://flagcdn.com/w80/ca.png", awayTeam: "Bosnia", awayFlag: "https://flagcdn.com/w80/ba.png" },
  { group: "Grupo B", date: "13/06", time: "16:00", city: "San Francisco", homeTeam: "Qatar", homeFlag: "https://flagcdn.com/w80/qa.png", awayTeam: "Suiza", awayFlag: "https://flagcdn.com/w80/ch.png" },
  { group: "Grupo B", date: "18/06", time: "16:00", city: "Los Ángeles", homeTeam: "Suiza", homeFlag: "https://flagcdn.com/w80/ch.png", awayTeam: "Bosnia", awayFlag: "https://flagcdn.com/w80/ba.png" },
  { group: "Grupo B", date: "18/06", time: "19:00", city: "Vancouver", homeTeam: "Canadá", homeFlag: "https://flagcdn.com/w80/ca.png", awayTeam: "Qatar", awayFlag: "https://flagcdn.com/w80/qa.png" },
  { group: "Grupo B", date: "24/06", time: "16:00", city: "Vancouver", homeTeam: "Suiza", homeFlag: "https://flagcdn.com/w80/ch.png", awayTeam: "Canadá", awayFlag: "https://flagcdn.com/w80/ca.png" },
  { group: "Grupo B", date: "24/06", time: "16:00", city: "Seattle", homeTeam: "Bosnia", homeFlag: "https://flagcdn.com/w80/ba.png", awayTeam: "Qatar", awayFlag: "https://flagcdn.com/w80/qa.png" },

  // ══════════════════ GRUPO C ══════════════════
  { group: "Grupo C", date: "13/06", time: "19:00", city: "New Jersey", homeTeam: "Brasil", homeFlag: "https://flagcdn.com/w80/br.png", awayTeam: "Marruecos", awayFlag: "https://flagcdn.com/w80/ma.png" },
  { group: "Grupo C", date: "13/06", time: "22:00", city: "Boston", homeTeam: "Haití", homeFlag: "https://flagcdn.com/w80/ht.png", awayTeam: "Escocia", awayFlag: "https://flagcdn.com/w80/gb-sct.png" },
  { group: "Grupo C", date: "19/06", time: "19:00", city: "Boston", homeTeam: "Escocia", homeFlag: "https://flagcdn.com/w80/gb-sct.png", awayTeam: "Marruecos", awayFlag: "https://flagcdn.com/w80/ma.png" },
  { group: "Grupo C", date: "19/06", time: "22:00", city: "Philadelphia", homeTeam: "Brasil", homeFlag: "https://flagcdn.com/w80/br.png", awayTeam: "Haití", awayFlag: "https://flagcdn.com/w80/ht.png" },
  { group: "Grupo C", date: "24/06", time: "19:00", city: "Miami", homeTeam: "Escocia", homeFlag: "https://flagcdn.com/w80/gb-sct.png", awayTeam: "Brasil", awayFlag: "https://flagcdn.com/w80/br.png" },
  { group: "Grupo C", date: "24/06", time: "19:00", city: "Atlanta", homeTeam: "Marruecos", homeFlag: "https://flagcdn.com/w80/ma.png", awayTeam: "Haití", awayFlag: "https://flagcdn.com/w80/ht.png" },

  // ══════════════════ GRUPO D ══════════════════
  { group: "Grupo D", date: "12/06", time: "22:00", city: "San Francisco", homeTeam: "EE.UU.", homeFlag: "https://flagcdn.com/w80/us.png", awayTeam: "Paraguay", awayFlag: "https://flagcdn.com/w80/py.png" },
  { group: "Grupo D", date: "13/06", time: "01:00", city: "Vancouver", homeTeam: "Australia", homeFlag: "https://flagcdn.com/w80/au.png", awayTeam: "Turquía", awayFlag: "https://flagcdn.com/w80/tr.png" },
  { group: "Grupo D", date: "19/06", time: "16:00", city: "Seattle", homeTeam: "EE.UU.", homeFlag: "https://flagcdn.com/w80/us.png", awayTeam: "Australia", awayFlag: "https://flagcdn.com/w80/au.png" },
  { group: "Grupo D", date: "20/06", time: "01:00", city: "San Francisco", homeTeam: "Turquía", homeFlag: "https://flagcdn.com/w80/tr.png", awayTeam: "Paraguay", awayFlag: "https://flagcdn.com/w80/py.png" },
  { group: "Grupo D", date: "25/06", time: "23:00", city: "San Francisco", homeTeam: "Paraguay", homeFlag: "https://flagcdn.com/w80/py.png", awayTeam: "Australia", awayFlag: "https://flagcdn.com/w80/au.png" },
  { group: "Grupo D", date: "25/06", time: "23:00", city: "Los Ángeles", homeTeam: "Turquía", homeFlag: "https://flagcdn.com/w80/tr.png", awayTeam: "EE.UU.", awayFlag: "https://flagcdn.com/w80/us.png" },

  // ══════════════════ GRUPO E ══════════════════
  { group: "Grupo E", date: "14/06", time: "14:00", city: "Houston", homeTeam: "Alemania", homeFlag: "https://flagcdn.com/w80/de.png", awayTeam: "Curazao", awayFlag: "https://flagcdn.com/w80/cw.png" },
  { group: "Grupo E", date: "14/06", time: "20:00", city: "Filadelfia", homeTeam: "Costa de Marfil", homeFlag: "https://flagcdn.com/w80/ci.png", awayTeam: "Ecuador", awayFlag: "https://flagcdn.com/w80/ec.png" },
  { group: "Grupo E", date: "20/06", time: "17:00", city: "Toronto", homeTeam: "Alemania", homeFlag: "https://flagcdn.com/w80/de.png", awayTeam: "Costa de Marfil", awayFlag: "https://flagcdn.com/w80/ci.png" },
  { group: "Grupo E", date: "20/06", time: "21:00", city: "Kansas City", homeTeam: "Ecuador", homeFlag: "https://flagcdn.com/w80/ec.png", awayTeam: "Curazao", awayFlag: "https://flagcdn.com/w80/cw.png" },
  { group: "Grupo E", date: "25/06", time: "17:00", city: "New York", homeTeam: "Ecuador", homeFlag: "https://flagcdn.com/w80/ec.png", awayTeam: "Alemania", awayFlag: "https://flagcdn.com/w80/de.png" },
  { group: "Grupo E", date: "25/06", time: "17:00", city: "Filadelfia", homeTeam: "Curazao", homeFlag: "https://flagcdn.com/w80/cw.png", awayTeam: "Costa de Marfil", awayFlag: "https://flagcdn.com/w80/ci.png" },

  // ══════════════════ GRUPO F ══════════════════
  { group: "Grupo F", date: "14/06", time: "17:00", city: "Dallas", homeTeam: "Países Bajos", homeFlag: "https://flagcdn.com/w80/nl.png", awayTeam: "Japón", awayFlag: "https://flagcdn.com/w80/jp.png" },
  { group: "Grupo F", date: "14/06", time: "23:00", city: "Monterrey", homeTeam: "Suecia", homeFlag: "https://flagcdn.com/w80/se.png", awayTeam: "Túnez", awayFlag: "https://flagcdn.com/w80/tn.png" },
  { group: "Grupo F", date: "21/06", time: "01:00", city: "Monterrey", homeTeam: "Túnez", homeFlag: "https://flagcdn.com/w80/tn.png", awayTeam: "Japón", awayFlag: "https://flagcdn.com/w80/jp.png" },
  { group: "Grupo F", date: "20/06", time: "14:00", city: "Houston", homeTeam: "Países Bajos", homeFlag: "https://flagcdn.com/w80/nl.png", awayTeam: "Suecia", awayFlag: "https://flagcdn.com/w80/se.png" },
  { group: "Grupo F", date: "25/06", time: "20:00", city: "Kansas City", homeTeam: "Túnez", homeFlag: "https://flagcdn.com/w80/tn.png", awayTeam: "Países Bajos", awayFlag: "https://flagcdn.com/w80/nl.png" },
  { group: "Grupo F", date: "25/06", time: "20:00", city: "Dallas", homeTeam: "Japón", homeFlag: "https://flagcdn.com/w80/jp.png", awayTeam: "Suecia", awayFlag: "https://flagcdn.com/w80/se.png" },

  // ══════════════════ GRUPO G ══════════════════
  { group: "Grupo G", date: "15/06", time: "16:00", city: "Seattle", homeTeam: "Bélgica", homeFlag: "https://flagcdn.com/w80/be.png", awayTeam: "Egipto", awayFlag: "https://flagcdn.com/w80/eg.png" },
  { group: "Grupo G", date: "15/06", time: "22:00", city: "Los Ángeles", homeTeam: "Irán", homeFlag: "https://flagcdn.com/w80/ir.png", awayTeam: "Nueva Zelanda", awayFlag: "https://flagcdn.com/w80/nz.png" },
  { group: "Grupo G", date: "21/06", time: "16:00", city: "Los Ángeles", homeTeam: "Bélgica", homeFlag: "https://flagcdn.com/w80/be.png", awayTeam: "Irán", awayFlag: "https://flagcdn.com/w80/ir.png" },
  { group: "Grupo G", date: "21/06", time: "22:00", city: "Vancouver", homeTeam: "Nueva Zelanda", homeFlag: "https://flagcdn.com/w80/nz.png", awayTeam: "Egipto", awayFlag: "https://flagcdn.com/w80/eg.png" },
  { group: "Grupo G", date: "26/06", time: "12:00", city: "Seattle", homeTeam: "Egipto", homeFlag: "https://flagcdn.com/w80/eg.png", awayTeam: "Irán", awayFlag: "https://flagcdn.com/w80/ir.png" },
  { group: "Grupo G", date: "26/06", time: "12:00", city: "Vancouver", homeTeam: "Nueva Zelanda", homeFlag: "https://flagcdn.com/w80/nz.png", awayTeam: "Bélgica", awayFlag: "https://flagcdn.com/w80/be.png" },

  // ══════════════════ GRUPO H ══════════════════
  { group: "Grupo H", date: "15/06", time: "13:00", city: "Atlanta", homeTeam: "España", homeFlag: "https://flagcdn.com/w80/es.png", awayTeam: "Cabo Verde", awayFlag: "https://flagcdn.com/w80/cv.png" },
  { group: "Grupo H", date: "15/06", time: "19:00", city: "Miami", homeTeam: "Arabia Saudita", homeFlag: "https://flagcdn.com/w80/sa.png", awayTeam: "Uruguay", awayFlag: "https://flagcdn.com/w80/uy.png" },
  { group: "Grupo H", date: "21/06", time: "13:00", city: "Atlanta", homeTeam: "España", homeFlag: "https://flagcdn.com/w80/es.png", awayTeam: "Arabia Saudita", awayFlag: "https://flagcdn.com/w80/sa.png" },
  { group: "Grupo H", date: "21/06", time: "19:00", city: "Miami", homeTeam: "Uruguay", homeFlag: "https://flagcdn.com/w80/uy.png", awayTeam: "Cabo Verde", awayFlag: "https://flagcdn.com/w80/cv.png" },
  { group: "Grupo H", date: "26/06", time: "21:00", city: "Houston", homeTeam: "Cabo Verde", homeFlag: "https://flagcdn.com/w80/cv.png", awayTeam: "Arabia Saudita", awayFlag: "https://flagcdn.com/w80/sa.png" },
  { group: "Grupo H", date: "26/06", time: "21:00", city: "Guadalajara", homeTeam: "Uruguay", homeFlag: "https://flagcdn.com/w80/uy.png", awayTeam: "España", awayFlag: "https://flagcdn.com/w80/es.png" },

  // ══════════════════ GRUPO I ══════════════════
  { group: "Grupo I", date: "16/06", time: "16:00", city: "New Jersey", homeTeam: "Francia", homeFlag: "https://flagcdn.com/w80/fr.png", awayTeam: "Senegal", awayFlag: "https://flagcdn.com/w80/sn.png" },
  { group: "Grupo I", date: "16/06", time: "19:00", city: "Boston", homeTeam: "Irak", homeFlag: "https://flagcdn.com/w80/iq.png", awayTeam: "Noruega", awayFlag: "https://flagcdn.com/w80/no.png" },
  { group: "Grupo I", date: "22/06", time: "18:00", city: "Filadelfia", homeTeam: "Francia", homeFlag: "https://flagcdn.com/w80/fr.png", awayTeam: "Irak", awayFlag: "https://flagcdn.com/w80/iq.png" },
  { group: "Grupo I", date: "22/06", time: "21:00", city: "New York", homeTeam: "Noruega", homeFlag: "https://flagcdn.com/w80/no.png", awayTeam: "Senegal", awayFlag: "https://flagcdn.com/w80/sn.png" },
  { group: "Grupo I", date: "26/06", time: "16:00", city: "Toronto", homeTeam: "Senegal", homeFlag: "https://flagcdn.com/w80/sn.png", awayTeam: "Irak", awayFlag: "https://flagcdn.com/w80/iq.png" },
  { group: "Grupo I", date: "26/06", time: "16:00", city: "Boston", homeTeam: "Noruega", homeFlag: "https://flagcdn.com/w80/no.png", awayTeam: "Francia", awayFlag: "https://flagcdn.com/w80/fr.png" },

  // ══════════════════ GRUPO J ══════════════════
  { group: "Grupo J", date: "16/06", time: "22:00", city: "Kansas City", homeTeam: "Argentina", homeFlag: "https://flagcdn.com/w80/ar.png", awayTeam: "Argelia", awayFlag: "https://flagcdn.com/w80/dz.png" },
  { group: "Grupo J", date: "17/06", time: "01:00", city: "San Francisco", homeTeam: "Austria", homeFlag: "https://flagcdn.com/w80/at.png", awayTeam: "Jordania", awayFlag: "https://flagcdn.com/w80/jo.png" },
  { group: "Grupo J", date: "22/06", time: "14:00", city: "Dallas", homeTeam: "Argentina", homeFlag: "https://flagcdn.com/w80/ar.png", awayTeam: "Austria", awayFlag: "https://flagcdn.com/w80/at.png" },
  { group: "Grupo J", date: "23/06", time: "00:00", city: "San Francisco", homeTeam: "Jordania", homeFlag: "https://flagcdn.com/w80/jo.png", awayTeam: "Argelia", awayFlag: "https://flagcdn.com/w80/dz.png" },
  { group: "Grupo J", date: "27/06", time: "23:00", city: "Kansas City", homeTeam: "Argelia", homeFlag: "https://flagcdn.com/w80/dz.png", awayTeam: "Austria", awayFlag: "https://flagcdn.com/w80/at.png" },
  { group: "Grupo J", date: "27/06", time: "23:00", city: "Dallas", homeTeam: "Jordania", homeFlag: "https://flagcdn.com/w80/jo.png", awayTeam: "Argentina", awayFlag: "https://flagcdn.com/w80/ar.png" },

  // ══════════════════ GRUPO K ══════════════════
  { group: "Grupo K", date: "17/06", time: "14:00", city: "Houston", homeTeam: "Portugal", homeFlag: "https://flagcdn.com/w80/pt.png", awayTeam: "R.D. Congo", awayFlag: "https://flagcdn.com/w80/cd.png" },
  { group: "Grupo K", date: "17/06", time: "23:00", city: "México", homeTeam: "Uzbekistán", homeFlag: "https://flagcdn.com/w80/uz.png", awayTeam: "Colombia", awayFlag: "https://flagcdn.com/w80/co.png" },
  { group: "Grupo K", date: "23/06", time: "14:00", city: "Houston", homeTeam: "Portugal", homeFlag: "https://flagcdn.com/w80/pt.png", awayTeam: "Uzbekistán", awayFlag: "https://flagcdn.com/w80/uz.png" },
  { group: "Grupo K", date: "23/06", time: "23:00", city: "Guadalajara", homeTeam: "Colombia", homeFlag: "https://flagcdn.com/w80/co.png", awayTeam: "R.D. Congo", awayFlag: "https://flagcdn.com/w80/cd.png" },
  { group: "Grupo K", date: "27/06", time: "20:30", city: "Atlanta", homeTeam: "R.D. Congo", homeFlag: "https://flagcdn.com/w80/cd.png", awayTeam: "Uzbekistán", awayFlag: "https://flagcdn.com/w80/uz.png" },
  { group: "Grupo K", date: "27/06", time: "20:30", city: "Miami", homeTeam: "Colombia", homeFlag: "https://flagcdn.com/w80/co.png", awayTeam: "Portugal", awayFlag: "https://flagcdn.com/w80/pt.png" },

  // ══════════════════ GRUPO L ══════════════════
  { group: "Grupo L", date: "17/06", time: "17:00", city: "Dallas", homeTeam: "Inglaterra", homeFlag: "https://flagcdn.com/w80/gb-eng.png", awayTeam: "Croacia", awayFlag: "https://flagcdn.com/w80/hr.png" },
  { group: "Grupo L", date: "17/06", time: "20:00", city: "Toronto", homeTeam: "Ghana", homeFlag: "https://flagcdn.com/w80/gh.png", awayTeam: "Panamá", awayFlag: "https://flagcdn.com/w80/pa.png" },
  { group: "Grupo L", date: "23/06", time: "17:00", city: "Boston", homeTeam: "Inglaterra", homeFlag: "https://flagcdn.com/w80/gb-eng.png", awayTeam: "Ghana", awayFlag: "https://flagcdn.com/w80/gh.png" },
  { group: "Grupo L", date: "23/06", time: "20:00", city: "Toronto", homeTeam: "Panamá", homeFlag: "https://flagcdn.com/w80/pa.png", awayTeam: "Croacia", awayFlag: "https://flagcdn.com/w80/hr.png" },
  { group: "Grupo L", date: "27/06", time: "18:00", city: "Filadelfia", homeTeam: "Croacia", homeFlag: "https://flagcdn.com/w80/hr.png", awayTeam: "Ghana", awayFlag: "https://flagcdn.com/w80/gh.png" },
  { group: "Grupo L", date: "27/06", time: "18:00", city: "New York", homeTeam: "Panamá", homeFlag: "https://flagcdn.com/w80/pa.png", awayTeam: "Inglaterra", awayFlag: "https://flagcdn.com/w80/gb-eng.png" },
];
