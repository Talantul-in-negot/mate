# Transcrierea caietului de matematică (clasa a VI-a) – ciornă pentru verificare

Sursa: 22 de poze din `Desktop\mate` (nu 23). Caietul are două părți: **algebră** (de la început) și **geometrie** (de la coadă, caiet răsturnat).
Marcaje: `[neclar]` = nu pot citi sigur · `⚠ în caiet` = ce scrie în caiet pare greșit matematic; **n-am corectat în text**, am pus corectura lângă el, ca să decizi tu.
Datele sunt cele citite în poze (luna e **09, 10, 11, 12**, anul 2026), nu 02/03.

Legendă poze (numerotate în ordinea fișierelor): P1…P22. P13 = copertă + pagina de început a geometriei (copertă sărită).

---

## 1. MULȚIMI (18.09 – 25.09.2026) — P1, P2, P3

**Mulțimea.** O mulțime este o grupare de obiecte, simboluri etc., bine precizate și distincte, numite *elementele mulțimii*.
- ℕ = {0; 1; 2; …} – mulțimea numerelor naturale
- ℕ* = {1; 2; 3; …} – mulțimea numerelor naturale nenule

**Relații între mulțimi (apartenența).** x ∈ M (x aparține mulțimii M); x ∉ M (x nu aparține mulțimii M).
Ex.: A = {1; 2; 5; 8} → 1 ∈ A, 5 ∈ A, 6 ∉ A, ∅ ∉ A *(în caiet: „∅ ∈ A”, vezi nelămuririle)*.
∅ – mulțimea vidă este mulțimea care nu are niciun element.

**Moduri de definire a mulțimilor**
1. Enunțând o proprietate comună a elementelor acelei mulțimi. Ex.: A = {x | x ∈ ℕ și 2x + 3 ≤ 18}. 2x + 3 ≤ 18 ⇒ 2x ≤ 15 ⇒ x ≤ 7,5 ⇒ x ∈ {0; 1; 2; 3; 4; 5; 6; 7}. B = {x | x cifră impară} = {1; 3; 5; 7; 9}.
2. Prin enumerarea tuturor elementelor între acolade. Ex.: A = {1; 2; 3; 4}, B = {0; 6; 8; 10}.
3. Prin enumerarea elementelor în interiorul unei linii curbe închise (diagrama Venn–Euler).

**Mulțimi finite, mulțimi infinite.** Finită = cunosc numărul de elemente (A = {1; 2; 3; 4}). Infinită = nu cunosc numărul de elemente (ℕ).
**Cardinalul** unei mulțimi este numărul elementelor ei: card M. Ex.: A = {1; 2; 3; 4}, card A = 4.

**Exercițiu de adevărat/fals (creion, cu a)–f)):**
a) 2 ∈ {x | x divide 16} – A · b) 7 ∈ {x | 2 ≤ x < 7} = {2; 3; …; 6} – F · c) 21 ∉ {x | x = 21c} = {210; 211; …; 219} – A *[neclar]* · d) 4² ∈ {x | 2³ < x < 2⁵}, adică 16 ∈ {x | 8 < x < 32} – A · e) 543 ∈ {x | x : 5} – F · f) 10³ ∉ {x | x nu se divide cu 10} – F *[neclar, vezi nelămuririle]*.

### Egalitatea și incluziunea (18.09)
A = B dacă sunt formate din aceleași elemente; A ≠ B în caz contrar.
Ex.: A = {2; 3; 5}; B = {x ∈ ℕ | 1 ≤ x ≤ 6} = {1; 2; 3; 4; 5; 6}; C = {1; 2; 3; 4; 5; 6}. Rezultă B = C, A ≠ B, C ≠ A.
**Incluziunea.** Mulțimea A este inclusă în mulțimea B, A ⊂ B, dacă orice element al mulțimii A se află în mulțimea B. Ex.: A = {a; b; c; e}, B = {a; b; c; d; e; f}: A ⊂ B, B ⊄ A.
Observații: 1. ∅ ⊂ M (mulțimea vidă e inclusă în orice mulțime). 2. A ⊂ A. 3. A ⊂ B și B ⊂ A ⇒ A = B. 4. A ⊂ B și B ⊂ C ⇒ A ⊂ C (tranzitivitate).
**Submulțimi.** Dacă A ⊂ B, se spune că A este submulțimea lui B. Ex.: M = {1; 2; 3; 5; 8}; A = {1; 2}; B = {1; 2; 3; 8}; A ⊂ M, B ⊂ M. Numărul submulțimilor: 2^card M = 2⁵ = 32.
Obs.: 1. ∅ este submulțimea oricărei mulțimi. 2. Numărul submulțimilor lui A este 2^card A. 3. Mulțimea submulțimilor (părților) lui A se notează 𝒫(A).
Tema: 6, 7, 11 / 9–10 (culegere); 1, 2, 3 / 14 (culegere).

### Exerciții (25.09) 
4/14: a) A b) A c) A d) F e) A f) A g) A.
5/14: A = {2; 4; 6; 8} ⇒ card A = 4; 2⁴ = 16 ⇒ numărul submulțimilor mulțimii A = 16.
6/14: {3m + 1; n + 4} = {6; 7}: 3m + 1 = 6 ⇒ 3m = 5, n = 5/3 *(în caiet „n = 5/3 ∈ ℕ” ⚠, ar trebui ∉ ℕ)*; cazuri: I. m = 0 ⇒ {1; 4} F · II. n = 1 ⇒ {4; 5} · III. n = 2 ⇒ {7; 6} = {6; 7} ✓, deci n = 2 *[neclar în ultimul rând]*.
7/14: enumerări de submulțimi (a–f), pe mulțimi date în manual *[enunțurile nu se văd; le păstrez doar ca ilustrații]*.
8/14: P = {17; 18; 19; 20; 21; 22; 23; 24; 25; 26}, „P conține 6 nr. pare” ⚠ în caiet (sunt 5 numere pare: 18, 20, 22, 24, 26).

