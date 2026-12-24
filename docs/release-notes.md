# StageForce 0.3.37 · Safer email import, slimmer server image

Publishes `ghcr.io/progries/stageforce:0.3.37`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.37` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change (schema still 13), no new settings, and the browser extension is unchanged (0.5.3).

- **Email import guard:** an HTML email with more than 20,000 HTML elements is now refused with a clear message ("HTML-Inhalt mit über 20.000 Elementen …"), like the existing 2 MB limit. The HTML library behind the conversion (domutils, GHSA-42h4-gpjh-8xhf and related advisories, no fixed version available to mailparser or html-to-text yet) slows down sharply on such emails: a crafted 2 MB email could hold up the server for about 16 seconds for everyone. Ordinary newsletters have a few thousand elements and import exactly as before, with the same text.
- **Slimmer server image:** npm, npx, Yarn and Corepack from the Node base image are removed from the final image. The server only runs `node`; this removes 29 advisories in the package managers' own dependencies. Commands on the server (`docker compose exec crm node server/cli.mjs …`) are unchanged.

# StageForce 0.3.36 · Mark an organisation for an email on the desktop

Publishes `ghcr.io/progries/stageforce:0.3.36`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.36` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change (schema still 13), no new settings, and the browser extension is unchanged (0.5.3).

- **E-Mail nötig from the desktop:** a small grey mail icon sits left of the next call date in the organisation header. After a confirmation ("Ja"), the organisation gets the same "E-Mail senden" point in Prüfen as the call result "E-Mail nötig" on the phone; the icon turns amber while it is open. "Erledigt" on the Prüfen bar, or filing an email to the client, clears it as before. Other open Prüfen points stay, and marking twice changes nothing.

# StageForce 0.3.35 · Dependency security updates

Publishes `ghcr.io/progries/stageforce:0.3.35`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.35` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change (schema still 13), no new settings, and the browser extension is unchanged (0.5.3).

- **Security:** mailparser 3.15.5 brings nodemailer 10.6.7, which fixes three address-parsing advisories (GHSA-8c8m-p3m8-cjg8, GHSA-m943-m63m-w62w, GHSA-85x2-q946-cp5h) in the email import. The build tool Vite 8.4.4 fixes its dev-server advisories (build-time only, not in the server image).
- **Updated within their current major versions:** React and React DOM 19.3.1, lucide-react 1.94.0 (icons), mailparser 3.15.5 and their sub-dependencies. Nothing looks or works differently.

# StageForce 0.3.34 · Newest organisations first

Publishes `ghcr.io/progries/stageforce:0.3.34`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.34` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change (schema still 13), no new settings, and the browser extension is unchanged (0.5.3).

- **Newest first:** without a search, the organisation list (Alle and every status tab) shows the organisations added or edited most recently on top, so new leads are right there. Ties are sorted by name.
- Saving a change, a contact, an email or a call result counts as an edit and moves the organisation up.
- A search still ranks by name as before.

# StageForce 0.3.33 · Pick who is Zuständig when creating an organisation in Gmail

Publishes `ghcr.io/progries/stageforce:0.3.33`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.33` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change (schema still 13), no new settings. **Browser extension 0.5.3:** reload it in `chrome://extensions` after pulling, then refresh Gmail.

- **Zuständig right away:** when you create a new organisation in the Gmail pop-up ("＋ Create …"), a **Zuständig** drop-down appears under the name, set to you. Pick a colleague or "niemand" if needed. The choice is saved with the organisation, whether it is created by saving the email, saving a contact or starting a call.
- Existing organisations are unchanged: the drop-down only shows for new ones.
- The old extension keeps working with the new server (new organisations stay without Zuständig, as before); the new extension hides the drop-down against an older server.

# StageForce 0.3.32 · Remove linked organisations

Publishes `ghcr.io/progries/stageforce:0.3.32`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.32` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change (schema still 13), no new settings, and the browser extension is unchanged (0.5.2).

- **Remove a link:** each linked organisation under "Organisation verknüpfen" now has a small × in its corner. After a confirm step only the link is removed: both organisations and all their contacts stay.
- Both organisations get an entry in the Änderungsprotokoll ("Verknüpfung zu „…“ entfernt"), including the relationship note, so it can be re-linked by hand if needed. Colleagues see the change live.

# StageForce 0.3.31 · Contacts first in the organisation view

Publishes `ghcr.io/progries/stageforce:0.3.31`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.31` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change (schema still 13), no new settings, and the browser extension is unchanged (0.5.2).

- **Contacts at the top:** in an organisation's right-hand column, **Kontakte** now comes first, above "Pin auf Karte setzen" and "In Gmail suchen", inside a subtle accent frame so it stands apart. Map pin, Gmail search, "Organisation verknüpfen" and Notizen follow in their usual order.
- At half-screen width the column still sits below the activity timeline, with Kontakte first in it.

# StageForce 0.3.30 · Shorter start screen in the phone app

Publishes `ghcr.io/progries/stageforce:0.3.30`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.30` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change (schema still 13), no new settings, and the browser extension is unchanged (0.5.2).

- **Phone app start screen:** the "Heute fällig" block is gone. The screen now shows the search, then "Zuletzt gesprochen", then today's calls and meetings from the Follow-ups calendar, which already listed every call due today.
- **Zuletzt gesprochen** now also shows an organisation that has a call due today; before, it was left out because it appeared in "Heute fällig".

# StageForce 0.3.29 · Typing in the Calendar card works, calmer marks

Publishes `ghcr.io/progries/stageforce:0.3.29`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.29` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change (schema still 13), no new settings and no server change; this release carries browser extension 0.5.2. Everyone reloads the extension.

