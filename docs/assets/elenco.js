/* Elenco di tutte le pagine pubblicate. Una riga per quiz/guida.
   materia: italiano | storia | geografia | matematica | scienze | arte | inglese | francese | musica | tecnologia | motoria | altro
   ordine:  la prima riga è la più recente (aggiungi in cima). Niente date.
   argomento: breve etichetta opzionale (es. "capitolo 3")
   data:    opzionale, solo se fornita (AAAA-MM-GG): mostra "verifica 12 nov"
   tipo:    "quiz" | "guida" | "quiz+guida"      domande: numero (solo per i quiz) */
window.MATERIE = [
  ["italiano","Italiano"],["storia","Storia"],["geografia","Geografia"],["matematica","Matematica"],
  ["scienze","Scienze"],["arte","Storia dell'arte"],["inglese","Inglese"],["francese","Francese"],["musica","Musica"],["tecnologia","Tecnologia"],["motoria","Educazione motoria"]
];
window.RIPASSO = [
  {file:"musica-rinascimento.html", titolo:"Il Rinascimento", materia:"musica", classe:"2ª", argomento:"dalle slide della lezione · le date · la musica a corte e il mecenatismo · le voci · liuto, viole e cornetto · messa, mottetto, canone · frottola, villanella, madrigale · la stampa musicale · Lutero e il Concilio di Trento · Palestrina e Gabrieli · 10 passi con verifica simulata", tipo:"guida"},
  {file:"matematica-frazioni-decimali.html", titolo:"Frazioni e numeri decimali (facilitato)", materia:"matematica", classe:"2ª", argomento:"versione facilitata · che cos'è una frazione · come si legge · più o meno di un intero · equivalenti · la frazione di un numero · somme con lo stesso denominatore · 1/10, 1/100, 1/1000 · dalla frazione al numero con la virgola e ritorno", tipo:"guida"},
  {file:"scienze-invertebrati.html", titolo:"Gli animali invertebrati", materia:"scienze", classe:"2ª", argomento:"unità B4 · tutto con i disegni · simmetria, invertebrati e vertebrati · l'albero dell'evoluzione · spugne · celenterati · vermi · molluschi · echinodermi · artropodi e insetti · 10 passi con verifica simulata", tipo:"guida"},
  {file:"matematica-triangoli.html", titolo:"I triangoli (facilitato)", materia:"matematica", classe:"2ª", argomento:"versione facilitata, un passo alla volta · vertici, lati, angoli e perimetro · equilatero, isoscele, scaleno · acutangolo, rettangolo, ottusangolo · la somma degli angoli 180° con esempi svolti · trova l'angolo che manca · il triangolo rettangolo · il triangolo isoscele · problemi tipici · linee, punti e criteri · 10 passi con verifica simulata", tipo:"guida"},
  {file:"inglese-verbi-irregolari.html", titolo:"Past simple: irregular verbs", materia:"inglese", classe:"2ª", argomento:"pagina tutta in inglese · i verbi irregolari di pagina 52 più bring, sleep, sing, give, tell, in famiglie di suono · negativa e domanda con did · frasi con l'audio, ascolti e dialoghi · interrogazione simulata con la voce dell'insegnante · 8 passi con verifica simulata", tipo:"guida"},
  {file:"inglese-directions.html", titolo:"Asking for and giving directions", materia:"inglese", classe:"2ª", argomento:"posti della città e negozi · preposizioni di luogo · go e turn · chiedere la strada · ascolti con domande (dialoghi, percorsi sulla carta) · role-play con registrazione · voci inglesi · 9 passi con verifica simulata", tipo:"guida"},
  {file:"motoria-mobilita.html", titolo:"La mobilità articolare", materia:"motoria", classe:"2ª", argomento:"che cos'è e da che cosa dipende · passiva e attiva · stretching statico, dinamico e PNF con fasi e tempi · regole di sicurezza, esercizi, muscoli e test · 14 passi con verifica simulata e verifica in stile classe", tipo:"guida"},
  {file:"tecnologia-metalli-plastica.html", titolo:"I metalli e le materie plastiche", materia:"tecnologia", classe:"2ª", argomento:"proprietà e leghe · rame, alluminio, acciaio e altoforno · polimeri, polistirolo, lavorazioni della plastica, riciclo e ambiente · 16 passi con verifica simulata e verifica in stile classe", tipo:"guida"},
  {file:"francese-unite5-famille.html", titolo:"Unité 5: la famiglia, gli animali, il carattere e le professioni", materia:"francese", classe:"2ª", argomento:"albero genealogico · femminile (bavard → bavarde) · aggettivi possessivi · pas de · faire · 12 passi con verifica simulata", tipo:"guida"},
  {file:"storia-europa-dei-re-stati-regionali.html", titolo:"L'Europa dei re e l'Italia degli Stati regionali", materia:"storia", classe:"2ª", argomento:"capitoli 14–15 · monarchie nazionali, guerra dei cent'anni, Spagna e Portogallo, imperi; signorie, Milano, Venezia, Firenze, Stato della Chiesa, Napoli, Carlo VIII · 12 passi con verifica simulata", tipo:"guida"},
  {file:"geografia-germania-svizzera-austria.html", titolo:"Germania, Svizzera e Austria", materia:"geografia", classe:"2ª", argomento:"territorio, clima, economia, città, storia e cultura dei tre paesi · 13 passi con verifica simulata", tipo:"guida"},
  {file:"inglese-unit2-was-were.html", titolo:"Unit 2: was / were, had, describing people", materia:"inglese", classe:"2ª", argomento:"passato di be e have · espressioni di tempo · aspetto e carattere · 15 passi con scrittura e verifica simulata", tipo:"guida"},
  {file:"arte-alto-medioevo.html", titolo:"L'arte dell'Alto Medioevo", materia:"arte", classe:"2ª", argomento:"paleocristiana · bizantina · longobarda · carolingia · 15 passi con esercizi sulle immagini", tipo:"guida"},
  {file:"italiano-pronomi.html", titolo:"I pronomi", materia:"italiano", classe:"2ª", argomento:"grammatica · 17 passi con esercizi interattivi e analisi morfologica", tipo:"guida"},
  {file:"inglese-describing-people.html", titolo:"Describing people", materia:"inglese", classe:"2ª", argomento:"orale · who's he, what's he like, what does he look like", tipo:"guida"},
  {file:"italiano-odissea.html", titolo:"L'Odissea", materia:"italiano", classe:"2ª", argomento:"epica · il poema, il viaggio, i personaggi, i temi", tipo:"quiz+guida", domande:31},
  {file:"geografia-germania.html", titolo:"La Germania", materia:"geografia", classe:"2ª", argomento:"territorio e città · fiabe dei Grimm · marchi tedeschi", tipo:"quiz+guida", domande:15},
  {file:"scienze-microrganismi.html", titolo:"I microrganismi", materia:"scienze", classe:"2ª", argomento:"unità B2", tipo:"quiz+guida", domande:29},
  {file:"inglese-episode-1-what-are-you-doing.html", titolo:"Episode 1 – What are you doing this afternoon?", materia:"inglese", classe:"2ª", tipo:"quiz"},
  {file:"musica-medioevo-in-musica.html", titolo:"Il Medioevo in musica", materia:"musica", classe:"2ª", tipo:"quiz+guida", domande:109},
  {file:"storia-comuni-papi-imperatori-peste.html", titolo:"Comuni, papi, imperatori e la peste", materia:"storia", classe:"2ª", argomento:"capitoli 12–13", tipo:"quiz+guida", domande:100}
];