### Operații cu mulțimi
- **Reuniunea** a două mulțimi A și B, notată A ∪ B, este formată din toate elementele celor două mulțimi, comune și necomune, luate o singură dată. A = {1; 2; 3; 4}, B = {1; 5; 3; 8} ⇒ A ∪ B = {1; 2; 3; 4; 5; 8}.
- **Intersecția**, A ∩ B, este formată din elementele comune ale mulțimilor. A ∩ B = {1; 3}.
- **Diferența**, A \ B (sau A − B), este formată din elementele mulțimii A care nu aparțin lui B. A \ B = {2; 4}; B \ A = {5; 8}.
**Proprietăți:** 1. Asociativitatea: (A ∪ B) ∪ C = A ∪ (B ∪ C); (A ∩ B) ∩ C = A ∩ (B ∩ C). 2. Comutativitatea: A ∪ B = B ∪ A. 3. Distributivitatea: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C); A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C). 4. **Principiul includerii și excluderii:** card(A ∪ B) = card A + card B − card(A ∩ B).
Simboluri: ∈ aparține · ⊂ inclus · ∪ reuniune · ∩ intersecție · \ diferență.
Observații: 1. A \ B ≠ B \ A. 2. „A ∪ B = (A \ B) ∪ (A ∪ B) ∪ (B \ A)” ⚠ în caiet (corect: A ∪ B = (A \ B) ∪ **(A ∩ B)** ∪ (B \ A)).
**Partiții.** Fie A o mulțime nevidă. Un sistem A₁, A₂, A₃, …, Aₘ de submulțimi nevide, disjuncte două câte două, ale mulțimii A, astfel încât A₁ ∪ A₂ ∪ … ∪ Aₘ = A, se numește partiție a mulțimii A.
Tema pe vineri: T₁, T₂ / pag. 17; 1, 2 / pag. 22 (culegere); fișă de lectură portofoliu pag. 19–20.

---

## 2. DIVIZIBILITATEA NUMERELOR NATURALE (13.10 – 03.11.2026) — P4–P8

### 13.10 – Exerciții și probleme
Numărul **a** este divizibil (se divide) cu numărul natural **b**, dacă există un număr natural **c** astfel încât a = b · c. „a : b” se citește „a se divide cu b” sau „a este multiplul lui b”. „b | a” se citește „b divide a” sau „b este un divizor al lui a”.
Fie a ≥ 2 un număr natural. Numerele 1 și a se numesc **divizori improprii** ai lui a. Ceilalți divizori (dacă există) se numesc **divizori proprii**.
D_n – mulțimea divizorilor unui număr este o mulțime finită. M_n – mulțimea multiplilor unui număr natural este o mulțime *[în caiet: „finită” ⚠ – mulțimea multiplilor este infinită]*.
Un număr natural care are divizori pe 1 și pe el însuși se numește **număr prim**. Un număr natural mai mare decât 1 care are cel puțin trei divizori se numește **număr compus**.
Ex.: 24 : 2; 25 ∤ 10; 2 | 14; 5 ∤ 25 *[ultimul neclar]*.
Mulțimi de numere: ℚ – numere raționale {2 = 2/1; 17/2; 0,(3)}; ℕ = {0, 1, 2, …}; ℕ* = {1, 2, 3, 4, …}.
Exerciții 16/47, 17/47 (a–d): a) D₁₅ = {1; 3; 5; 15} ⇒ n + 3 ∈ {1; 3; 5; 15} ⇒ n ∈ {1−3; 0; 2; 12}; 1 − 3 ∉ ℕ ⇒ n ∈ {0; 2; 12}. b) 2n − 7 ∈ {1; 91} ⇒ 2n ∈ {8; 98} ⇒ n ∈ {4; 49}. c) 3n + 1 ∈ D_propriu(144) *[calculul de la c) nu se citește sigur]* ⇒ n ∈ {1} *[neclar]*.
17/47: a) a = nr. prim, x = nr. par, a + x = 144 ⇒ 144 = par + par sau impar + impar ⇒ a impar sau a = 2 ⇒ x = 142 *[în caiet „102”, neclar]*; b) x + y = 99, x, y prime ⇒ x = 97, y = 2; c) x − y = 95 ⇒ y = 2, x = 97; d) x · y = 65, x, y prime ⇒ 13 · 5.

### Descompunerea în produs de puteri de numere prime
**Teorema fundamentală a aritmeticii.** Orice număr natural compus se poate scrie ca produs de puteri de numere prime. **Numărul divizorilor** naturali ai unui număr natural compus este egal cu produsul succesorilor exponenților puterilor din descompunere: dacă n = p₁^a₁ · p₂^a₂ · … · p_k^a_k, atunci D(n) = (a₁ + 1)(a₂ + 1)…(a_k + 1).
Numere prime: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, …
Ex.: 32 = 2⁵; 160 = 2⁵ · 5; 296 = 2³ · 37; 800 = 2⁵ · 5² ⇒ D(800) = (5 + 1)(2 + 1) = 6 · 3 = 18; 765 = 3² · 5 · 17; 84 = 2² · 3 · 7; 12 = 2² · 3; 36 *[scris „46”]* = 3² · 2²; 30 = 5 · 2 · 3² ⚠ în caiet (corect: 30 = 2 · 3 · 5).
Tema: 1, 2, 3, 4 / 25 manual; Minitest pg. 25 manual; 1–7 / 27 manual, pe marți.