- **Logging from Google Calendar (extension 0.5.2):** typing in the logging card works again. The organisation field no longer clears itself on every key, typed letters no longer trigger Calendar's shortcuts (such as creating an event in the background), and clicking in the card no longer closes the event pop-up. Escape closes only the card.
- **Calendar marks stop blinking:** a mark that Calendar drops while redrawing is put back at once, and opening an event no longer removes a mark the grid had set.
- **Gmail inbox mark:** shows only the first name (**✓ CRM: Christian**); the full name is in the tooltip. The ring on your own organisations is gone, so every assigned mark looks the same.

# StageForce 0.3.28 · Who is Zuständig in the Gmail inbox, steadier Calendar row

Publishes `ghcr.io/progries/stageforce:0.3.28`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.28` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change (schema still 13) and no new settings. Browser extension 0.5.1: everyone reloads the extension after the update.

- **Gmail inbox mark names the owner:** the mark on saved conversations reads **✓ CRM: Name** with the person Zuständig for that organisation, with a ring around it on your own organisations. An amber **! CRM: niemand zuständig** shows when nobody is assigned. Marks are checked again every minute, so a new owner shows up without reloading Gmail.
- **Google Calendar (extension 0.5.1):** the Google Meet link in an event pop-up stays visible next to the StageForce row; before, Calendar could hide it inside our row. The row sits under the title and no longer disappears when Calendar redraws the pop-up.
- **Calendar marks are more reliable:** logged meetings get their mark even when Calendar shows them while a check is running, and a failed check is retried on its own.
- Older and newer versions work together: the 0.5.0 extension keeps showing the plain mark on the 0.3.28 server, and the 0.5.1 extension shows the plain mark on 0.3.27.

# StageForce 0.3.27 · Google Calendar in the browser extension

Publishes `ghcr.io/progries/stageforce:0.3.27`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.27` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. One new table (`calendar_event_refs`), schema still 13, so 0.3.26 and 0.3.25 can still open the database. No new settings. Needs browser extension 0.5.0: everyone reloads the extension after the update.

- **Google Calendar (extension 0.5.0):** an event pop-up shows whether the meeting is in an organisation's timeline, with **Open ↗**, or offers **Log meeting** when a guest is a saved contact. The card prefills the organisation from the guests and saves the guests as contacts; you and colleagues are never saved as contacts. Events without clients only get a quiet "No client among the guests".
- **Marks in the calendar grid:** logged meetings get a small white StageForce mark on their event box.
- **One entry per meeting, whatever the source:** the invitation email, the calendar event, a colleague's copy and a meeting typed in the CRM or phone app end up as one timeline entry. A meeting moved in Google Calendar is offered as an update instead of being logged again; each week of a repeating meeting stays its own entry; an event cannot be logged in two organisations.
- **Gmail fix:** an invitation email now joins the meeting at its own time on that day, not an earlier entry without a time.

# StageForce 0.3.26 · Tidier organisation view in a half-screen window

Publishes `ghcr.io/progries/stageforce:0.3.26`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.26` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change and no new settings; the extension is unchanged.

- **Header:** Status, Zuständig and the next-call button sit together on one line under the organisation name and get narrower instead of wrapping when the window is half the screen.
- **Aktivitäten:** the white call button sits on the far right with „Notiz hinzufügen“ to its left, on one line. In narrow columns the button reads „Notiz“ and the number is shortened; the call button no longer slides over the first timeline entry.
- Layout only: nothing works differently.

# StageForce 0.3.25 · Ehemaliger Kunde as a status with a red map pin

Publishes `ghcr.io/progries/stageforce:0.3.25`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.25` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change and no new settings; the extension is unchanged.

- **Ehemaliger Kunde** (a former client who cancelled their subscription) can now be chosen in the status dropdown of an organisation, next to Lead, Kunde and Partner / Agentur. The status already existed in the data, so organisations that have it keep it.
- **Filter:** the organisation list gets an **Ehem.** filter after Partner.
- **Map:** former clients get a red pin and a legend entry. The other pin colours are unchanged.

# StageForce 0.3.24 · Delete a contact · calendar notifications no longer pick an organisation

Publishes `ghcr.io/progries/stageforce:0.3.24`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.24` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change and no new settings; the extension is unchanged.

- **Calendar notifications:** Google Calendar, Calendly and Zoom send every notification from one shared address (e.g. `calendar-notification@google.com`). These addresses no longer select an organisation, no longer count for matching and are never offered as contacts, in the Gmail popup and in the email import. Before, once such an address was saved as a contact, every later calendar email (and its meeting) was filed under that organisation.
- **Delete a contact:** in the contact editor (pencil), **Kontakt löschen** under **Speichern**, after a confirmation. In the phone app: **Bearbeiten** next to "Wer ist dran?", tap the person, **Kontakt löschen**. Emails and calls with that person stay in the timeline (a call keeps the name), the organisation gets a "Kontakt gelöscht" entry, and the Änderungsprotokoll keeps the full contact. A contact that also belongs to another organisation is only removed here.
- Existing contacts holding a shared calendar address are not changed automatically. They no longer match anything and can now be deleted with **Kontakt löschen**.

# StageForce 0.3.23 · Coloured map pins · Zuweisen in Prüfen · edit contacts in the phone app

Publishes `ghcr.io/progries/stageforce:0.3.23`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.23` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change and no new settings; the extension is unchanged.

- **Map pins by relationship status:** on the big map, other organisations' pins are green for Kunden, blue for Partner and Agenturen, amber for Leads and grey for everything else. The open organisation keeps its larger pin, and a small legend sits in the bottom-left corner.
- **Prüfen → Zuweisen:** a fourth data check next to Übergaben, FastBill and Kartenpins. It lists every Lead nobody is responsible for, including Leads whose owner name matches no team account. Open the Lead and pick the person in its **Zuständig** dropdown; it then drops off the list. Nothing is stored for the check.
- **Phone app, contacts:** **Bearbeiten** next to "Wer ist dran?" lets you change a contact's name, role and phone numbers, or add a new contact. The call card has a pencil next to the caller's name for the same thing mid-call; the call is still logged with the number it started with. E-mail addresses are kept as they are. A save logs "Kontakt aktualisiert" in the organisation's changes, and if a colleague changed the contact in the meantime the app shows their version instead of overwriting it.
- **Phone app, call card:** scroll below the card to see the organisation's timeline (read-only during the call).

