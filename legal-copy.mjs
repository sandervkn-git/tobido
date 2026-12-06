const supportEmail = 's.voskuilen@gmail.com';
const supportLink = { label: supportEmail, href: `mailto:${supportEmail}` };
const githubPrivacy = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';
const githubPages = 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection';
const appleSync = {
  en: { label: 'Manage iCloud sync on your devices', href: 'https://support.apple.com/en-us/118225' },
  nl: { label: 'iCloud-synchronisatie beheren', href: 'https://support.apple.com/nl-nl/118225' },
};

export const legalCopy = {
  en: {
    privacy: {
      title: 'Tobi Do Privacy Policy',
      intro: 'This policy covers Tobi Do for iPhone, iPad and Mac and this website. Tobi Do is developed by Sander Voskuilen. Effective 6 December 2026.',
      sections: [
        {
          title: 'What the app stores',
          paragraphs: [
            'Tobi Do stores the workspace you create or edit on your device. This includes lists, folders, sections, tasks and subtasks, descriptions, labels, links, attachments, templates, dates, priorities, and reminder and view preferences. The app uses this data to organise your work and schedule the reminders you set.',
            'You can manage tasks locally without a Tobi Do account. The app has no advertising or analytics trackers. Tobi Do does not operate a separate server for your workspace.',
          ],
        },
        {
          title: 'Sync and sharing through iCloud',
          paragraphs: [
            'When iCloud is available and enabled for Tobi Do, Apple CloudKit syncs eligible workspace data between devices signed in to the same Apple Account. Apple stores this data in your account’s private CloudKit database. The developer cannot access your workspace, including your tasks, lists, notes and attachments, or retrieve, provide or delete that content on your behalf.',
            'When you choose to share a list, CloudKit makes its contents available to the participants you invite. You control their access. Changes made by participants with editing access sync to the others.',
          ],
          links: [{ label: 'Apple Privacy Policy', href: 'https://www.apple.com/legal/privacy/' }, appleSync.en],
        },
        {
          title: 'Contacts and notifications',
          paragraphs: [
            'If you grant Contacts access, Tobi Do can match people in shared lists with names and photos from your address book. The app performs this lookup on your device and keeps those address book details there. Reminders use Apple’s local notification service and your device’s notification permissions.',
            'You can withdraw Contacts and notification permissions in your device settings. You can also change your iCloud sync settings and remove participants or stop sharing lists you own from the app.',
          ],
        },
        {
          title: 'Storage and deletion',
          paragraphs: [
            'Your workspace stays on your device and, with iCloud sync enabled, in CloudKit until you delete content. You can delete tasks and lists you own in the app. Synced changes reach your other devices when those devices sync. Tobi Do may keep a deletion record so the deletion can sync reliably.',
            'Turning off sync stops subsequent syncing on that device. To manage copies or backups held by Apple, use your Apple Account and iCloud settings. A participant may have kept a separate copy of information they could access while a list was shared.',
          ],
          links: [appleSync.en],
        },
        {
          title: 'Technical support correspondence',
          paragraphs: [
            'If you contact technical support, the information in your message and the details needed to reply are used and kept as long as needed for that support.',
          ],
        },
        {
          title: 'Website hosting',
          paragraphs: [
            'This website uses no advertising or analytics trackers. GitHub Pages hosts the site and logs visitors’ IP addresses for security. GitHub’s privacy statement explains how it handles that information.',
          ],
          links: [{ label: 'GitHub Pages and visitor data', href: githubPages }, { label: 'GitHub Privacy Statement', href: githubPrivacy }],
        },
      ],
    },
    support: {
      title: 'Tobi Do Support',
      intro: 'Help with Tobi Do on iPhone, iPad and Mac.',
      sections: [
        {
          title: 'Set up Quick Add and Quick View',
          paragraphs: [
            'On Mac, enable Quick Add and Quick View in Tobi Do settings. The default shortcuts are Control–Option–Space to add a task and Control–Option–V to open Quick View. You can change both shortcuts in settings.',
          ],
        },
        {
          title: 'Check iCloud sync',
          paragraphs: [
            'Check that your devices use the same Apple Account and that Tobi Do can use iCloud on each device. In Tobi Do settings, open iCloud and choose Refresh iCloud to check for changes.',
            'For a shared list, ask the owner to check whether the invitation was accepted and whether your access allows editing.',
          ],
          links: [appleSync.en],
        },
        {
          title: 'Troubleshoot reminders',
          paragraphs: [
            'Check the task’s due date and reminder setting, then check whether your device allows notifications from Tobi Do. Each device uses its own notification permissions.',
          ],
        },
        {
          title: 'Technical support',
          paragraphs: [
            'Technical support messages go to Sander Voskuilen’s Gmail inbox. He uses and keeps them as needed to answer and follow up on technical questions.',
          ],
          links: [supportLink],
        },
      ],
    },
  },
  nl: {
    privacy: {
      title: 'Privacyverklaring Tobi Do',
      intro: 'Deze verklaring geldt voor Tobi Do op iPhone, iPad en Mac en voor deze website. Sander Voskuilen ontwikkelt Tobi Do. Ingangsdatum 6 december 2026.',
      sections: [
        {
          title: 'Wat de app bewaart',
          paragraphs: [
            'Tobi Do bewaart de werkruimte die je maakt of bewerkt op je apparaat. Dat omvat lijsten, mappen, secties, taken en subtaken, beschrijvingen, labels, links, bijlagen, sjablonen, datums, prioriteiten en instellingen voor weergaven en herinneringen. De app gebruikt die gegevens om je werk te ordenen en je herinneringen te plannen.',
            'Je kunt lokaal met taken werken zonder Tobi Do-account. De app gebruikt geen advertentie- of analysetrackers. Tobi Do heeft geen eigen server voor je werkruimte.',
          ],
        },
        {
          title: 'Synchroniseren en delen via iCloud',
          paragraphs: [
            'Als iCloud beschikbaar is en je Tobi Do toegang geeft, synchroniseert Apple CloudKit de gegevens die daarvoor in aanmerking komen tussen apparaten met dezelfde Apple Account. Apple bewaart die gegevens in de privédatabase van CloudKit die bij je account hoort. De ontwikkelaar heeft geen toegang tot je werkruimte, waaronder je taken, lijsten, notities en bijlagen, en kan die inhoud niet opvragen, verstrekken of namens jou verwijderen.',
            'Als je kiest om een lijst te delen, maakt CloudKit de inhoud toegankelijk voor de deelnemers die je uitnodigt. Jij bepaalt hun toegangsrechten. Wijzigingen van deelnemers met bewerkrechten worden met de anderen gesynchroniseerd.',
          ],
          links: [{ label: 'Privacybeleid van Apple', href: 'https://www.apple.com/legal/privacy/nl/' }, appleSync.nl],
        },
        {
          title: 'Contacten en meldingen',
          paragraphs: [
            'Als je toegang tot Contacten geeft, kan Tobi Do bij deelnemers aan gedeelde lijsten een naam en foto uit je adresboek tonen. De app zoekt die gegevens op je apparaat op en houdt die adresboekgegevens lokaal. Herinneringen gebruiken het meldingssysteem van Apple en volgen de meldingsrechten op je apparaat.',
            'Je kunt de toestemming voor Contacten en meldingen intrekken in de instellingen van je apparaat. Daar kun je ook iCloud-synchronisatie beheren. In Tobi Do kun je deelnemers verwijderen of stoppen met het delen van lijsten waarvan jij de eigenaar bent.',
          ],
        },
        {
          title: 'Bewaren en verwijderen',
          paragraphs: [
            'De inhoud van je werkruimte blijft op je apparaat staan en, als synchronisatie aanstaat, in iCloud totdat je die inhoud verwijdert. Je kunt taken en lijsten waarvan jij de eigenaar bent in de app verwijderen. Gesynchroniseerde verwijderingen bereiken je andere apparaten zodra die synchroniseren. Tobi Do kan bijhouden welke items zijn verwijderd om die verwijdering betrouwbaar te synchroniseren.',
            'Als je iCloud-synchronisatie uitzet, stopt de synchronisatie op dat apparaat. Kopieën en reservekopieën die Apple bewaart, beheer je via je Apple Account en iCloud-instellingen. Een deelnemer kan een eigen kopie hebben bewaard van gegevens die eerder met diegene zijn gedeeld.',
          ],
          links: [appleSync.nl],
        },
        {
          title: 'Gegevens bij technische ondersteuning',
          paragraphs: [
            'Bij contact over technische ondersteuning worden de gegevens in je bericht en de gegevens die nodig zijn om te antwoorden gebruikt en bewaard zolang dat voor de ondersteuning nodig is.',
          ],
        },
        {
          title: 'Hosting van de website',
          paragraphs: [
            'Deze website gebruikt geen advertentie- of analysetrackers. GitHub Pages host de site en registreert IP-adressen van bezoekers voor beveiligingsdoeleinden. In het privacybeleid van GitHub lees je hoe GitHub daarmee omgaat.',
          ],
          links: [{ label: 'GitHub Pages en bezoekersgegevens', href: githubPages }, { label: 'Privacybeleid van GitHub', href: githubPrivacy }],
        },
      ],
    },
    support: {
      title: 'Tobi Do Support',
      intro: 'Hulp bij Tobi Do op iPhone, iPad en Mac.',
      sections: [
        {
          title: 'Snel toevoegen en Snel bekijken instellen',
          paragraphs: [
            'Schakel Snel toevoegen en Snel bekijken in via de instellingen van Tobi Do op de Mac. Standaard voeg je een taak toe met Control–Option–Spatie en open je Snel bekijken met Control–Option–V. Je kunt beide sneltoetsen aanpassen.',
          ],
        },
        {
          title: 'iCloud-synchronisatie controleren',
          paragraphs: [
            'Controleer of je apparaten dezelfde Apple Account gebruiken en of Tobi Do op elk apparaat iCloud mag gebruiken. Open in de instellingen van Tobi Do het onderdeel iCloud en kies Vernieuw iCloud om wijzigingen op te halen.',
            'Vraag bij een gedeelde lijst aan de eigenaar om te controleren of de uitnodiging is geaccepteerd en of je bewerkrechten hebt.',
          ],
          links: [appleSync.nl],
        },
        {
          title: 'Een herinnering komt niet aan',
          paragraphs: [
            'Controleer de deadline en de herinneringsinstelling van de taak. Kijk daarna of meldingen van Tobi Do zijn toegestaan op je apparaat. Elk apparaat gebruikt zijn eigen meldingsrechten.',
          ],
        },
        {
          title: 'Technische ondersteuning',
          paragraphs: [
            'Berichten voor technische ondersteuning komen binnen bij Sander Voskuilen via Gmail. Hij gebruikt en bewaart ze zolang dat nodig is om technische vragen te beantwoorden en op te volgen.',
          ],
          links: [supportLink],
        },
      ],
    },
  },
};