### 20.10 – Exerciții și probleme
Minitest (1–6 / 28, 1/25…6/25): A = {2; 23; 8+3 = 11; 8+6 = 14; 123} *[parțial neclar]* R: B; 42 = 3 · 2 · 7 *[în caiet exponenți 3², 2², ⚠]*; 2 · 7 · 3³ = 14 · 27 = 378, R: A; x; x + 11 = nr. prim ⇒ x = 2 *[neclar]*; numere aa (cu 4 divizori): aa = 11 ⇒ D₁₁ = {1; 11} F; aa = 22 ⇒ D₂₂ = {1; 2; 11; 22} …; I. aa = 33 …, II. aa = 88 F, III. D₇₇ = {1; 7; 11; 77}, R: C; a, b, c prime, b + c = 5, a · (b + c) = 25 ⇒ 5 · 5 = 25.

### Divizori comuni. Cel mai mare divizor comun (c.m.m.d.c.)
**Def.** Numărul natural d este cel mai mare divizor comun al numerelor naturale a și b, nu ambele nule, dacă satisface simultan condițiile: a) d divide pe a și d divide pe b; b) d este divizibil cu orice divizor comun al numerelor a și b.
Ex.: D₁₂ = {1; 2; 3; 4; 6; 12}; D₃₆ = {1; 2; 3; 4; 6; 9; 12; 18; 36}; c.m.m.d.c. = 12 (12, 36) = 12.
Observații: 1. Cel mai mare divizor comun al numerelor a și a ∈ ℕ* este a. 2. Dacă a, b ∈ ℕ* a.î. a | b, atunci (a, b) = a. 3. Mulțimea divizorilor comuni ai mai multor numere date coincide cu mulțimea divizorilor celui mai mare divizor comun al acestora.
**Algoritm:** I. Descompun numerele în produs de factori primi. II. c.m.m.d.c. este produsul factorilor primi comuni, luați o singură dată, cu exponentul cel mai mic. Ex.: 336 = 2⁴ · 3 · 7; 360 = 3² · 2³ · 5; (336, 360) = 2³ · 3 = 8 · 3 = 24.
Două numere sunt **prime între ele** dacă c.m.m.d.c. al lor este 1. Ex.: 24 = 2³ · 3; 25 = 5²; (24, 25) = 1.
2/53 (culegere): a) (12, 28) = 2² = 4; b) (10, 14) = 2; c) (15, 35) = 5; d) (42, 36) = 3 ⚠ în caiet (corect 6); e) (16, 36) = 4; f) (100, 80) = *[necompletat]*; g) (14, 49) = 7; h) (42, 21) = 7 ⚠ în caiet (corect 21); i) (35, 6) = 1.
3/52, 10/173: a) (16, 24, 20) = 8 ⚠ în caiet (corect 4); b) (120, 180, 240) = 8 ⚠ în caiet (corect 60).
Tema: 2, 3, 4, 5, 6, 8, 10, 11 / 53–54 culegere (+ de învățat pătratele perfecte 1–30).

### 22.10 – Cel mai mic multiplu comun [a, b] (c.m.m.m.c.)
Pentru a găsi c.m.m.m.c. al numerelor, procedăm astfel: descompunem numerele în factori primi; alegem toate bazele, scrise o singură dată, cu exponentul cel mai mare; le înmulțim.
Ex.: [24, 20, 40]: 24 = 2³ · 3; 20 = 2² · 5; 40 = 2³ · 5 ⇒ 2³ · 3 · 5 = 120. [72, 90]: 72 = 2³ · 3²; 90 = 2 · 5 · 3². [36, 48, 60]: 36 = 2² · 3²; 48 = 2⁴ · 3; 60 = 2² · 3 · 5 ⇒ 2⁴ · 3² · 5 = 360 ⚠ în caiet (corect: 720). [44, 121, 132] = 2³ · 11² · 3 = 1452 ⚠ exponentul (corect 2², iar 1452 e bun). [75, 125, 150] = 5³ · 3 · 2 = 750. a = 2³ · 3² · 5; b = 2² · 3 · 7; c = 2³ × 3^? · 11 *[exponentul lui 3 neclar]*; (a, b, c) = 2² · 3 = 12; [a, b, c] = 2³ · 3³ · 5 · 7 · 11 = „138960” *[neclar; cu 3³ ar fi 83160]*.
**21.10 (desen):** b₁ = bisectoarea ∢ABC, b₂ = bisectoarea ∢DBE; b₁ ∥ b₂, deoarece a ∥ b, iar a intersectat cu dreapta c … *[figură parțial lizibilă]*.

### 23.10 – Exerciții și probleme
(144, 192, 432) = 2⁴ · 3 = 48; [144, 192, 432] = 2⁶ · 3³ = 64 · 27 = 1728; (135, 180, 225) = 5 · 3² = 45; [135, 180, 225] = 5² · 3³ · 2² = 2700.
**Aflarea a două numere când cunoaștem suma lor și c.m.m.d.c. al lor.** a + b = 192, (a, b) = 24. (a, b) = 24 ⇒ a = 24 · x, b = 24 · y, (x, y) = 1 ⇒ 24x + 24y = 192 |: 24 ⇒ x + y = 8; perechile (2, 6) și (4, 4) se elimină (nu sunt prime între ele). x = 1, y = 7 ⇒ a = 24, b = 168; x = 3, y = 5 ⇒ a = 72, b = 120. S = {(24, 168), (168, 24), (72, 120), (120, 72)}.
a + b = 360, (a, b) = 30 ⇒ x + y = 12 ⇒ S = {(30, 330), (330, 30), (150, 210), (210, 150)}. a + b = 450, (a, b) = 45 ⇒ x + y = 10 ⇒ S = {(45, 405), (405, 45), (135, 315), (315, 135)}.
Tema: 2, 4, 5 / 58 culegere; 1–8, T₁ / 65 culegere.