# StageForce 0.3.22 · Move an email to another organisation · data checks in Prüfen · better search · copy feedback

Publishes `ghcr.io/progries/stageforce:0.3.22`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.22` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change and no new settings; the extension is unchanged.

- **Move an email saved to the wrong organisation:** an opened email on the timeline has **Andere Organisation zuordnen …**. Pick the right organisation; the other saved emails of the same Gmail conversation are offered too (ticked by default). Linked contacts are matched to an existing contact in the target by email address, or copied there; a meeting logged from the email moves with it. The old organisation keeps its contacts, follow-up and Prüfen points, and its Letzter Kontakt falls back to the newest remaining contact entry. Both organisations get a CRM-Änderung entry and an Änderungsprotokoll record, and the step can be undone by moving the email back.
- **Prüfen** gets three buttons above the list: **Übergaben** (the existing list, still the default), **FastBill** and **Kartenpins**, each with its count. **FastBill** lists every Kunde and Ehemaliger Kunde without a valid FastBill link. **Kartenpins** lists every organisation without a pin on the map, Kunden first. An organisation leaves these lists as soon as the link or pin is saved. The checks are worked out from the loaded data and write nothing, so the existing Prüfen points, **Erledigt** and the sidebar count are unchanged.
- **Organisation search:** results whose name starts with the search come first, then names containing every word, then other master data. Organisations found only in emails or notes are folded under a line you can open.
- **Copy buttons** (contact email addresses, recovery codes, extension keys) briefly show a checkmark with "Kopiert" and then return to normal.

# StageForce 0.3.21 · Rename an organisation

Publishes `ghcr.io/progries/stageforce:0.3.21`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.21` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change; the extension is unchanged.

- **Rename an organisation:** the pencil next to the name in the organisation header opens the name for editing. ✓ or Enter saves, ✕ or Esc cancels. The new name shows everywhere, search finds it, and the Änderungsprotokoll records the old and new name.
- A name another organisation already has (ignoring letter case) is refused, with a pointer to **Organisation verwalten → Zusammenführen** for duplicates. Names are limited to 500 characters, the same as when creating one.

# StageForce 0.3.20 · Lead lists: old notes on the timeline, every imported lead in Prüfen

Publishes `ghcr.io/progries/stageforce:0.3.20`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.20` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change; the extension is unchanged.

- **Lead lists through the CSV import (Importe → FastBill → CSV):** two optional columns. **Verlaufsnotiz** puts the old note on the organisation's timeline as a Notiz. **Prüfhinweis** puts the organisation in **Prüfen** with that text, so each imported lead gets checked once. Both work for "Als neue Organisation hinzufügen" and for "Zuordnen".
- The import preview shows both fields. Plain FastBill exports work exactly as before, and their remembered decisions stay.

# StageForce 0.3.19 · Shorter next-call picks · no weekend calls · hint when nobody is responsible

Publishes `ghcr.io/progries/stageforce:0.3.19`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.19` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change; the extension is unchanged (the call card gets the new picks from the server).

- **Next-call picks:** everywhere a next call is planned (Nächster Anruf in the organisation header, the Anruf tab, the Gmail call card, the phone app) the quick picks are now **Heute**, **In 2 Tagen**, **1 Woche** and **1 Monat**, plus the date and time field for anything else.
- **No calls on the weekend:** a pick or a result's default that would land on a Saturday or Sunday moves to the following Monday (Nicht erreicht: 2 days, E-Mail nötig: 1 week, Termin: 2 weeks). "Heute" and a date picked by hand stay as chosen.
- **Nobody responsible:** when nobody is Zuständig, the Nächster Anruf popover says the call won't appear in anyone's Follow-ups calendar, with **Übernehmen** to take the organisation over in one click.

# Extension 0.4.23 · clearer quoted-history contacts

Extension only: reload it in `chrome://extensions`. No server or database change.

- A person found in the quoted history who is not a contact yet no longer shows a dark checkbox that can't be clicked. The card says "Add as contact to link this email" next to the add-contact button; once added, the checkbox appears and works as before.

# StageForce 0.3.18 · Sidebar order · Importe moves to the top bar

Publishes `ghcr.io/progries/stageforce:0.3.18`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.18` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change; the extension is unchanged.

- **Sidebar order:** Organisationen, Follow-ups, Prüfen, Anrufe, from top to bottom. Follow-ups is no longer indented under Anrufe.
- **Importe:** leaves the sidebar. The .eml and FastBill import now opens from the envelope button in the top bar, next to the question mark. The introduction tour points to it there.

# StageForce 0.3.17 · Today on the phone · timeline on the phone · delete notes, calls and meetings

Publishes `ghcr.io/progries/stageforce:0.3.17`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.17` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change; the extension is unchanged.

- **Today on the phone:** below "Heute fällig" and "Zuletzt gesprochen", the start screen lists today from the Follow-ups calendar: your planned calls (overdue ones first), and everyone's meetings in green (a colleague's faded). A tap opens the organisation.
- **Timeline on the phone:** an organisation shows its contacts and, below them, its timeline (calls, emails, notes, meetings), loaded page by page while scrolling. Tap an entry to read it; an email loads its text only then.
- **Basic editing on the phone:** add a note, correct the text of a note, call or meeting, or delete one. Emails stay read-only.
- **Calling from the phone:** the green button next to a contact dials the number and opens the call card ("Ausgehender Anruf") with Nicht erreicht, the result and the next call, as on the desktop. Tapping the person still logs an incoming call.
- **Delete notes, calls and meetings:** in the CRM, under the pencil of an entry, **Löschen** asks twice before the entry is gone for everyone. Emails cannot be deleted, because they come in through the extension. The whole entry is kept in the audit log, a deleted call's call record goes with it, and the last contact date moves back to the newest remaining contact. A planned next call is not changed.
- **Timeline cards no longer snap:** clicking the header of a card that is being edited used to close it and open it again at once. It now stays open.

