const supportEmail = 's.voskuilen@gmail.com';
const supportLink = { label: supportEmail, href: `mailto:${supportEmail}` };
const githubPrivacy = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';
const githubPages = 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection';
const googlePrivacy = 'https://policies.google.com/privacy';
const dutchPrivacyAuthority = 'https://autoriteitpersoonsgegevens.nl/nl/zelf-doen/privacyrechten/klacht-over-gebruik-persoonsgegevens';
const appleSync = {
  en: { label: 'Manage iCloud sync on your devices', href: 'https://support.apple.com/en-us/118225' },
  nl: { label: 'iCloud-synchronisatie beheren', href: 'https://support.apple.com/nl-nl/118225' },
};

export const legalCopy = {
  en: {
    privacy: {
      title: 'Tobi Do Privacy Policy',
      intro: 'This policy covers Tobi Do for iPhone, iPad and Mac, this website, and the browser demo. Sander Voskuilen develops Tobi Do and handles its support and privacy requests. Effective 6 December 2026.',
      sections: [
        {
          title: 'What the app stores',
          paragraphs: [
            'Tobi Do stores the workspace you create or edit on your device. This includes lists, folders, tasks and subtasks, notes, links, attachments, templates, dates, priorities, and reminder and view preferences. The app uses that information to show and organise your work and to schedule the reminders you choose.',
            'You can manage tasks locally without a Tobi Do account. The app has no advertising or analytics trackers. Tobi Do does not operate a separate server for your workspace.',
          ],
        },
        {
          title: 'Sync and sharing through iCloud',
          paragraphs: [
            'When iCloud is available and enabled for Tobi Do, Apple CloudKit syncs eligible workspace data between devices signed in to the same Apple Account. Apple hosts this data in the private CloudKit database associated with your account. The developer does not have routine access to your private workspace through CloudKit.',
            'When you share a list, Apple CloudKit makes its shared contents, including tasks, notes and attachments, available to participants according to their access permissions. Apple handles the invitation and participant details for this purpose. Participants with editing access can change shared content, and those changes sync to the other participants.',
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
          title: 'Website and browser demo',
          paragraphs: [
            'You can start with an empty workspace or open the example workspace. The demo requires no sign-in and keeps changes in the memory of the open page. Your entries stay in your browser and are discarded when you reload or close the page. The demo has no connection to your native Tobi Do workspace or Apple Account.',
            'This website uses no advertising or analytics trackers. GitHub Pages hosts the site and logs visitors’ IP addresses for security. GitHub’s privacy statement explains how it handles that information.',
          ],
          links: [{ label: 'GitHub Pages and visitor data', href: githubPages }, { label: 'GitHub Privacy Statement', href: githubPrivacy }],
        },
        {
          title: 'Support email',
          paragraphs: [
            'If you email for support, Sander Voskuilen receives your email address and any information, screenshots or attachments you choose to send through Gmail. This information is used to investigate your issue, reply and follow up, and is kept for as long as needed for those purposes.',
          ],
          links: [supportLink, { label: 'Google Privacy Policy', href: `${googlePrivacy}?hl=en` }],
        },
        {
          title: 'Privacy questions and requests',
          paragraphs: [
            'Email Sander Voskuilen to ask what personal information he holds about you or to request correction or deletion. Depending on the applicable law, you may also have rights to object, restrict processing, receive a copy of your data or lodge a complaint with your local data protection authority.',
          ],
          links: [supportLink, { label: 'Dutch Data Protection Authority', href: dutchPrivacyAuthority }],
        },
      ],
    },
    support: {
      title: 'Tobi Do Support',
      intro: 'Get help with Tobi Do on iPhone, iPad and Mac. For direct support, email Sander Voskuilen.',
      sections: [
        {
          title: 'Get in touch',
          paragraphs: [
            'Include your device, operating system, Tobi Do version and what you were trying to do. If you send a screenshot, remove any private task details first.',
          ],
          links: [supportLink],
        },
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
          title: 'Request access to or deletion of data',
          paragraphs: [
            'Use Tobi Do to delete tasks and lists you own. For a privacy request involving information you’ve sent to support, email Sander Voskuilen using the address below.',
          ],
          links: [supportLink],
        },
      ],
    },
  },
  nl: {
    privacy: {
      title: 'Privacyverklaring Tobi Do',
      intro: 'Deze verklaring geldt voor Tobi Do op iPhone, iPad en Mac, deze website en de browserdemo. Sander Voskuilen ontwikkelt Tobi Do en behandelt supportvragen en privacyverzoeken. Ingangsdatum 6 december 2026.',
      sections: [
        {
          title: 'Wat de app bewaart',
          paragraphs: [
            'Tobi Do bewaart de werkruimte die je maakt of bewerkt op je apparaat. Dat omvat lijsten, mappen, taken en subtaken, notities, links, bijlagen, sjablonen, datums, prioriteiten en instellingen voor weergaven en herinneringen. De app gebruikt die gegevens om je werk te tonen en te ordenen en om de ingestelde herinneringen te plannen.',
            'Je kunt lokaal met taken werken zonder Tobi Do-account. De app gebruikt geen advertentie- of analysetrackers. Tobi Do heeft geen eigen server voor je werkruimte.',
          ],
        },
        {
          title: 'Synchroniseren en delen via iCloud',
          paragraphs: [
            'Als iCloud beschikbaar is en je Tobi Do toegang geeft, synchroniseert Apple CloudKit de gegevens die daarvoor in aanmerking komen tussen apparaten met dezelfde Apple Account. Apple bewaart deze gegevens in de privé CloudKit-database die bij je account hoort. De ontwikkelaar heeft via CloudKit geen reguliere toegang tot je privéwerkruimte.',
            'Als je een lijst deelt, maakt Apple CloudKit de gedeelde inhoud, waaronder taken, notities en bijlagen, toegankelijk voor deelnemers volgens hun rechten. Apple verwerkt hiervoor uitnodigingen en deelnemersgegevens. Deelnemers met bewerkrechten kunnen gedeelde inhoud wijzigen. Die wijzigingen worden ook bij de andere deelnemers gesynchroniseerd.',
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
          title: 'Website en browserdemo',
          paragraphs: [
            'Je kunt met een lege werkruimte starten of de voorbeeldwerkruimte openen. Je hoeft niet in te loggen. Wijzigingen blijven in het geheugen van de geopende pagina en verdwijnen als je de pagina vernieuwt of sluit. De demo heeft geen verbinding met je werkruimte in de app of je Apple Account.',
            'Deze website gebruikt geen advertentie- of analysetrackers. GitHub Pages host de site en registreert IP-adressen van bezoekers voor beveiligingsdoeleinden. In het privacybeleid van GitHub lees je hoe GitHub daarmee omgaat.',
          ],
          links: [{ label: 'GitHub Pages en bezoekersgegevens', href: githubPages }, { label: 'Privacybeleid van GitHub', href: githubPrivacy }],
        },
        {
          title: 'Support via e-mail',
          paragraphs: [
            'Als je een supportvraag mailt, ontvangt Sander Voskuilen via Gmail je e-mailadres en de informatie, schermafbeeldingen of bijlagen die je zelf meestuurt. Die gegevens worden gebruikt om je vraag te onderzoeken, te beantwoorden en op te volgen. Ze worden bewaard zolang dat daarvoor nodig is.',
          ],
          links: [supportLink, { label: 'Privacybeleid van Google', href: `${googlePrivacy}?hl=nl` }],
        },
        {
          title: 'Privacyvragen en verzoeken',
          paragraphs: [
            'Mail Sander Voskuilen als je wilt weten welke persoonsgegevens hij over je bewaart, of als je die wilt laten corrigeren of verwijderen. Afhankelijk van de toepasselijke wetgeving kun je ook bezwaar maken, de verwerking laten beperken, een kopie van je gegevens opvragen of een klacht indienen bij je toezichthouder.',
          ],
          links: [supportLink, { label: 'Autoriteit Persoonsgegevens', href: dutchPrivacyAuthority }],
        },
      ],
    },
    support: {
      title: 'Tobi Do Support',
      intro: 'Hulp bij Tobi Do op iPhone, iPad en Mac. Voor persoonlijke hulp kun je Sander Voskuilen mailen.',
      sections: [
        {
          title: 'Neem contact op',
          paragraphs: [
            'Vermeld welk apparaat, besturingssysteem en welke versie van Tobi Do je gebruikt, en beschrijf wat je probeerde te doen. Als je een schermafbeelding meestuurt, maak privégegevens dan eerst onleesbaar.',
          ],
          links: [supportLink],
        },
        {
          title: 'Quick Add en Quick View instellen',
          paragraphs: [
            'Schakel Quick Add en Quick View in via de instellingen van Tobi Do op de Mac. Standaard voeg je een taak toe met Control–Option–Spatie en open je Quick View met Control–Option–V. Je kunt beide sneltoetsen aanpassen.',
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
          title: 'Gegevens opvragen of verwijderen',
          paragraphs: [
            'Je kunt taken en lijsten waarvan jij de eigenaar bent in Tobi Do verwijderen. Voor een privacyverzoek over gegevens die je naar support hebt gestuurd, mail je Sander Voskuilen via het onderstaande adres.',
          ],
          links: [supportLink],
        },
      ],
    },
  },
};