### 03.11 – Exerciții: a · b = (a, b) · [a, b]
6/58: a) (6, 4, 2) = 2; b) (49, 63, 70) = 7; c) (8, 9, 18) = 1; d) (24, 60, 84) = 2² = 4; e) (5, 10, 45) = 5; f) (18, 45, 54) = 3² = 9; g) (44, 121, 132) = 11; h) (16, 24, 72) = 2³ = 8.
7/58: a) (6, 12, 8) = 2 *[scris „3”]* , [6, 12, 8] = 2³ · 3 = 24 *[(6, 12, 8) = 2, nu 3 ⚠]*; b) (4, 8, 6) = 2, [4, 8, 6] = 24; c) (10, 20, 6) = 2, [10, 20, 6] = 60; d) (10, 50, 15) = 5, [10, 50, 15] = 150.

---

## 3. RAPOARTE ȘI PROCENTE (17.11 – 24.11.2026) — P9, P10, P11

### 17.11 – Rapoarte
Prin **raportul** numerelor raționale pozitive (ℚ₊) a și b, cu b ≠ 0, se înțelege numărul rațional a : b, notat a/b. a și b sunt **termenii** raportului. **Valoarea raportului** a/b este numărul c din relația c = a : b.
Exemple de rapoarte utilizate în practică: 1. **Raportul procentual** este un raport de forma p/100, care se notează cu p%. 2. **Scara unei hărți** – raportul dintre distanța pe hartă și distanța pe teren. 3. **Concentrația unei soluții** – raportul dintre masa substanței care se dizolvă și masa soluției. 4. **Titlul unui aliaj** – raportul dintre masa metalului prețios și masa aliajului.
Exerciții 1/81–5/81: 3/81: 30 · 1/3 = 10 elevi participă la olimpiadă; 30 − 10 = 20 elevi nu participă. 5/81: 72/140 = 36/70 = 18/35 = 0,51428… *(cu calcul alăturat)*. 6/81–13/81: răspunsuri scurte *[majoritatea în creion, neclare, nu le transcriu]*.
Tema: 11–43 culegere (pe marți).

### 24.11 – Procente
**Raportul procentual** este un raport de forma p/100, notat p% (unde p ≥ 0). În limbajul uzual, când spunem că p% din x este egal cu y, înțelegem că p/100 · x = y. În această relație: p% = raportul procentual; x (ceea ce se scrie după cuvântul „din”) = întregul; y = partea corespunzătoare din întreg.
Trei tipuri de aplicații: 
1. **Determinarea raportului procentual** (se cunosc x și y, se cere p%): p% din x = y ⇒ p = y/x · 100.
2. **Determinarea unui procent p% dintr-un număr dat** (se cunosc p% și x, se cere y): p% din x = p/100 · x.
3. **Determinarea unui număr când se știe un procent din el** (se știu p% și y, se cere x): p/100 · x = y ⇒ x = y · 100/p.
**Creșteri și scăderi cu p%.** Dacă x crește cu p%, atunci x' = x + p/100 · x = (1 + p/100) x = (100 + p)% · x. Dacă x scade cu p%, atunci x' = x − p/100 · x = (100 − p)% · x.
Ex.: 600 lei și se scumpește cu 30%. I. 100% + 30% = 130%; 130% din 600 = 130/100 · 600 = 13 · 6… = 780 lei noul preț. II. 600 + 30/100 · 600 = 600 + 180 = 780 *(varianta mai simplă)*. Ex.: 900 lei telefon, se reduce cu 20%. I. 100% − 20% = 80%; 80% din 900 = 720 lei. II. 900 − 20% · 900 = 900 − 180 = 720 lei.
Obs.: În practică se folosește și un alt raport, scris sub forma n‰, care se citește „n la mie”. Prin n‰ dintr-o cantitate se înțelege n/1000 din acea cantitate.
Exerciții: 4/87 *(sic „5/87”)*: a) 5% din 400 = 20; b) 10% din 2500 = 250; c) 25% · 1600 = 400 *[enunț neclar]*; d) 45% din 1800 = 810. 7/87: a) 5% · 40% · 600 = 12; b) 75% · 32% · 50 = 12. 8/fișă: 4500 − 10% · 4500 = 4050; 4050 + 10% · 4050 = 4455 ✓. 9/fișă: 25 elevi; fete = 100% − 40% = 60% ⇒ f = 25 − 40/100 · 25 = 15 fete. 10/fișă: a) 8500 · 30/100 = 2550 *[b) neclar, în creion]*. 11/fișă: b) 20% · 8500 = 1700; 1700/8500 = 1/5 = 20%; R: 20%; 270/330 = 9/11.
Tema: 1–4, 6, 7, 9 / pg. 87–88 culegere.

---

## 4. PROPORȚII (04.12 – 08.12.2026) — P11, P12