# StageForce 0.3.16 · One way to log a call · email and meeting fixes · one key per computer · extension 0.4.22

Publishes `ghcr.io/progries/stageforce:0.3.16`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.16` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. One new table, `extension_devices`: existing extension keys are copied into it on start, so nobody has to reconnect, and the schema stays at 13. After a rollback to 0.3.15 only each person's newest computer stays connected. Afterwards everyone reloads the extension in `chrome://extensions` and refreshes Gmail. A Gmail card from an extension that was not reloaded still works with the old one-tap buttons.

- **One extension key per computer:** under Einstellungen → **Browser-Erweiterung verbinden**, each computer gets its own named key (up to 10 per account), listed with its expiry and last use. Renewing or revoking a key disconnects only that computer.
- **One way to log a call:** the call card (CRM and Gmail), **Notiz hinzufügen → Anruf** and the phone app all ask the same two things, then save with one **Speichern**: the **Ergebnis** (Gespräch geführt, Nicht erreicht, Termin vereinbart, E-Mail nötig) and the **Nächster Anruf** in one dropdown (Unverändert, In 2 Tagen to In 1 Jahr, Datum und Uhrzeit wählen …, Kein Anruf planen). The result preselects the next call (Nicht erreicht: 2 Tage, Termin: 2 Wochen, E-Mail: 1 Woche; a planned call still ahead stays). This replaces the one-tap buttons, "Später anrufen" and the "behalten" checkbox.
- **A due call needs a new date:** when the planned call was due today or earlier, "Unverändert" is not offered, so a call can no longer leave it due and bring the organisation back the next day.
- **Phase only moves forward:** "Termin vereinbart" moves a lead to that phase, but a customer at Gewonnen or a lead at Angebot or Testphase keeps its phase.
- **Booking page:** "Termin vereinbart" no longer opens it on its own; the card shows a link to it.
- **Hand-written next steps stay:** a call result moves the date but keeps a next step written by hand. Only the results' own wording ("Erneut anrufen") is replaced.
- **Meetings in the same Zoom room:** two meetings with the same personal Zoom link, or with the same confirmation subject ("Terminbestätigung"), stay two meetings. Only an updated or cancelled invitation changes an existing one.
- **Meetings from Gmail:** the popup recognises invitations and booking confirmations again. They start ticked with the meeting's own date and time, and a meeting that is already logged says so. Since 0.3.12, the extension had refused this check without showing an error.
- **Replies no longer move meetings:** an acceptance, reply or reminder about a logged meeting only adds its contacts. Only the invitation itself, or an updated one, moves it. Before, ticking "log as meeting" on a reply moved the planned meeting to the reply's date and counted it as a past contact.
- **Dates without a year:** "7. Jan." in a December email now means next January.
- **Template emails:** the same text sent in the same minute to two clients is saved as two emails, also with a colleague in copy. Before, the second one showed as "Already in StageForce" under the first client.
- **Prüfen:** a colleague's internal email or forward no longer ticks off "E-Mail senden". Only an email that went to the client does.
- **Phone app:** "due today" shows the planned calls of your organisations, including dates set by hand in the CRM.

# StageForce 0.3.15 · Speichern on the call card

Publishes `ghcr.io/progries/stageforce:0.3.15`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.15` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. No database change; the schema stays at 13. The extension is unchanged (still 0.4.21), so nobody needs to reload it.

- **Call card:** "Kein Interesse" is replaced by a neutral **Speichern**. It saves the call and its note as "Gespräch geführt" and leaves the planned call, next step and phase as they are. For a "no", use Später anrufen with a date a year out. This applies in the CRM, the extension and the phone app (#50).
- Existing "Kein Interesse" entries stay as they are, and a card still open in an older tab can still save with it.

# StageForce 0.3.14 · Follow-ups calendar · extension 0.4.21

Publishes `ghcr.io/progries/stageforce:0.3.14`. Back up first, set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.14` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. Nobody is signed out. Afterwards everyone reloads the extension in `chrome://extensions` and refreshes Gmail.

**Database:** one new table, `followup_times` (the optional time of a follow-up), created on startup. This is additive: no existing data is touched, sessions are unaffected, and the schema version stays 13. The 0.3.13 image still starts and works on the updated database, so a rollback is just pinning 0.3.13 again.

