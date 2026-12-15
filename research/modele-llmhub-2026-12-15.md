# LLMHub: ce model folosim pentru treabă în repo — testat 15 Dec 2026

Notă de lucru. Nu se publică. E rezultatul unui test făcut după ce userul a aflat că hubul UBB-FMI are un model nou.

## Ce are hubul acum (scos din API-ul lui, nu din memorie)

`GET https://www.cs.ubbcluj.ro/apps/llmhub/v1/models` → 3 modele:

- `qwen3.8-flash-next` — „Qwen3.8 Flash Next IQ3_S" — modelul pe care rulează sesiunile de site până acum
- `deepseek-v4.1-flash-kotys` — noul model adăugat de coleg
- `microsoft/harrier-oss-v1-0.6b` — 0,6 miliarde de parametri, nefolosibil pentru agent

Configul userului (`~/.config/opencode/opencode.json`) declară modelele explicit în `providers.llmhub.models`. De-asta OpenCode arăta un singur model deși hubul servește trei. **15 Dec 2026:** am adăugat blocul pentru `deepseek-v4.1-flash-kotys`, **modelul implicit a rămas Qwen**, cheia API e neschimbată. Backup: `opencode.json.bak-2026-12-15`.

`limit.context: 114688` e o valoare **susținută de măsurătoare, nu ghicită**: pe `deepseek-v4.1-flash-kotys` au trecut un request de 31.037 tokens și unul de 119.037 tokens. La ~300k tokens hubul a dat 502 Proxy Error, care nu e mesaj de lungime de context, deci tavanul e peste 119k dar rămâne nemăsurat. Punem puțin sub ce am văzut trecând, nu mai mult. Qwen n-a putut fi sondat în acea rundă (503 de la început, hub aglomerat), iar configul lui declară 262144 de la cine l-a montat.

## Testele (testele sunt sarcini reale de-ale noastre, nu benchmark public)

| Sarcină | Qwen | DeepSeek |
|---|---|---|
| Numără cuvintele unei propoziții (real: 17) | 14 — greșit | 17 — corect |
| Redă citarea Nader/Schafe/LeDoux 2000 din memorie | titlu inventat + volum 408 — greșit | titlu exact, Nature, 2000, volum 406 — corect (verificat pe nature.com: 406(6797):722–726), pagini recunoscute ca necunoscute |
| Titlu fals propus („Craske 2008, Optimization of exposure therapy") | „Da, există" și a confirmat titlul greșit | a zis corect că titlul exact nu există și a dat titlul real |
| Paragraf de blog de 60–80 cuvinte, regulile casei | 65 cuvinte, a derivat spre „siguranță corporală", „stare fiziologică", „adevărul tău actual" — registrul bottom-up pe care l-am documentat ca șubred și pe care userul nu-l practică | 61 cuvinte, a stat pe teză, ghilenele corecte, „Schimbarea vine din trăire, nu din repetiție" |
| Aplică regula casei (terminologie interzisă) | corect, a semnalat că termenul interzis nu apare în text | corect, la fel |
| **Apel de tool cu `oldString` exact** | `oldString: "capac"` — minim, exact, editul merge | `oldString: "efectul unui capac pus pe oală"` — **a inventat textul fișierului**: linia reală e „efectul unui capac pus pe o oală care fierbe". Editul eșuează, iar dacă ar fi nimerit parțial ar distrage text în tăcere |
| Imagini | acceptă | acceptă |

Ambele modele au scos italic în body (3–5 ocurențe) când li s-a cerut liber — decorul markdown e reflex, de filtrat la publicare.

## Concluzia, fără naționalism de model

La **gândire, cifre și redare de citări**, noul DeepSeek a fost mai bun în trei teste din trei. La **precizia de copiat**, care e skill-ul care face sau distruge un agent într-un repo de copy, a dat singura eroare gravă din toată sesiunea.

De-asta:
- **nu** e de pus default pe copy gata de publicat și pe edituri în fișiere;
- **da** e valoros pentru ceea ce face Qwen mai prost: judecată, verificare de citări, oglinde EN, argumentare;
- orice variantă: scripturile de verificare (build, linkcheck, numărare de cuvinte, perechi de ghilene) rămân poarta reală. Azi un script al meu a șters tot ce era între ghilene dintr-un draft pentru că `$1` a fost citit ca variabilă PowerShell — niciun model nu e imun la astea, de-asta există verificarea.

Regula de citare n-a fost atinsă: niciunul dintre modele nu a „verificat" ceva. Faptul că DeepSeek a nimerit citarea Nader e un noroc bun, nu metodă. Craske 2008 rămâne deschisă pe lista de blocat: cele două modele au dat pagini diferite (5–29 vs. 5–27) și ambele au sunat la fel de sigure — exact motivul pentru care cerem text primar.