### 04.12 – Proporții
**Def.** Egalitatea a două rapoarte se numește **proporție**. Dacă rapoartele a/b și c/d au aceeași valoare, ele formează proporția a/b = c/d, iar numerele a, b, c, d se numesc termenii proporției. Termenii a și d se numesc **extremi**, iar b și c se numesc **mezi**.
**Proprietatea fundamentală:** a/b = c/d ⇔ a · d = b · c; b, d ≠ 0.
Ex.: 23/24 ? 11/8 și 20/28 ? 5/7: 23/24 = 11/8 ⇒ proporție *[calcul neclar]*; 20/28 = 5/7; 15/20 = 3/4 ⇒ nu face proporție cu niciunul dintre ei *[concluzie transcrisă din caiet, nu o pot verifica integral]*.
Tema: 1–12 / pg. 93 culegere. „Joi facem Mate. Test vineri.” *(însemnare pe margine)*

### 08.12 – Exerciții
2/5 = 9/x ⇒ 2x = 5 · 9 ⇒ x = 45 : 2 = 22,5. 
Exerciții din 14/94 (a–j) cu ecuații de tipul 10 · 3 = x; 5x = 3 · 2 ⇒ x = 1,2; … 0,2(3) etc. *[mai multe calcule în creion, neclare, ex. d, f, g, h, i, j]*. 
16/94: a) (2x + 1) · 8 = 5 · 7 ⇒ 16x + 8 = 35 ⇒ x = 27/16; b) 15x + 10 = 4 · 12,5 − 10 = 50 ⇒ 15x = 40 ⇒ x = 8/3; c) 4x − 10 = 45,5 ⇒ 4x = 55,5 ⇒ x = 13,875; d) 9x − 3 = 2 ⇒ x = 5 : 9 = 0,(5); e) 10x + 2,5 = 4 ⇒ x = 0,15; f) 1,8 + 6x = 4 ⇒ x = 0,3(6) *[scris „0,3(0)” neclar]*; g) 12 + 6x = 7x − 7 ⇒ x = 19; h) 16x + 200 = 24x + 24 ⇒ 176 = 8x ⇒ x = 22; i) 38,4x − 12,8 = 35x + 28 ⇒ 3,4x = 15,2 ⇒ x = 4,4 *[16/…, neclar]*.
Tema: 6, 8, 9, 11 / 43 manual; Minitest / 43; 3, 4, 5 / 54 manual.

### 08.12 – Proporții derivate. Șiruri de rapoarte egale
a/b = c/d; a, d → extremi; b, c → mezi.
**1. Proporții derivate cu aceiași termeni:** a) a/b = c/d ⇔ d/b = c/a (inversarea extremilor); b) a/b = c/d ⇔ a/c = b/d (inversarea mezilor); c) a/b = c/d ⇔ b/a = d/c (inversarea rapoartelor).
**2. Proporții derivate cu alți termeni:** a/b = c/d ⇒ a/b = c/d = (a + c)/(b + d); a/b = c/d ⇒ a/b = c/d = (c − a)/(d − b), d ≠ b. Ex.: 2/4 = 6/12 ⇒ 2/4 = (2 + 6)/(4 + 12) = 8/16 ⇒ 2 · 16 = 4 · 8, 32 = 32.
Alte proporții derivate: a/b = c/d ⇒ a/(a + b) = c/(c + d); (a + b)/b = (c + d)/d; (a − b)/b = (c − d)/d; a/b = nc/md *[neclar]*; (k·a)/(m·a + n·b) = (k·c)/(m·c + n·d), k, m, n ∈ ℚ₊, m·a + n·b ≠ 0.
**Șir de rapoarte egale:** mai multe rapoarte care au aceeași valoare formează un șir de rapoarte egale: a₁/b₁ = a₂/b₂ = … = aₙ/bₙ.
Proprietatea 1: = (a₁ + a₂ + … + aₙ)/(b₁ + b₂ + … + bₙ), b₁ + … + bₙ ≠ 0. Ex.: 3/7 = 6/14 = 30/70 = (3 + 6 + 30)/(7 + 14 + 70).
Proprietatea 2: = (a₁k₁ + a₂k₂ + … + aₙkₙ)/(b₁k₁ + b₂k₂ + … + bₙkₙ).
Exerciții 19/101: a) x/2 = y/11 = z/7 și x + y + z = 80 ⇒ 80/20 = 4 ⇒ x = 8, y = 44, z = 28; b) x/6 = y/7 = z/8, x + y + z = 20 ⇒ 20/21?… *[în caiet: „6 + 7 + 8”, rezultat 20/5 = 4 ⚠; corect 20/21]* ⇒ x = 24, y = 28, z = 32 *(valori scrise în caiet, se potrivesc cu 4, nu cu 20/21)*; c) x/5 = y/3 = z/7, x + 2y − z = 192 ⇒ 192/(5 + 6 − 7) = 192/4 = 48 ⇒ x = 240, y = 144, z = 336.

---

## 5. GEOMETRIE: UNGHIURI (15.09 – 09.10.2026) — P13–P16

### 15.09 – Unghiul. Clasificare
**Def.** Două unghiuri proprii cu laturile unei semidrepte opuse cu laturile celuilalt se numesc **unghiuri opuse la vârf**. ∢AOB ≡ ∢COD; ∢AOC ≡ ∢BOC *[în caiet; perechea corectă ar fi ∢AOC ≡ ∢BOD]*.
**Teoremă:** Unghiurile opuse la vârf sunt congruente.
**Unghiuri în jurul unui punct.** Def.: Trei sau mai multe unghiuri care îndeplinesc condițiile: au vârf comun; interioare disjuncte, două câte două (adică sunt separate și nu se suprapun); orice punct al planului se află pe o latură sau în interiorul unui unghi – se numesc unghiuri în jurul unui punct.
**Teoremă:** Suma măsurilor unghiurilor în jurul unui punct este de 360°. ∢AOB + ∢BOC + ∢COD + ∢DOE + ∢EOF + ∢FOA = 360°. ∩ – intersecție (elemente comune); ∅ – mulțimea vidă.
Exerciții (adevărat/fals): 1/153: a) A b) A c) A d) A. 2/125: ∢AOB, ∢BOC, ∢COA sunt trei unghiuri în jurul punctului O; b) R: O; (OB); ∅ c) R: ∅; O; (CO).

