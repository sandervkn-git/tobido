export const email = 's.voskuilen@gmail.com';
const apple = 'https://www.apple.com/legal/privacy/';
const google = 'https://policies.google.com/privacy';
const github = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';
const pages = 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection';
const syncEN = ['Manage iCloud sync', 'https://support.apple.com/en-us/118225'];
const syncNL = ['iCloud-synchronisatie beheren', 'https://support.apple.com/nl-nl/118225'];
const mail = [email, 'mailto:' + email];

export const legalCopy = {
  nl: {
    support: {
      title: 'Hulp bij Tobi Do',
      intro: 'Stel je vraag, meld een probleem of deel een idee voor de app. Je mail gaat rechtstreeks naar Sander Voskuilen, de ontwikkelaar van Tobi Do.',
      hint: 'Vermeld bij een probleem je apparaat, de systeemversie, de versie van Tobi Do en wat er gebeurde. Verberg persoonlijke gegevens op schermafbeeldingen.',
      sections: [
        ['start', 'Hoe begin ik met Tobi Do?', [
          'Tobi Do werkt op iPhone, iPad en Mac vanaf iOS 26, iPadOS 26 en macOS 26. Voor lokale lijsten heb je geen account nodig. Maak een lijst, tik of klik op de oranje plus en typ je eerste taak.',
          'Kies een datum om de taak in Gepland te zien. Taken voor vandaag verschijnen ook in Vandaag. Met een tijdstip zet je de taak in het juiste dagdeel.'
        ]],
        ['icloud', 'Waar zijn mijn lijsten gebleven?', [
          'Controleer in Instellingen → iCloud of je de lokale lijsten of de iCloud-lijsten hebt geopend. Beide verzamelingen blijven apart bewaard. Wisselen verplaatst of verwijdert geen taken. Alleen de geopende verzameling levert taken voor widgets en herinneringen.',
          'Gebruik je iCloud? Controleer of je op elk apparaat dezelfde Apple Account gebruikt en Tobi Do toegang heeft tot iCloud. Kies in de app Instellingen → iCloud → Vernieuw iCloud. Vraag bij een gedeelde lijst de eigenaar om je uitnodiging en bewerkrechten te controleren.'
        ], [syncNL]],
        ['shortcuts', 'Hoe voeg ik een taak toe met Apple Opdrachten?', [
          'Open Opdrachten, zoek Tobi Do en kies Snel toevoegen. Geef een titel, prioriteit, datum, eventueel een tijd en een lijst op. Zet Vraag om datum uit om datum en tijd over te slaan.',
          'Voor een eigen volgorde kies je onder Taakinvoer de stappen die je nodig hebt. Koppel hun uitvoer aan Maak taak aan als laatste actie. Alleen titel en lijst zijn verplicht. Je kunt ook een vaste lijst of prioriteit invullen. Een tijd hoort altijd bij een datum.'
        ]],
        ['mac', 'Welke sneltoetsen werken op de Mac?', [
          'Schakel Snel toevoegen en Snel bekijken in bij de instellingen van Tobi Do. Met Control + Option + Spatie maak je een taak aan. Met Control + Option + V bekijk je je taken. Beide combinaties zijn aanpasbaar.',
          'In het formulier voor een nieuwe taak ga je met Tab naar het volgende veld en met Shift + Tab terug.'
        ]],
        ['reminders', 'Waarom krijg ik geen herinnering?', [
          'Open de taak en controleer de datum en de ingestelde herinnering. Controleer op elk apparaat of meldingen voor Tobi Do aanstaan en of een focusmodus ze tegenhoudt. Controleer ook of de juiste verzameling lijsten geopend is.'
        ]],
        ['updates', 'Hoe pas ik meerdere taken tegelijk aan?', [
          'Open een lijst, activeer de meervoudige selectie en selecteer de taken. Kies daarna in de actiebalk bijvoorbeeld een nieuwe lijst of prioriteit.'
        ]],
        ['data', 'Hoe beheer ik mijn gegevens?', [
          'In Instellingen → Algemeen vind je de links naar support en privacy. Lees hoe je taken verwijdert, delen stopt en toegangsrechten intrekt.'
        ], [['Gegevens beheren en verwijderen', '../privacy/#choices']]]
      ]
    },
    privacy: {
      title: 'Privacyverklaring',
      intro: 'Deze verklaring geldt voor Tobi Do op iPhone, iPad en Mac en voor deze website. Sander Voskuilen ontwikkelt Tobi Do. Bijgewerkt op 23 december 2026.',
      sections: [
        ['app', 'Wat bewaart Tobi Do?', [
          'Je kunt Tobi Do lokaal gebruiken zonder Tobi Do-account. De app heeft geen eigen server voor je taken, verkoopt geen gegevens en bevat geen advertentie- of analysetrackers.',
          'De app bewaart op je apparaat wat je invoert of wijzigt, zoals lijsten, mappen, secties, taken, subtaken, notities, links, bijlagen, labels, sjablonen, prioriteiten, datums en voorkeuren. Daarmee toont en ordent de app je werk en plant hij je herinneringen.'
        ]],
        ['icloud', 'iCloud en gedeelde lijsten', [
          'Lokale lijsten en iCloud-lijsten blijven gescheiden. Als je iCloud-lijsten gebruikt, synchroniseert Apple CloudKit de daarvoor bestemde gegevens via je Apple Account. Je eigen lijsten staan in je privéopslag bij Apple. De ontwikkelaar kan je werkruimte niet inzien, opvragen of voor je wissen.',
          'Via iCloud kunnen ook voorkeuren tussen je apparaten worden uitgewisseld. De kleuren en symbolen van vaste tabbladen zoals Vandaag kunnen ook synchroniseren als je lokale lijsten bekijkt. De inhoud van die lokale lijsten blijft op het apparaat. Bij iCloud-lijsten kunnen ook je instellingen voor herinneringen synchroniseren. Je geeft op elk apparaat apart toestemming voor meldingen.',
          'Deel je een lijst, dan krijgen de uitgenodigde deelnemers via iCloud toegang tot de inhoud, inclusief notities en bijlagen. Afhankelijk van de deelinstellingen kunnen ze ook wijzigingen aanbrengen. Namen en toegewezen taken kunnen zichtbaar zijn voor andere deelnemers.'
        ], [['Privacybeleid van Apple', apple], syncNL]],
        ['access', 'Contacten, meldingen en widgets', [
          'Geef je toestemming voor Contacten, dan kan Tobi Do de gegevens van deelnemers aan gedeelde lijsten op je apparaat vergelijken met je adresboek om namen en foto’s te tonen. Adresboekgegevens blijven op je apparaat.',
          'De app gebruikt de geopende lijsten om lokale herinneringen te plannen en widgets te vullen. Taakgegevens kunnen zichtbaar zijn op het scherm van je apparaat. Je bepaalt zelf welke widgets je plaatst en welke meldingsvoorvertoningen je toestaat.'
        ]],
        ['shortcuts', 'Apple Opdrachten en Siri', [
          'Als je een opdracht uitvoert, gebruikt Tobi Do de opgegeven waarden om taken en lijsten te zoeken, te maken of aan te passen. Je kunt resultaten doorgeven aan volgende acties, ook van andere apps. Controleer de stappen van een opdracht voordat je die uitvoert. Voor spraakinvoer via Siri gelden de instellingen en het privacybeleid van Apple.'
        ]],
        ['choices', 'Gegevens beheren en verwijderen', [
          'Taken en lijsten blijven bewaard tot je ze in de betreffende verzameling verwijdert. Verwijder eigen taken of lijsten in de app. Bij iCloud worden deze wijzigingen doorgegeven zodra de andere apparaten synchroniseren. Een verwijderregistratie kan bewaard blijven om de wijziging door te geven.',
          'Wisselen van verzameling of uitschakelen van synchronisatie wist geen opgeslagen gegevens. Beheer iCloud-opslag en reservekopieën via je Apple Account. Als eigenaar kun je deelnemers verwijderen of stoppen met delen. Eerder gemaakte kopieën bij anderen blijven mogelijk bestaan.',
          'Als er op je Mac een lokale herstelkopie van je werkruimte staat, kan die nog oudere taken en bijlagen bevatten. Een taak verwijderen uit je actieve lijst wist zo’n aparte kopie niet. Houd daar rekening mee als je gegevens herstelt.',
          'Je kunt toegang tot Contacten en meldingen intrekken in de systeeminstellingen. Verwijder widgets op je apparaat en wijzig of verwijder automatiseringen in Opdrachten.'
        ], [syncNL]],
        ['contact', 'Support en privacyvragen', [
          'Stuur je een e-mail, dan ontvangt Sander Voskuilen je e-mailadres, bericht en eventuele bijlagen via Gmail. Hij gebruikt en bewaart ze zolang dat nodig is om je vraag te beantwoorden en op te volgen. Stuur alleen informatie die nodig is om je te helpen.',
          'Mail voor privacyvragen of om inzage in of verwijdering van je correspondentie te vragen. Gebruik voor de inhoud van je lijsten de stappen hierboven.'
        ], [mail, ['Privacybeleid van Google', google]]],
        ['website', 'Website en dienstverleners', [
          'Deze site gebruikt geen advertentie- of analysetrackers. GitHub Pages verzorgt de hosting en registreert IP-adressen voor beveiliging. De weergavekeuze voor dag of nacht wordt in je browsersessie bewaard. Je kunt de keuze wissen door het tabblad te sluiten.',
          'Voor persoonsgegevens die de ontwikkelaar aan dienstverleners doorgeeft, geldt ten minste dezelfde bescherming als in deze verklaring. Hieronder lees je hoe GitHub omgaat met bezoekersgegevens.'
        ], [['Bezoekersgegevens bij GitHub Pages', pages], ['Privacybeleid van GitHub', github]]]
      ]
    }
  },
  en: {
    support: {
      title: 'Tobi Do support',
      intro: 'Ask a question, report a problem or suggest a feature. Your email goes directly to Sander Voskuilen, the developer of Tobi Do.',
      hint: 'For a bug report, include your device, operating system, Tobi Do version and what happened. Hide personal information in screenshots.',
      sections: [
        ['start', 'How do I get started?', [
          'Tobi Do runs on iPhone, iPad and Mac with iOS 26, iPadOS 26 or macOS 26 or later. You can use local lists without an account. Create a list, tap or click the orange plus and type your first task.',
          'Pick a date to see the task in Scheduled. Tasks due today also appear in Today. Set a time to put a task in the right part of your day.'
        ]],
        ['icloud', 'Where did my lists go?', [
          'In Settings → iCloud, check whether you opened on-device or iCloud lists. These are separate collections. Switching keeps both sets intact. Only the open collection provides tasks for widgets and reminders.',
          'For iCloud lists, use the same Apple Account on each device and allow Tobi Do to use iCloud. In Tobi Do, choose Settings → iCloud → Refresh iCloud. For a shared list, ask the owner to check your invitation and editing permission.'
        ], [syncEN]],
        ['shortcuts', 'How do I add a task with Apple Shortcuts?', [
          'Open Shortcuts, find Tobi Do and choose Quick Add. Enter a title, priority, date, optional time and list. Turn off Ask for Date to skip both the date and time.',
          'To choose your own order, pick actions from Task Input. Pass their outputs to Create Task as the final step. Only a title and list are required. You can also set a fixed list or priority. A time always needs a date.'
        ]],
        ['mac', 'Which keyboard shortcuts can I use on Mac?', [
          'Turn on Quick Add and Quick View in Tobi Do settings. Press Control + Option + Space to add a task or Control + Option + V to see your tasks. You can change both shortcuts.',
          'When creating a task, use Tab to move to the next field and Shift + Tab to go back.'
        ]],
        ['reminders', 'Why didn’t I get a reminder?', [
          'Check the date and reminder on the task. On each device, make sure Tobi Do can send notifications and that Focus isn’t silencing them. Check that you have the right collection of lists open.'
        ]],
        ['updates', 'How do I change several tasks at once?', [
          'Open a list, enter selection mode and select your tasks. Use the action bar to choose a new list or priority for the selection.'
        ]],
        ['data', 'How can I manage my information?', [
          'You can find support and privacy links under Settings → General. Learn how to delete tasks, stop sharing and revoke permissions.'
        ], [['Manage and delete your data', '../privacy/#choices']]]
      ]
    },
    privacy: {
      title: 'Privacy policy',
      intro: 'This policy covers Tobi Do for iPhone, iPad and Mac and this website. Tobi Do is developed by Sander Voskuilen. Updated December 23, 2026.',
      sections: [
        ['app', 'What Tobi Do stores', [
          'You can use Tobi Do locally without a Tobi Do account. The app has no separate server for your tasks, does not sell personal data and has no advertising or analytics trackers.',
          'The app stores what you enter or edit on your device, including lists, folders, sections, tasks, subtasks, notes, links, attachments, labels, templates, priorities, dates and preferences. It uses this information to display and organize your work and schedule reminders.'
        ]],
        ['icloud', 'iCloud and shared lists', [
          'On-device and iCloud lists stay separate. When you use iCloud lists, Apple CloudKit syncs eligible data through your Apple Account. Your own lists are stored in your private storage at Apple. The developer cannot access, retrieve or delete your workspace on your behalf.',
          'iCloud can also sync preferences between devices. Colors and icons for built-in tabs such as Today can sync even while you use on-device lists. The contents of those local lists stay on the device. When you use iCloud lists, reminder preferences can also sync. You control notification permission on each device.',
          'When you share a list, invited participants can access its contents through iCloud, including notes and attachments. Their permissions determine whether they can make changes. Names and task assignments may be visible to other participants.'
        ], [['Apple Privacy Policy', apple], syncEN]],
        ['access', 'Contacts, notifications and widgets', [
          'With your permission, Tobi Do can match participants in shared lists against your contacts to display names and photos. The lookup takes place on your device and your address book details stay there.',
          'Tobi Do uses open lists to schedule local reminders and populate widgets. Task information can appear on your device screen. You control which widgets you add and which notification previews you allow.'
        ]],
        ['shortcuts', 'Apple Shortcuts and Siri', [
          'When you run a shortcut, Tobi Do uses the values you supply to find, create or update tasks and lists. You can pass results to later actions, including actions from other apps. Check a shortcut’s steps before running it. Apple’s settings and privacy policy apply when you use Siri for voice input.'
        ]],
        ['choices', 'Manage and delete your data', [
          'Tasks and lists stay in their collection until you delete them. Delete your own tasks or lists in the app. For iCloud lists, deletions reach your other devices when they sync. Tobi Do may keep a deletion record to propagate the change.',
          'Switching collections or turning off sync does not erase stored data. Manage iCloud storage and backups through your Apple Account. As a list owner, you can remove participants or stop sharing. Others may retain copies they made earlier.',
          'If your Mac has a separate local recovery copy of your workspace, it may still contain older tasks and attachments. Deleting a task from your active list does not erase it from that copy. Keep this in mind when restoring data.',
          'Revoke Contacts and notification permissions in system settings. Remove widgets on your device and edit or delete automations in Shortcuts.'
        ], [syncEN]],
        ['contact', 'Support and privacy requests', [
          'If you email Sander Voskuilen, he receives your email address, message and any attachments through Gmail. He uses and keeps them as long as needed to respond and follow up. Send only the information needed to help you.',
          'Email to ask a privacy question or request access to or deletion of your correspondence. For the contents of your lists, use the steps above.'
        ], [mail, ['Google Privacy Policy', google]]],
        ['website', 'Website and service providers', [
          'This site uses no advertising or analytics trackers. GitHub Pages hosts the site and logs IP addresses for security. Your choice of day or night appearance is stored in your browser session. Close the tab to clear it.',
          'Any personal information the developer passes to service providers must receive at least the same level of protection described here. See how GitHub handles visitor information below.'
        ], [['GitHub Pages and visitor data', pages], ['GitHub Privacy Statement', github]]]
      ]
    }
  }
};
