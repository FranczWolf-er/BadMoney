# BadMoney – hosting, záloha a ovládání

Aplikace je statický web (žádný server). Data jsou v zařízení a jen se zálohují:
- **OneDrive** – soubor `Apps/BadMoney/badmoney-backup.json` (aplikace vidí jen svou složku),
- **Google Drive** – skrytá data aplikace (volitelné, stejně jako u BadCars),
- **ruční záloha do souboru** – bez registrace, přes Sdílet/Stáhnout.

## 1. GitHub Pages
Settings → Pages → Source: *Deploy from a branch*, větev `main`, složka `/ (root)` → Save.
Za minutu bude web na `https://franczwolf-er.github.io/BadMoney/` (velikost písmen podle názvu repozitáře, včetně lomítka na konci).

## 2. Registrace aplikace v Microsoft Entra (jednorázově, pro zálohu na OneDrive)
1. Otevři https://entra.microsoft.com a přihlas se účtem Microsoft.
2. Identity → Applications → **App registrations** → **New registration**.
3. Name: `BadMoney`.
   Supported account types: **Accounts in any organizational directory and personal Microsoft accounts**.
   Redirect URI: platforma **Single-page application (SPA)**, hodnota přesně `https://franczwolf-er.github.io/BadMoney/` → **Register**.
4. Zkopíruj **Application (client) ID** a vlož ho do `config.js` do `clientId: ''` (commit).
5. API permissions → Add a permission → Microsoft Graph → **Delegated permissions** →
   zaškrtni `Files.ReadWrite.AppFolder` a `offline_access` → Add.

Google Drive se nastavuje stejně jako v BadCars (NAVOD.md tam, krok 2b), jen s názvem `BadMoney` a adresou výše. Client ID patří do `googleClientId`.

## 3. První spuštění
1. Otevři adresu na telefonu a **přidej na plochu** (Safari: Sdílet → Přidat na plochu; Chrome: Instalovat aplikaci).
   Na iPhonu má aplikace z plochy vlastní úložiště, odděleně od Safari. Přihlašuj se a importuj až v ní.
2. ⚙ → **Připojit OneDrive** → přihlas se a potvrď oprávnění.
3. ⚙ → **Import z Excelu** → vyber `BadMoney.xlsx`. Načtou se měsíční částky všech položek (každý měsíc a položka jako jeden záznam k 1. dni, součty ze vzorců `=1500+1000` se rozdělí na jednotlivé platby), denní log jídla s přesnými dny a Dlužníček. Buňky s 0 nebo 0,1 se přeskočí. Opakovaný import nic nezdvojí.
4. ⚙ → **Pravidelné platby**: přidej nájem, splátky, předplatné, mobil, výplatu.

## Ovládání
- **Záznam**: tlačítka − Výdaj / − Fixní / + Příjem. Částku jde zadat i jako výraz (`1500+80`, `24,4*(26,43+41,16)`), tlačítko **+** přičte další částku. Pravidelné platby daného měsíce čekají nahoře: ✓ zapíše, ✕ tento měsíc přeskočí, klepnutím na název upravíš částku před zapsáním. Karta **Jídlo** nahrazuje denní log z Excelu: součet za měsíc a průměr na den.
- **Přehled**: měsíc nebo celý rok. Příjmy, výdaje, dostupné prostředky, % utraceno (┌( ಠ_ಠ)┘ při minusu), PAŠÁK nad 1,5 mil. ročně, Melouchoměr a koláče podle kategorií (klepnutím na kategorii uvidíš položky).
- **Tabulka**: roční přehled položka × měsíc jako v Excelu, s ø/měsíc (jen ukončené měsíce). Klepnutím na buňku uvidíš jednotlivé platby.
- **Dlužníček**: dluhy oběma směry (půjčil jsem / dlužím) se splátkami. Nepočítají se do příjmů ani výdajů.
- ⚙ → **Kategorie a položky**: přejmenování, nové položky, pořadí, značky *zaměstnání* / *melouch* pro Melouchoměr a *denní jídlo* pro kartu Jídlo.
- ⚙ → **Přechod do roku …** (od listopadu i jako karta v Přehledu): souhrn roku, úprava pravidelných plateb na příští rok (nová částka platí od ledna, ukončení k prosinci) a záloha do Excelu. Skupiny, položky a dluhy přecházejí samy.

## Jak funguje záloha
- Hlavní jsou data v zařízení. Záloha po každé změně doplní soubor na OneDrive, nikdy ho nepřepíše starším stavem (záznam se pozná podle id, novější úprava vyhrává).
- Na novém zařízení po přihlášení aplikace nabídne **Obnovit** data ze zálohy.
- Přihlášení k Microsoftu vydrží zhruba 24 hodin, pak nahoře naskočí „Přihlášení vypršelo“ a stačí klepnout na Přihlásit.
- Offline: po prvním načtení běží i bez internetu. Při nahrání nové verze zvyš v `sw.js` číslo `CACHE = 'badmoney-v1'`.
- Verze v Claude (artefakt) ukládá data přímo k artefaktu, OneDrive tam není potřeba. Přenos mezi verzemi: ⚙ → Uložit zálohu do souboru → v druhé verzi ⚙ → Obnovit ze souboru.

## Když něco nejde
- `AADSTS50011` (redirect URI): adresa v registraci se musí přesně shodovat s adresou aplikace (včetně velkých písmen a `/` na konci).
- Přihlášení se zacyklí nebo je „neplatný stav“: smaž data webu pro tuto adresu a zkus znovu (data v zařízení předtím zazálohuj do souboru).