### 16.09 – Exerciții
10/153: AB ∩ CD = {O}; ∢AOB + ∢COD = 160°, ∢AOB ≡ ∢COD ⇒ ∢AOB = 160 : 2 = 80°; ∢BOC = 180° − 80° = 100°.
11/153: ∢AOD − ∢AOB = 80° ⇒ ∢AOD = 80° + ∢AOB; ∢AOB + ∢AOD = 180° ⇒ 2∢AOB = 100° ⇒ ∢AOB = 50°; ∢AOB = ∢DOC (opuse la vârf); ∢AOD = ∢BOC = 130° (opuse la vârf).
Tema pe marți: 1–6 / pg. 125 manual; 1–7 / 132 manual; Pt ++: (8–12) / pg. 132.

### 22.09 – Exerciții
10/149: AD ∩ CE = {B}, ∢DBE = 60°: a) ∢ABC = (3x)°, x = ? ∢ABC ≡ ∢DBE (opuse la vârf) ⇒ 3x = 60 ⇒ x = 20°. b) ∢ABC = (2x − 14)° ⇒ 2x = 60 + 14 ⇒ x = 37°; 4x − 3 = 37 · 4 − 3 = 145. c) ∢ABC = (2x + 14)° ⇒ 2x = 60 − 14 ⇒ x = 23°.
9/149: {O} = AB ∩ CD, ∢AOD = (3x − 18)°, ∢BOC = 120° ⇒ ∢AOD = 120° (opuse la vârf) ⇒ 3x = 138° ⇒ x = 46°.
8/149: a ∥ b; a) ∢1 ≡ ∢5 (∢3 ≡ ∢1 opuse la vârf ⇒ ∢1 ≡ ∢5); b) ∢1 ≡ ∢7 *(∢1 ≡ ∢3 ≡ ∢5, ∢5 ≡ ∢7 opuse la vârf)*.
**Unghiuri complementare / suplimentare.** **Def.** Două unghiuri care au suma măsurilor egală cu **90°** *[în poză cifra e ambiguă, citesc „80”/„90”; suma corectă este 90° – confirmă]* se numesc **unghiuri complementare**. Fiecare dintre cele două unghiuri este complementul celuilalt. ∢BOA + ∢AOC = ∢AOC = 90° *[sic]*.
Obs.: 1. Complementul unui unghi cu măsura egală cu x este un unghi de măsura 90° − x. 2. Dacă două unghiuri complementare sunt congruente, atunci măsura fiecăruia este egală cu 45°.
**Def.** Două unghiuri care au suma măsurilor egală cu 180° se numesc **unghiuri suplementare**. ∢AOB + ∢BOC = 180° = ∢AOC. Obs.: 1. Suplementul unui unghi cu măsura x este un unghi de măsura 180° − x. 2. Dacă două unghiuri suplementare sunt congruente, atunci măsura fiecăruia este 90°.
**Bisectoarea** unui unghi este semidreapta care împarte unghiul în două unghiuri congruente: OD – bisectoarea ∢AOB ⇒ ∢AOD ≡ ∢DOB. **Obs.:** Bisectoarele a două unghiuri adiacente suplementare formează un unghi drept: ∢AOB + ∢AOC = 180°; OD bisectoarea ∢AOB, OE bisectoarea ∢AOC ⇒ ∢DOE = 90°.
Tema pe mâine: 1, 2, 4, 6, 7 / 156 culegere.

### 23.09 – Exerciții
9/156: ∢AOB = 32°, ∢COD = 81°, ∢DOE = 45°: 90° − 32° = 58° complementul ∢AOB; 90° − 81° = 9° complementul ∢COD; 90° − 45° = 45°. R: complementul ∢COD este 9° < 20°.
10/156: ∢AOB = 17°, ∢COD = 73°: 90° − 17° = 73°; 90° − 73° = 17°; 73° − 17° = 56°; R: 56°.
12/156: ∢COD = 2x, complementul ∢COD = x ⇒ 3x = 90° ⇒ x = 30° ⇒ ∢COD = 60°. 13/156: ∢COD = 8x, suplementul ∢COD = x ⇒ 9x = 180° ⇒ x = 20° ⇒ ∢COD = 160°. 14/156: ∢AOC = 180°, B ∈ AC, D, E ∈ ∢AOB, ∢BOC, ∢AOD ≡ ∢BOD, ∢EOB ≡ ∢EOC ⇒ ∢DOE = 90°.
Din test (finalul exercițiilor): 9. x + 80° + 95° + 110° = 360° ⇒ x = 75°; R: al patrulea ∢ are 85° *[⚠ calculul dă 75°; în caiet concluzia „85°” nu se potrivește]*. 10. x + y = 90°, y = x + 30° ⇒ x = 30°, y = 60°.