- **Follow-ups calendar:** a week view of planned follow-ups, and a follow-up can now have an optional time (#48).
- **Next planned call:** its date is shown and can be edited on the organisation, and logging a call can keep the planned one (#46).
- **Anruf tab:** log a call by hand, and turn a note into a call (#45).
- **Emails from colleagues:** an email a colleague sent while you were in To or CC is saved as their sent email and shows who sent it (#41, ticket 1023). Closed timeline cards show the sender and the first lines of each email (#43, ticket 1027).
- **Extension popup:** the mailbox field is locked to the detected Gmail account (#42), and contacts already saved in the organisation no longer get a checkbox (#44).
- **Layout:** the app works in a half-screen window (#41, ticket 1011), and the call button is readable in dark mode (#41, ticket 1024).
- Each release now also updates the `:latest` image tag, for quick tests only; the server keeps pinning the exact version.

# StageForce 0.3.13 · map layer fix

Publishes `ghcr.io/progries/stageforce:0.3.13`. Set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.13` in the server's `.env`, then `docker compose pull` and `docker compose up -d`. No database change; the schema stays at 13.

- The map preview and the full map now stay below menus, dropdowns and dialogs instead of covering them. Everything that floats uses one layer scale.
- New `scripts/backup-to-nas.sh`: a host cron job that copies the latest healthy snapshot to a NAS. See [deployment.md](deployment.md).
- Documentation rewritten to describe the current app; new [user guide](user-guide.md). The in-app tour now covers the call card, map pins and the new settings.

# StageForce 0.3.12 · first server release of the 0.3 line

This release brings everything built on `local-development` (two-factor sign-in, live updates, call lists and call card, meetings, map, phone app, browser extension 0.4.20, security hardening) onto `main` together with the automatic snapshots, and publishes it as `ghcr.io/progries/stageforce:0.3.12`.

- **Server:** `compose.yaml` is the production file again (pinned image, Traefik, read-only root, `storage` volume). Set `CRM_IMAGE=ghcr.io/progries/stageforce:0.3.12` in the server's `.env`. New settings with safe defaults: `TRUST_PROXY`, `INTERNAL_DOMAINS`, `SNAPSHOT_INTERVAL_HOURS`, `SNAPSHOT_KEEP`. See [deployment.md](deployment.md).
- **Your Mac:** local development moved to `compose.local.yaml`: `docker compose -f compose.local.yaml up -d --build`. The Compose project and the `demo-storage` volume stay the same, so local data is kept.
- **Snapshots:** the server takes a verified SQLite snapshot every 6 hours and keeps 28. `cli.mjs snapshot:latest --stdout` hands the newest healthy one to a backup tool.
- **Passwords:** users change their own password under Einstellungen → Passwort ändern (current password, no e-mail). `user:add … --temporary` and `user:password … --temporary` make the admin's password a starting password that must be replaced at first sign-in.
- **Keeping an existing 0.1.x server database** (instead of the planned reset): startup migrates it to schema 13. Every user must set up an authenticator app at the next sign-in. Back up first; 0.1.x cannot open the migrated database. Old Gmail add-on keys no longer work; colleagues use the browser extension instead.

## 0.3.12 · Phone app for logging calls

Rebuild the CRM. On start the CRM adds columns to sessions and calls (session kind, label, last use; call direction); no data is changed. Then install the app on the iPhone as described in docs/mobile-app.md.

- New phone app at `/m/`, installable on the iPhone home screen. It opens on "Wer ruft an?": search by name, organisation or the last digits of a number, pick the person, type the note, tap the result.
- A caller who is not in the CRM can be created during the call ("Neuer Lead"). Organisations created this way always appear in Prüfen until someone checks them.
- New result for answered calls: "Gespräch geführt" logs the call without changing the planned follow-up. "Nicht erreicht" is not offered for calls that came in.
- The phone signs in once with password and code and then stays signed in for 90 days from its last use. Einstellungen → Handy-App lists signed-in phones and signs them out.
- The desktop page, its styles and its call card are unchanged.

## 0.3.12 · extension 0.4.20

Rebuild the CRM and reload the extension in `chrome://extensions`. No data change; the CRM adds a database index on start.

- Emails a colleague already saved are now recognised in your mailbox too. Gmail gives each mailbox its own ids, so the copy is matched by sender, subject (ignoring Re:/AW:), the minute it was sent and at least one shared recipient. The button then says "Already in StageForce", the popup names who saved it, and saving again adds no second copy.
- The inbox list's **✓ CRM** mark also appears when a colleague saved the latest email of a conversation, so you can see which emails are still missing. For this, the latest email's sender, time and subject are sent to the CRM; only a yes or no comes back.
- Dates with spelled-out months ("Mo., 20. Okt. 2026, 10:00", "Mon, Oct 20, 2026, 10:00 AM") are now read too, which also prefills the date for English Gmail.
- Limits: matching needs both Gmail accounts to show the same time zone, and a subject edited before saving is not matched.

## 0.3.12 · Security hardening

Rebuild the CRM. The CRM adds one table on start (security events); no data is changed. Production: pin `CRM_IMAGE` to an exact version and keep `TRUST_PROXY=1` behind Traefik (see docs/deployment.md).

- Creating a browser-extension key now asks for a fresh code from the authenticator app. A stolen session alone can no longer mint a 90-day key.
- Sign-in limits count per client address and per account. The shared team-wide limit is gone, so nobody can lock the whole team out by sending wrong passwords.
- Sign-ins, wrong passwords and codes, recovery-code use, MFA and key changes are recorded for 90 days. Einstellungen → Anmeldeaktivität shows your own; `cli.mjs security:log` shows everyone's. After signing in you are warned about wrong passwords or codes since your previous sign-in.
- Releases no longer publish a `latest` image tag; servers run the exact version they name.

## 0.3.12 · Call card only where you called · extension 0.4.19

Rebuild the CRM and reload the extension. No database change.

- The call card now only appears in the tab where the call was started, and again after reloading that same tab. Other CRM tabs, Gmail and page loads no longer open it on their own.
- A card whose call was saved or discarded elsewhere disappears when its tab gets a live update or is brought to the front again.
- Starting a call quietly drops an older open call that has no note (a closed tab, a test call). An older call with a note is still shown so it can be saved or discarded first.
- Closing the floating window puts the card back into the page collapsed.

## 0.3.12 · Floating call card · extension 0.4.18

Rebuild the CRM and reload the extension in `chrome://extensions`, then refresh Gmail. The CRM adds one table on start (draft notes of running calls); no data is changed.

- A started call now lives in its own small window that floats above every tab, site and app (Chrome's Picture-in-Picture window). Move it to the top-right corner once; Chrome remembers the spot. It has the note field, "Wähl-App erneut öffnen", the five results, minimise and discard.
- The CRM and the Gmail popup use the same card. A call started in Gmail no longer keeps the popup open, and switching organisations in the CRM during a call no longer asks "Ungespeicherte Eingaben verwerfen?". Calling is also possible while a note is being written.
- Opening the dial app no longer triggers Chrome's "Leave site? Changes you made may not be saved" prompt.
- The note is saved as you type. Closing the floating window puts the card back into the top-right corner of the page; closing the tab keeps the call open, and the CRM (any tab) or the Gmail popup shows it again, collapsed, until it is saved or discarded. Calls left unsaved for more than 12 hours are treated as abandoned.
- One call at a time: while a call is open, call buttons are disabled; starting a second call elsewhere shows the open one instead.
- Where the floating window is not available (other browsers, or Chrome refuses it), the card stays fixed in the top-right corner of the page.

## 0.3.12 · Map pins

Pin organisations on a map. Rebuild the CRM. The CRM adds one table on start (map pins); no data is changed.

- Every organisation can optionally get a pin: "Pin auf Karte setzen" at the bottom of the right column opens the map. Search a place (prefilled with the organisation's town) or click the map, drag the pin to fine-tune, then save. "Pin ändern" moves or removes it.
- Once set, a small map preview shows the pin. Clicking it opens the full map with all other pinned organisations; hover a pin for its name, click it and "Öffnen" to jump to that organisation.
- Map tiles and the place search run through the CRM server. Browsers never contact the map provider, and only the typed search text leaves the server (see deployment notes).
- Pin changes are kept in the change log and reach colleagues' open tabs live.

## 0.3.12 · Upcoming meetings

Plan meetings ahead and see what is coming up. Rebuild the CRM. The CRM adds one table on start (cancelled meetings); no data is changed.

- "Notiz hinzufügen" → Meeting takes dates up to two years ahead ("Meeting planen"), e.g. an Intro or Setup meeting in two weeks. Notes stay limited to today or earlier.
- Planned meetings show "Geplant" on their card, a "Nächstes Meeting …" line above the timeline, and a "Meeting morgen" / "Meeting Mo., 09.11." chip next to the organisation in the lists.
- An organisation with a booked meeting is left out of new call lists until the meeting has taken place or is cancelled.
- The pencil on a meeting now also changes its date and marks it "Abgesagt" (shown struck through). Cancellation emails saved through the extension set the same mark.
- A planned meeting counts as the last contact once its day has come, unless it was cancelled.

## 0.3.12 · extension 0.4.17

Log any email as a meeting. Reload the extension and refresh Gmail; rebuild the CRM. No database migration is required.

- The popup always shows "Also log as meeting" with a date and time, so any email (a thank-you after a call, a confirmation the detection misses) can be logged as a Meeting in the same save. It starts unticked unless the email is an invitation or confirmation.
- Calendar and booking confirmations without a video link are recognised and ticked with their date: Google/Outlook acceptances ("Akzeptiert:", "Accepted:"), "Terminbestätigung", "Buchungsbestätigung", "Termin bestätigt", "New Event:" (Calendly and similar), and emails with an .ics invitation. Dates in a sentence ("Ihr Termin am 05.11.2026 um 15:30 Uhr") are read too.
- Several emails about one meeting (invite, acceptance, reminder, booking confirmation) stay one entry: an email belongs to a meeting with the same join link or title, or else to a meeting of that organisation on the same day at the same time. The popup then says "Meeting on … already logged" and stays unticked; ticking only adds the email's contacts. Updated invitations and cancellations still move or mark the entry.
- Declines and counter-proposals are still ignored. A booking-tool link in a signature alone does not tick the box.

## 0.3.12 · extension 0.4.16

Rebuild the CRM and reload the extension in `chrome://extensions`. No database change.

- Ticking **Include quoted history** now also checks the earlier emails in the thread for contacts and phone numbers. Numbers of people already in the email header appear as removable "new" chips. Other authors appear unticked with "From quoted history", their found numbers and an add-contact button; colleagues are left out. Unticking removes them again.
- The Gmail inbox list shows a small **✓ CRM** mark on conversations that are already in StageForce. Only Gmail ids are sent to the CRM and only a yes or no comes back, so no client names are put into the Gmail page. Results are cached, so an inbox page costs at most one request per minute.

## 0.3.12 · Two-factor sign-in

Rebuild the CRM. The database moves to schema 10 on start. Everyone is signed out once and every browser-extension key is revoked, because neither was confirmed with a second factor.

- Sign-in now needs a password **and** a six-digit code from an authenticator app. The password alone only opens a ten-minute step for the code; no session exists until the code is correct.
- The first sign-in after the update shows a QR code (and the key for typing it in by hand). Scan it, confirm with a code, and save the ten recovery codes, which are shown only once. Without this setup the login cannot complete.
- "Kein Zugriff auf die App?" accepts a recovery code instead. Each recovery code works once.
- A code is accepted once; five wrong codes end the step and the password has to be entered again.
- Sessions, extension keys and live updates only work for accounts with a confirmed authenticator.
- After signing in again, create a new key in settings and paste it into the browser extension.
- Admin: `user:mfa-reset EMAIL` removes a lost authenticator, ends that user's sessions and revokes their extension key; the next sign-in sets up a new app. `user:list` shows who has set it up.

## 0.3.12 · Live updates

Rebuild the CRM and refresh its browser tab. No database change.

- Open CRM tabs update on their own when a colleague saves something: an email from the extension, a call, a note, a field, a FastBill decision, a merge or a delete. It usually shows within half a second.
- While you are typing, have a note open, are on a call or are saving, the update waits until you are done, so your input is never replaced. If the organisation you are editing was changed meanwhile, a short notice says so; saving then reports the conflict as before, and nothing is overwritten.
- Changes made with the command-line tool show up within about two seconds.
- Behind a reverse proxy, `/api/live` must not be buffered; see the deployment notes.

## 0.3.12 · CRM

Rebuild the CRM. The database moves to schema 9 on start (personal call lists); no data is changed.

- After a call, one tap records the result (Nicht erreicht, Später anrufen, Termin, E-Mail nötig, Kein Interesse) and sets when the organisation comes back. Termin opens the booking calendar.
- "Notiz hinzufügen" can record a Meeting, which counts as the last contact.
- **Prüfen** lists organisations that need an email after a call, with the latest timeline entry. Saving an outgoing email clears the point; **Erledigt** clears it by hand. The old automatic field checks are gone.
- Each user gets their own call list: only organisations they own ("Zuständig") or nobody owns, and none a colleague already holds today. The first saved call to an unowned organisation makes the caller its owner.
- The in-app tour covers status and ownership, meetings, call results and Prüfen. Started from Anrufe or Prüfen, it switches to Organisationen and opens an organisation first.
- Cleanup: removed the unused full-page organisation editor, the old note types (E-Mail, Telefonat, Anrufversuch) from the note API, an unused helper and about 200 unused CSS selectors. Removed the demo-data command; see the README for resetting the local database.

## 0.3.12 · FastBill click to add

Rebuild the CRM and refresh its browser tab. No database change.

- FastBill rows are now added to the CRM one at a time. **Als neue Organisation hinzufügen** creates the organisation from that row in one click; **Zuordnen** links it to an existing one; **Nicht relevant** skips it. The next open row opens after each decision.
- Better duplicate protection: suggestions now also use phone numbers, company domains, contact names and similar names without legal forms. Adding a new organisation while possible matches exist needs one extra confirmation.
- Re-importing the same export only asks about rows that are still undecided, including ones marked Nicht relevant before.
- New organisations from FastBill start as Lead. They start as Kunde when a staged invoice export shows a bill for that customer that is neither cancelled nor a draft.
- A new organisation from FastBill without an email address shows up in Prüfen.
- Removed the one-time spreadsheet migration (`npm run cli migrate`). It could add every organisation at once, bypassing the review queue, and it was only usable on an empty CRM.

## 0.3.12 · extension 0.4.15

Meetings from video-call invitations. Rebuild the CRM, reload the extension and refresh Gmail. The CRM adds one table on start (meeting references); no data is changed.

- When an email holds a Zoom, Microsoft Teams, Google Meet, Webex, GoTo Meeting, Whereby, Jitsi or Skype invitation, the popup shows "Also log … meeting" with the meeting date and time read from the invitation (Google Calendar subjects, "Wann:/When:/Time:/Datum:" lines). Save stores the email and a Meeting entry on that date in the organisation timeline, linked to the same contacts.
- Invitations with a join link or a date are ticked by default; a loose mention ("per Google Meet?") is offered unticked. Accept/decline replies are ignored.
- An updated invitation for the same meeting (same join link) moves the existing entry instead of adding a second one; a cancellation marks it "Abgesagt". Meetings in the future do not change the last contact date.

## 0.3.12 · extension 0.4.14

Email conversations and company addresses. Rebuild the CRM, reload the extension and refresh Gmail. The CRM adds two tables on start (conversation references and full original texts); no data is changed.

- Emails from an old Gmail conversation can be saved in any order. The first saved email remembers the conversation; every later email from it prefills that organisation, even from a new sender. The timeline orders them by their own send time.
- The popup lists the other opened messages of the conversation that are not in the CRM yet, ticked by default; Save stores them all under the same organisation. Messages Gmail has not opened (collapsed and never expanded) cannot be read; use "Expand all" in Gmail first.
- Replies are stored without the quoted history by default (Gmail quotes and Outlook "From/Sent" headers). "Include quoted history" switches it back for one email. Forwarded emails keep their content. The full loaded text is always kept in the database beside the stored reply.
- `INTERNAL_DOMAINS` (e.g. `stage.bio,jaimo-solutions.com`) marks company domains: aliases like billing@ are never suggested as client contacts, and mail sent from them is filed as sent. The popup takes the direction from the CRM.
- German phone numbers are stored as +49 (030 1234567 becomes +49 30 1234567; 00 becomes +). Other numbers keep their spelling. Duplicate checks treat both spellings as the same number.

## 0.3.12 · extension 0.4.13

Better contact and phone extraction in the Gmail popup. Reload the extension and refresh Gmail; rebuild the CRM for the role field. No database migration is required.

- Read German signature labels (T, M, Tel., Mob., Handy, Büro, Zentrale, Durchwahl) and split "Tel. … | Fax … | Mobil …" lines, dropping only the fax entry. Dates are no longer taken as phone numbers.
- Suggest sender phones from the signature block only, not from numbers mentioned in the text.
- Mark suggested numbers as "new" with an × to drop them before saving the email.
- Keep table cells apart in email text, so contact-form emails stay readable and their addresses parse correctly.
- Extract contact recognises titles, combines first and last name fields, skips company lines, and suggests role and company. The role is saved for new contacts; the company prefills the organisation search when none is selected.
- Send recipients' display names, so new contacts from To/Cc get real names.
- Ctrl/Cmd+Enter saves and continues, or saves the open contact editor.

## 0.3.10-local · extension 0.4.12

Centered the collapsed sidebar logo and placed organisation status below the name. Contact editing uses inset icons and accessible field names. The popup shows connection settings only while disconnected and no longer offers a manual animation pause control; system reduced-motion settings remain respected.

Rebuild the CRM, reload the extension and refresh Gmail. No database migration is required.

- Edit call notes and notes directly in their timeline cards. Preserve event dates, authors and contact links; audit edits and reject conflicting changes.
- Toggle a contact pencil to an X. Closing discards its draft; saving updates the card and collapses its editor without clearing the timeline or loaded older activities.
- Use StageForce confirmation dialogs inside the CRM, and the organisation creation form in FastBill imports. Browser tab-close protection still applies to unsaved work.
- Keep StageForce call buttons white in the header, contacts and expanded call cards. Timeline colors remain blue for emails, purple for calls and amber for notes in both themes.
- Include the shared contact parser in the Docker build stage and context.

Rebuild the CRM and refresh its browser tab. Extension 0.4.11 is unchanged. No database migration is required.

## 0.3.8-local · extension 0.4.11

- Edit contact names and phone numbers with the pencil in Gmail, including on already imported emails. Saving a contact writes it to the selected organisation independently of importing the email.
- Highlight contact details in an email and choose Extract contact / Kontakt extrahieren. Parsing happens locally; review the suggestion and save a new contact or enrich an existing one. Extracted contacts can be linked without changing the original sender or recipients.
- Expand CRM contact editors directly inside their cards, with single-line email and phone inputs. Separate multiple values with semicolons.
- Place a white StageForce quick-call control beside Notiz hinzufügen. It uses the first valid number of the most recently contacted person with a number, falling back to contact order. Calling and call notes use the existing flow.
- Keep expanded timeline entries open when refreshing contacts. Validate contact and email organisation associations before saving.

Rebuild the CRM and reload the extension for this update. No database migration is required.

## Extension 0.4.10

- Use a compact 1200px popup with a 70/30 desktop split and a stacked layout on small screens.
- Close by clicking outside the popup; pending call notes retain their discard confirmation, and saves in progress stay open.
- Bring the CRM’s blue/purple signal background into dark-mode popups using a bounded 20fps canvas, with pause, reduced-motion and hidden-tab handling. Dispose the renderer when the popup closes.

## Extension 0.4.9

- Keep Gmail header buttons visually identical in light and dark mode.
- Use a white-to-mint gradient, dark text and a green checkmark for saved emails.

## Extension 0.4.8

- Give saved-email buttons a bright green outline, neutral background and lightning emoji in light and dark mode.

## 0.3.7-local · extension 0.4.7

- Inset the message-direction arrow in the Gmail popup.
- Standardize CRM dropdown spacing across forms, appearance settings, call queues and imports, preserving the organisation status control.
- Match arrow colors to light/dark themes and retain native arrows in forced-colors mode.

## Extension 0.4.6 · CRM 0.3.6-local

- Failed authentication or connection checks disable email saving and show a retry action while preserving the draft.
- Save success requires an explicit CRM acknowledgement; missing or malformed responses cannot mark an email as saved.
- Worker reloads preserve an existing pairing. After reloading the extension, refresh Gmail to replace its old content-script context.

## 0.3.6-local · extension 0.4.5

- Gmail buttons distinguish saved mail (green), connection issues (amber), and messages ready to import (a brief StageForce shimmer). Click and save animations respect reduced-motion preferences.
- Disconnected buttons open connection settings; connection warnings retry when returning to Gmail or coming online.
- CRM shows the two contacts with the latest recorded email/call in this organization, with alphabetical fallback. Expand the remaining contacts when needed. An active call or contact edit prevents collapsing its controls.

## 0.3.5-local · extension 0.4.4

- Chrome toolbar and extension management use the StageForce client logo in native icon sizes.
- Organization list previews show Lead, Kunde and Partner / Agentur, including any retained legacy status.
- Added security boundary regression coverage for cookie flags, CSRF, authentication, request size, static-file isolation and SQL-like inputs.

# StageForce 0.3.4-local / extension 0.4.3

- Collapsible desktop navigation keeps the logo, icons and hover labels. Width and label transitions respect reduced motion; the chosen state is remembered.
- Tighter organisation list hides the unknown-type placeholder. Status dropdown arrow is inset.
- Extension search results overlay the form so suggestions do not move the email preview.
- Contact names fall back to readable email usernames, including shared addresses. Existing entered names remain preferred; suggested names can be edited.
- Contact editing no longer asks for a primary contact. Existing legacy selections remain stored.

# StageForce 0.3.3-local

- Organisation header contains the immediately saved Lead / Kunde / Partner / Agentur selector and editable FastBill link.
- Right column contains Gmail search, contacts, links and one general notes field with Save.
- Note drafts are retained in the current browser tab across organisation changes and reloads; save explicitly to share with colleagues. Concurrent note edits require review before overwriting.
- Add Note creates a dated timeline event alongside calls and emails; existing Notiz events also appear there. General notes edits stay in the change log.
- Existing next-step and review text remains available under Changes & Sources below the timeline.

# StageForce 0.3.2-local / extension 0.4.2

- Narrower navigation with compact spacing and visible labels.
- Create organisations from search results through a themed form with existing-name matching.
- Search and refresh shortcuts in the toolbar.
- Phone sections appear in the extension only when a number is detected or stored in the CRM.

# StageForce 0.3.1-local / extension 0.4.1

- Light, dark and system themes cover phone controls, note fields and settings.
- Extension popups follow the signed-in CRM user’s theme, with matching surfaces and static gradients.
- Add Note creates an internal note; call events use the contact phone controls.
- Schema 8 stores per-user theme preferences and preserves existing data.

# StageForce 0.3.0-local / extension 0.4.0

- Durable saved-email badges and read-only reopening from SQLite.
- 75/25 popup, bounded initial email preview, keyboard isolation.
- Signature phone suggestions and attachment metadata references.
- Click-to-dial with notes in the CRM and extension; organisation/contact saved before dialling; cancel preserves them without a call event.
- Schema 7 preserves existing users, keys and CRM records.
- 57 automated tests, typecheck, build and Chromium fixture checks pass. Live Gmail, Docker Desktop and Mac/iPhone calling require a local check.

See [Update instructions](update-local.md).

# StageForce 0.2.0-local

Local development version; not published or deployed.

- Chrome extension v0.3.0: lighter, simplified two-column popup; actual organisation search, conservative automatic matching, contact selection and optional organisation links.
- Personal revocable keys; localhost testing and later HTTPS hosting; matching sends headers only, Save sends message text.
- One atomic save for the email and related records; repeat-save protection.
- Existing CRM interface and SQLite records retained. Connection settings now pair the browser extension.
- Gmail Apps Script implementation, endpoints and installation instructions removed.
- Schema 6 adds extension credentials and drops obsolete Gmail add-on credentials. Back up before using any existing database; older binaries cannot open schema 6. Rollback requires the previous database backup.

Start with [local setup](extension-setup.md). Production data is not included.
