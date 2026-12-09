// Psihoterapie (RO) — copia furnizata, aplicata ca atare; ton informal, catre cititor. Aprobată ca atare.
// Ilustrația este primul bloc (banda de sub titlu), afișată centrată, max 900 px, fara text afisat;
// fisierul este WebP real, 1600x830 (benzile negre taiate), fara text in imagine; width/height vin din bloc.
// Alegeri: fara italic (confirmat; pagina nu foloseste italic), a doua linie din lista REBT
// evita repetitia "transformarea", randul de inaintea tabelului pastreaza fraza aprobata, durata de 50 de minute
// este adaugata la inceputul sectiunii "Cum functioneaza o sedinta" (aprobata), iar prima coloana a tabelului este aldinata prin CSS (nu prin marcaj).
// Linkul catre articolul psiholog-sau-psihoterapeut: propozitie formulata de asistent, aprobata de user la 12 nov. 2026, ca paragraf separat
// dupa fraza despre CBT + REBT ( pozitie cat mai sus in continut, ca sa conteze si ca link intern si ca click).
// Linkul catre articolul emotii-intense-si-relatii-dificile: paragraf separat dupa lista din "Cum functioneaza o sedinta" (decis de user: pe aceasta
// pagina, nu in lista "Domenii de expertiza" de pe Home, unde ramane doar termenul "Tulburari de personalitate", fara link). Ancora = titlul articolului.
export const therapyRo = {
  title: 'Psihoterapie',
  blocks: [
    { t: 'img', src: '/assets/hero-illustration.webp', w: 1600, h: 830, alt: 'Ilustrație: figură în poziția luptătorului, palmele împreunate, lumină în formă de inimă în spate, rețea geometrică în stânga, valuri de lumină în dreapta.' },
    { t: 'h3', v: 'Instrumente validate științific pentru claritate mentală și reziliență' },
    { t: 'p', v: 'Când stresul, anxietatea sau autoîndoiala preiau controlul, simți adesea că evenimentele din exterior îți decid în totalitate liniștea interioară. Însă cheia libertății emoționale stă în modul în care procesăm și provocăm povestea pe care ne-o spunem în minte.' },
    { t: 'quote', v: '„Gândește-te la terapie ca la învățarea unui set nou de abilități. Nu doar vom discuta despre probleme; vom privi gândurile și credințele care îți alimentează reacțiile emoționale și vom exersa activ strategii, astfel încât, în timp, să devii propriul tău terapeut.”' },
    { t: 'h3', v: 'Ce putem lucra împreună' },
    { t: 'p', v: 'Terapia nu este un proces universal valabil și nu înseamnă să „repari” ceva ce ar fi defect în tine. Este un spațiu colaborativ în care explorăm cu blândețe tiparele care te blochează și construim instrumente practice care te ajută să te simți stabil, rezilient și împăcat.' },
    { t: 'p', v: 'În practica mea integrez **Terapia Cognitiv-Comportamentală (CBT)** și **Terapia Rațional-Emotivă și Comportamentală (REBT)** — două abordări active, bazate pe dovezi științifice.' },
    { t: 'p', v: 'Nu ești sigur de ce tip de ajutor cauți? Am scris un ghid scurt despre [diferența dintre psiholog și psihoterapeut](/blog/psiholog-sau-psihoterapeut/), în România: ce titluri sunt protejate prin lege și ce merită să întrebi înainte de prima ședință.' },
    { t: 'h4', v: '1. Terapia Cognitiv-Comportamentală (CBT): gânduri, emoții și comportament' },
    { t: 'p', v: 'Când trecem prin perioade dificile, nu se schimbă doar gândurile: se schimbă și comportamentul — ce eviți, ce amâni, ce repeți până la epuizare. CBT lucrează cu ambele, pentru că gândul și comportamentul se întrețin reciproc. Examinăm tiparele fără judecată și le lucrăm în concret.' },
    { t: 'p', v: 'Împreună:' },
    { t: 'ul', lead: true, v: [
      '**Rezolvăm emoțiile copleșitoare:** descompunem stresul, anxietatea sau tristețea complexe în bucăți gestionabile.',
      '**Identificăm tiparele care nu te ajută:** recunoaștem modurile subtile în care mintea ta sare la cel mai rău scenariu sau te blochează.',
      '**Lucrăm și cu comportamentul:** identificăm ce eviți și ce amâni, apoi urcăm treptat spre ce te oprește, ca dovada să vină din ce ai făcut, nu din ce ți-ai explicat.',
      '**Construim rutină, nu doar intenție:** aranjăm orele, locul și pașii mici, ca schimbarea să țină și în diminețile în care nu ai chef. O schimbare care depinde de dispoziție se oprește repede.'
    ] },
    { t: 'h4', v: '2. Terapia Rațional-Emotivă și Comportamentală (REBT): Redobândirea libertății emoționale' },
    { t: 'p', v: 'Așteptările interne rigide — acel „trebuie să nu eșuez” sau „lucrurile ar trebui să fie altfel” — duc de multe ori la epuizare. REBT te ajută să renunți la aceste cerințe nerealiste și să cultivi autocompasiunea.' },
    { t: 'p', v: 'Împreună lucrăm la:' },
    { t: 'ul', lead: true, v: [
      '**Eliberarea de autocritică:** trecerea de la „trebuie” rigide spre autoacceptare și flexibilitate emoțională.',
      '**Transformarea distresului:** anxietatea paralizantă sau frustrarea profundă devin emoții sănătoase, care îți permit să mergi mai departe.',
      '**Autoacceptare necondiționată:** descoperirea modului în care te poți prețui pe deplin, chiar și în momentele de incertitudine.'
    ] },
    { t: 'h3', v: 'Cum funcționează o ședință: Ce poți aștepta' },
    { t: 'p', v: 'Ședințele durează 50 de minute, în cabinet sau online.' },
    { t: 'p', v: 'Dacă ai experimentat până acum doar terapia clasică bazată pe discuții libere, prima ședință de CBT sau REBT poate părea puțin diferită. Un spațiu sigur și empatic rămâne baza, dar munca noastră este **activă, structurată și orientată spre rezultate**.' },
    { t: 'ol', lead: true, v: [
      '**Un parteneriat activ (colaborare adevărată)** — nu voi fi doar un ascultător tăcut. Eu aduc expertiza în instrumente psihologice și structură, iar tu aduci cunoașterea propriei tale experiențe. Lucrăm ca o echipă.',
      '**Puntea dintre gânduri și emoții** — examinăm capcanele de gândire automate și regulile ascunse care fac situațiile dificile să pară copleșitoare, testând dacă te mai ajută cu adevărat. Dacă vrei să vezi cum arată asta în practică, am descris pas cu pas [modelul ABC](/blog/cum-functioneaza-terapia-modelul-abc/) și [așa cum îl explic în ședință](/blog/modelul-abc-in-sedinta/).',
      '**Practica dincolo de cabinet (viața reală)** — schimbarea reală se întâmplă în viața de zi cu zi. La finalul fiecărei ședințe stabilim exerciții mici sau reflecții practice pentru săptămâna respectivă, construindu-ți autonomia.'
    ] },
    { t: 'p', v: 'Când aceleași tipare se repetă de ani de zile în relațiile care contează, nu mai este vorba despre un episod punctual. Am scris despre [emoții intense și tipare care se repetă în relații](/blog/emotii-intense-si-relatii-dificile/).' },
    { t: 'h3', v: 'Terapia clasică vs. CBT și REBT' },
    { t: 'p', v: 'Ca să ai o imagine mai clară a cum va fi munca noastră, iată cum se compară o abordare țintită, bazată pe dovezi, cu terapia clasică, deschisă:' },
    { t: 'table', head: ['Criteriu', 'Terapia clasică (prin discuții)', 'CBT și REBT'], rows: [
      ['Obiectiv principal', 'Explorare de sine și exprimare emoțională liberă.', 'Rezolvare funcțională de probleme și construire de abilități.'],
      ['Structura ședinței', 'Discuție condusă de tine, foarte fluidă.', 'Agendă structurată, verificare periodică și instrumente practice.'],
      ['Focalizare', 'Istoria personală și cauzele din trecut.', 'Factorii care mențin problema în prezent (aici și acum).'],
      ['Rezultat final', 'Cunoaștere de sine și înțelegere profundă.', 'Schimbare durabilă, reglare emoțională și autosuport pe termen lung.']
    ] },
    { t: 'h3', v: 'Formate oferite și servicii' },
    { t: 'p', v: 'Fiecare drum începe diferit, motiv pentru care ședințele sunt accesibile în formatul în care te simți cel mai confortabil:' },
    { t: 'ul', lead: true, v: [
      '**Terapie individuală** (adulți și adolescenți)',
      '**Terapie de cuplu**',
      '**Ședințe la cabinet:** într-un mediu liniștit, privat și primitor.',
      '**Ședințe online:** prin platformă video securizată, confidențială, din confortul casei tale.'
    ] }
  ]
};