### 09.10 – Verificare test
15. ∢DOC = 66°, ∢DOF = 110°, ∢AOF este drept ⇒ ∢AOF = 90°; OE bisectoarea ∢DOF; [OB semidreapta opusă [OE ⇒ ∢EOB = 180°. ∢AOC = 360° − (90° + 110° + 66°) = 360° − 266° = 94°; ∢EOF = 55°; ∢COB = 180° − (∢EOD + ∢DOC) = 180° − (55° + 66°) = 59°; ∢AOB = 180° − (∢EOF + ∢FOA) = 180° − (55° + 90°) = 35°; ∢DOB = ∢DOC + ∢COB = 66° + 59° = 125°. *(în caiet apare și „121”, probabil scris greșit pentru 121 = 55 + 66 ✓)*.
Tema: 3–15 / pg. 46–47 culegere. Program: Marți – Algebră; Miercuri + Vineri – Geometrie.

---

## 6. DREPTE PARALELE (14.10.2026) — P16, P17

**Unghiuri determinate de două drepte cu o secantă.** O dreaptă care intersectează două drepte distincte oarecare în puncte diferite se numește **secantă**. a ∩ d = {M}, b ∩ d = {N}. Unghiuri interioare: 4, 3, 5, 6. Unghiuri exterioare: 1, 2, 7, 8. Față de secanta d: 1, 4, 5, 8 (de o parte); 2, 3, 6, 7 (de cealaltă parte a secantei d).
Denumiri: **alterne interne:** ∢4 și ∢6; ∢3 și ∢5 · **alterne externe:** ∢1 și ∢7; ∢2 și ∢8 · **corespondente:** ∢1 și ∢5; ∢2 și ∢6; ∢4 și ∢8; ∢3 și ∢7 · **interne de aceeași parte a secantei:** ∢4 și ∢5; ∢3 și ∢6 · **externe de aceeași parte a secantei:** ∢1 și ∢8; ∢2 și ∢7.
**Def.** Două drepte coplanare care nu au niciun punct comun se numesc **drepte paralele**: a ∥ b se citește „a paralelă cu b”; a ∩ b = ∅.
**Criterii de paralelism** (teorema de existență a dreptelor paralele; condiție suficientă):
- Teorema 1: Dacă două drepte determină cu o secantă unghiuri alterne interne congruente, atunci dreptele sunt paralele (∢3 ≡ ∢5, ∢4 ≡ ∢6 ⇒ a ∥ b, d secantă).
- Teorema 2: … o pereche de unghiuri alterne externe congruente ⇒ paralele (∢1 ≡ ∢7; ∢2 ≡ ∢8).
- Teorema 3: … o pereche de unghiuri corespondente congruente ⇒ paralele (∢1 ≡ ∢5; ∢2 ≡ ∢6; ∢4 ≡ ∢8; ∢3 ≡ ∢7).
- Teorema 4: … o pereche de unghiuri interne de aceeași parte a secantei suplementare ⇒ paralele (∢4 + ∢5 = 180°; ∢3 + ∢6 = 180°; în caiet „∢3 + ∢7”).
- Teorema 5: … o pereche de unghiuri externe de aceeași parte a secantei suplementare ⇒ paralele.
**Axioma paralelelor (axioma lui Euclid).** Printr-un punct exterior unei drepte trece o singură dreaptă paralelă cu acea dreaptă. E ∉ d, E ∈ f, d ∥ f.
**Tranzitivitatea relației de paralelism.** Două drepte distincte, paralele cu o a treia dreaptă, sunt paralele: a ≠ b, a ∥ c, b ∥ c ⇒ a ∥ b ∥ c.
Tema pe vineri: 1, 2, 3 / 172 culegere; 5–9 / 173.

---

## 7. DREPTE PERPENDICULARE. MEDIATOAREA. SIMETRIA (13.11 – 20.11.2026) — P18–P20

### 13.11 – Drepte perpendiculare
**Def.** Două drepte concurente ce formează un unghi cu măsura de 90° se numesc drepte perpendiculare. f ⊥ d – dreapta f este perpendiculară pe dreapta d. *[în poză cifra se vede „30”, dar contextul cere 90°]*
**Teoremă:** Două drepte coplanare perpendiculare pe aceeași dreaptă sunt paralele: a ⊥ d, b ⊥ d ⇒ a ∥ b.
**Teorema reciprocă:** Fiind date două drepte paralele, orice perpendiculară pe una dintre ele este perpendiculară și pe cealaltă: a ∥ b, d ⊥ a ⇒ d ⊥ b.
**Distanța de la un punct la o dreaptă.** Fie o dreaptă g și un punct A exterior acesteia. Prin distanța de la punctul A la dreapta g înțelegem lungimea segmentului cu un capăt în A și celălalt în A', unde AA' ⊥ g și A' ∈ g. d(A, g) = AA'.
### Mediatoarea unui segment
**Def.** Mediatoarea unui segment este perpendiculara pe acel segment construită prin mijlocul acestuia: MO ⊥ AB, O – mijlocul [AB] ⇒ MO – mediatoarea segmentului AB.
**Teorema I:** Orice punct situat pe mediatoarea unui segment este egal depărtat de capetele segmentului. **Teorema II:** Dacă două puncte distincte sunt egal depărtate de capetele unui segment, atunci dreapta determinată de cele două puncte este mediatoarea segmentului.
### Simetria față de o dreaptă
**Def.** Fie dreapta d și A ∉ d. Punctul A' pentru care dreapta d este mediatoarea segmentului AA' se numește **simetricul punctului A față de dreapta d**.
**Axa de simetrie.** O dreaptă se numește axă de simetrie a unei figuri geometrice, dacă simetricul fiecărui punct al figurii aparține de asemenea figurii respective. **Teoremă:** Dacă A' este simetricul lui A față de d, atunci pentru orice M ∈ d avem d(M, A) = d(M, A') ⇒ AM = A'M.
Exerciții 3/177 (AB = 4 cm, AC = 6 cm, mediatoarele; O mijlocul AB, P mijlocul AC), 4/177 R: b), 5/177 (construcții), 6/178, 10/178: ∢AOE = 180°; ∢AOB = 1/5 ∢BOC = 1/4 ∢COD = 1/2 ∢BOE ⇒ ∢BOC = 5·∢AOB, ∢COD = 4·∢AOB, ∢BOE = 2·∢AOB ⇒ 12 · ∢AOB = 180° ⇒ ∢AOB = 15°, ∢BOC = 75°.
Test săptămâna viitoare. Tema: 2, 7, 8, 11, 12 / pag. 178 (culegere); T₁, T₂ / pag. 180.

### 20.11 – Exerciții
1/159: a) R: mijlocul AB; b) R: 90°; c) R: mediatoarea AB. 2/158: 1.A 2.A 3.F 4.A. 3/158: a) AB = 2 cm, BC = 6 cm: I. MN = AB : 2 + BC : 2 = 2 cm : 2 + 6 cm : 2 = 1 cm + 3 cm = 4 cm; II. NM = AC − [AM + NC] = 8 cm − (1 + 3) = 4 cm. 5/159 a) MN ∥ PQ; b) a coincide cu b ⇒ PQ ∥ MN *[desenele sunt în creion]*. 6/159: MN = AM + 5 cm …= 3 cm + 5 cm = 8 cm *[„6 cm” scris, neclar ⚠ 3 + 5 = 8]*; b) A + MN + AN = 1 + 6 = 7 cm *[neclar]*.
Tema: Minitest / 159; 1–5 / 161; Minitest / 161.

---

## 8. CERCUL (27.11 – 04.12.2026) — P20–P22

### 27.11 – Cercul. Elementele cercului
𝒞(O, r): r = rază; d = diametru; **d = 2r**. 𝒞(O, 4 cm): A și B sunt diametral opuse; MN – coardă. Interiorul cercului: Int 𝒞(O, r) = {M' ∈ 𝒫 | OM' < r}. Exteriorul: Ext 𝒞(O, r) = {M'' ∈ 𝒫 | OM'' = r} ⚠ în caiet (exteriorul cere OM'' > r; OM'' = r ar fi cercul însuși).
**Arc de cerc.** Porțiunea de cerc cuprinsă între două puncte distincte de pe cerc se numește arc de cerc, iar punctele care determină arcul se numesc capetele (extremitățile) arcului. Dacă extremitățile unui arc de cerc sunt puncte diametral opuse, arcul se numește **semicerc**. Arce: ÂN, N̂P, P̂B, ÂB. Arcul mic = porțiunea din interiorul unghiului ∢AOB; arcul mare = porțiunea din exteriorul unghiului ∢AOB.
**Unghi la centru.** Un unghi cu vârful în centrul unui arc se numește unghi la centru. ∢AOB este unghi la centru. **ÂB = ∢AOB**; ÂB arcul mare = 360° − ÂB arcul mic. Un semicerc = 180°; un cerc = 360°.

### Poziții relative
**Dreaptă față de cerc.** Fie 𝒞(O, r). În funcție de numărul de puncte de intersecție cu cercul, dreptele se clasifică în: a) **exterioare** – nu au niciun punct comun cu cercul: a ∩ 𝒞 = ∅; d(O, a) = OD > r; b) **tangente** – au un singur punct comun: b ∩ 𝒞 = {B}; d(O, b) = OB = r; c) **secante** – au două puncte comune: c ∩ 𝒞 = {A, C}; d(O, c) = OE < r. Obs.: Tangenta la un cerc este perpendiculară pe rază în punctul de contact cu cercul.
**Două cercuri.** 𝒞₁(O₁, r₁) și 𝒞₂(O₂, r₂), cu r₁ ≥ r₂, se pot afla în poziții diferite, în funcție de distanța O₁O₂ dintre centre:
a) **exterioare**, dacă O₁O₂ > r₁ + r₂ · b) **tangente exterior**, dacă O₁O₂ = r₁ + r₂ · c) **secante**, dacă r₁ − r₂ < O₁O₂ < r₁ + r₂ · d) **tangente interior**, dacă O₁O₂ = r₁ − r₂ · e) **interioare**, dacă O₁O₂ < r₁ − r₂ · f) **concentrice**, dacă O₁O₂ = 0.
(Desenele din caiet: cercuri tangente exterior, exterioare, secante, tangente interior, interioare, concentrice.)
1/186: figură cu raze de 3 cm, 4 cm, 5 cm, 2 cm *[neclar]*. 2/186: ∢AOB = 60°, ∢ la centru, raza 3 cm; ÂB = ∢AOB = 60° *[figură în creion]*. Tema pe vineri: 2–6 / 186–187 culegere.

### 04.12 – Exerciții
a) r₁ = 3 cm, r₂ = 5 cm ⇒ O₁O₂ = r₁ + r₂ = 8 cm (tangente exterior); b) r₁ = 1 cm, r₂ = 4 cm, O₁O₂ = 4 cm ⇒ O₁O₂ < r₁ + r₂, 4 < 5 ⇒ secante *[verificare corectă: și 4 > 4 − 1 = 3]*; c) r₁ = r₂ = 2 cm, O₁O₂ = 6 cm ⇒ r₁ + r₂ < O₁O₂ ⇒ exterioare.

---
*Pagini sărite: coperta (P13 stânga).*
