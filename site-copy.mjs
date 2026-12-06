export const siteCopy = {
  en: {
    title: 'Tobi Do · Tasks at your fingertips',
    description: 'A keyboard-first task planner for iPhone, iPad and Mac. Capture ideas in seconds, organize your work and keep lists in sync with iCloud.',
    features: 'Features', screens: 'In the app', privacy: 'Privacy', support: 'Support',
    navigation: 'Main navigation', skip: 'Skip to content',
    platform: 'For iPhone, iPad and Mac',
    headline: ['A clear day starts', 'with a keystroke.'],
    lead: 'Capture a thought, see what’s due and move your work forward. Tobi Do keeps everyday tasks within reach of your keyboard.',
    showcaseLink: 'See the app', workspaceAlt: 'The Tobi Do workspace on Mac with a sidebar and a task list',
    keyLabel: 'Customizable shortcuts on Mac', keys: { add: 'Quick Add', view: 'Quick View', space: 'Space', control: 'Control', option: 'Option' },
    carouselTitle: 'A closer look.',
    carouselLabel: 'Feature slideshow', dotsLabel: 'Choose a feature',
    slideName: (index, count, title) => `${index} of ${count} · ${title}`,
    previous: 'Previous feature', next: 'Next feature',
    gridTitle: 'Explore every feature.',
    groups: { capture: 'Capture', organize: 'Organize', act: 'Find and update', connect: 'Devices and sharing' },
    zoom: (subject) => `Enlarge screenshot · ${subject}`,
    languageName: 'Nederlands', languageLabel: 'Bekijk de site in het Nederlands',
  },
  nl: {
    title: 'Tobi Do · Taken onder handbereik',
    description: 'Een takenplanner voor iPhone, iPad en Mac, gemaakt voor je toetsenbord. Leg ideeën vast, orden je werk en synchroniseer je lijsten via iCloud.',
    features: 'Functies', screens: 'In de app', privacy: 'Privacy', support: 'Support',
    navigation: 'Hoofdnavigatie', skip: 'Naar de inhoud',
    platform: 'Voor iPhone, iPad en Mac',
    headline: ['Grip op je dag.', 'Met je toetsenbord.'],
    lead: 'Leg een idee vast, zie wat vandaag af moet en werk je taken af. Met Tobi Do kunnen je handen op het toetsenbord blijven.',
    showcaseLink: 'Bekijk de app', workspaceAlt: 'De werkruimte van Tobi Do op de Mac met een zijbalk en een takenlijst',
    keyLabel: 'Instelbare sneltoetsen op de Mac', keys: { add: 'Snel toevoegen', view: 'Snel bekijken', space: 'Spatie', control: 'Control', option: 'Option' },
    carouselTitle: 'Een kijkje in de app.',
    carouselLabel: 'Slideshow met functies', dotsLabel: 'Kies een functie',
    slideName: (index, count, title) => `${index} van ${count} · ${title}`,
    previous: 'Vorige functie', next: 'Volgende functie',
    gridTitle: 'Ontdek alle functies.',
    groups: { capture: 'Vastleggen', organize: 'Ordenen', act: 'Vinden en wijzigen', connect: 'Apparaten en delen' },
    zoom: (subject) => `Vergroot screenshot · ${subject}`,
    languageName: 'English', languageLabel: 'View the site in English',
  },
};

export const features = [
  {
    id: 'quick-access', group: 'capture',
    en: ['Quick Add and Quick View', 'Use customizable shortcuts on Mac to add a task or see what’s due while working in another app.'],
    nl: ['Snel toevoegen en Snel bekijken', 'Gebruik instelbare sneltoetsen op de Mac om een taak toe te voegen of te zien wat er moet gebeuren terwijl je in een andere app werkt.'],
    shots: [
      { id: 'quick-add', platform: 'Mac', en: 'Quick Add with the new task fields', nl: 'Snel toevoegen met de velden voor een nieuwe taak' },
      { id: 'quick-view', platform: 'Mac', en: 'Quick View with tasks for today', nl: 'Snel bekijken met taken voor vandaag', caption: { en: 'Quick View', nl: 'Snel bekijken' } },
    ],
  },
  {
    id: 'keyboard', group: 'capture',
    en: ['Keyboard-first', 'Navigate tasks, open details and mark tasks complete with your keyboard.'],
    nl: ['Gemaakt voor je toetsenbord', 'Loop door taken, open de details en vink taken af met je toetsenbord.'],
    shots: [
      { id: 'keyboard', platform: 'Mac', en: 'Tobi Do keyboard shortcuts on Mac', nl: 'Sneltoetsen van Tobi Do op de Mac' },
    ],
  },
  {
    id: 'due-dates', group: 'capture',
    en: ['Due dates and reminders', 'Give a task a deadline and add a reminder to get a notification when you need it.'],
    nl: ['Deadlines en herinneringen', 'Geef een taak een deadline en stel een herinnering in voor het moment waarop je een melding wilt krijgen.'],
    shots: [
      { id: 'due-date-detail', platform: 'iPhone', en: 'The date and reminder on a task', nl: 'De deadline en herinnering bij een taak' },
      { id: 'due-reminders', platform: 'iPhone', en: 'The reminder time menu', nl: 'Keuzemenu voor het tijdstip van een herinnering', caption: { en: 'Reminder options', nl: 'Herinneringsopties' } },
    ],
  },
  {
    id: 'attachments', group: 'capture',
    en: ['Attachments', 'Add a file or image to a task so the material you need is right where the work is.'],
    nl: ['Bijlagen', 'Voeg een bestand of afbeelding toe aan een taak, zodat je het materiaal meteen bij de hand hebt.'],
    shots: [
      { id: 'attachments-ios', platform: 'iPad', en: 'A task with an attached example PDF', nl: 'Een taak met een voorbeeld-pdf als bijlage' },
    ],
  },
  {
    id: 'descriptions', group: 'capture',
    en: ['Formatted descriptions', 'Make task notes easier to scan with bold text, lists and other formatting.'],
    nl: ['Opgemaakte beschrijvingen', 'Maak taaknotities overzichtelijk met vetgedrukte tekst, opsommingen en andere opmaak.'],
    shots: [
      { id: 'formatting', platform: 'Mac', en: 'Formatted task notes and the formatting toolbar', nl: 'Opgemaakte taaknotities en de opmaakbalk' },
    ],
  },
  {
    id: 'views', group: 'organize',
    en: ['Kanban and list view', 'See tasks lined up in a list or move them between columns on a Kanban board.'],
    nl: ['Kanban- en lijstweergave', 'Bekijk taken onder elkaar in een lijst of verplaats ze tussen kolommen op een kanbanbord.'],
    shots: [
      { id: 'kanban-view', platform: 'iPad', en: 'Tasks arranged in Kanban columns', nl: 'Taken verdeeld over kanbankolommen' },
      { id: 'list-view', platform: 'iPad', en: 'Tasks in list view', nl: 'Taken in lijstweergave', caption: { en: 'List view', nl: 'Lijstweergave' } },
    ],
  },
  {
    id: 'templates', group: 'organize',
    en: ['List templates', 'Save the structure of a list as a template and start a new list from it whenever you need it.'],
    nl: ['Lijstsjablonen', 'Bewaar de indeling van een lijst als sjabloon en gebruik die opnieuw voor een nieuwe lijst.'],
    shots: [
      { id: 'templates', platform: 'Mac', en: 'The list template editor', nl: 'De editor voor lijstsjablonen' },
    ],
  },
  {
    id: 'folders', group: 'organize',
    en: ['Folders', 'Keep related lists together in a folder and open them from the sidebar.'],
    nl: ['Mappen', 'Houd bij elkaar horende lijsten samen in een map en open ze vanuit de zijbalk.'],
    shots: [
      { id: 'folders', platform: 'Mac', en: 'An expanded folder with lists in the sidebar', nl: 'Een uitgevouwen map met lijsten in de zijbalk' },
    ],
  },
  {
    id: 'pins', group: 'organize',
    en: ['Pinned lists', 'Pin the lists you use most to keep them in easy reach.'],
    nl: ['Vastgezette lijsten', 'Zet je meest gebruikte lijsten vast, zodat je ze snel terugvindt.'],
    shots: [
      { id: 'pinned', platform: 'Mac', en: 'A set of pinned lists', nl: 'Een groep vastgezette lijsten' },
    ],
  },
  {
    id: 'dividers', group: 'organize',
    en: ['Dividers', 'Add a divider between groups of tasks in list view or in a Kanban column.'],
    nl: ['Scheidingslijnen', 'Plaats een scheidingslijn tussen groepen taken in een lijst of in een kanbankolom.'],
    shots: [
      { id: 'list-divider', platform: 'Mac', en: 'A divider between tasks in list view', nl: 'Een scheidingslijn tussen taken in lijstweergave' },
      { id: 'board-divider', platform: 'iPad', en: 'A divider in a Kanban column', nl: 'Een scheidingslijn in een kanbankolom', caption: { en: 'Kanban', nl: 'Kanban' } },
    ],
  },
  {
    id: 'sections', group: 'organize',
    en: ['List sections', 'Group related tasks under section headings to make a long list easier to scan.'],
    nl: ['Secties in lijsten', 'Groepeer taken onder sectiekoppen, zodat je lange lijsten sneller overziet.'],
    shots: [
      { id: 'list-sections', platform: 'Mac', en: 'Tasks under separate section headings', nl: 'Taken onder verschillende sectiekoppen' },
    ],
  },
  {
    id: 'sort', group: 'act',
    en: ['Sort tasks', 'Sort the tasks in a list by priority, due date, title or label.'],
    nl: ['Taken sorteren', 'Sorteer de taken in een lijst op prioriteit, deadline, titel of label.'],
    shots: [
      { id: 'sorting', platform: 'Mac', en: 'The task sorting menu', nl: 'Het menu om taken te sorteren' },
    ],
  },
  {
    id: 'bulk-move', group: 'act',
    en: ['Move tasks in bulk', 'Select several tasks and move them to a different list or section in one step.'],
    nl: ['Taken tegelijk verplaatsen', 'Selecteer meerdere taken en verplaats ze in één keer naar een andere lijst of sectie.'],
    shots: [
      { id: 'bulk-move', platform: 'Mac', en: 'Multiple tasks selected for moving', nl: 'Meerdere taken geselecteerd om te verplaatsen' },
    ],
  },
  {
    id: 'labels', group: 'act',
    en: ['Labels', 'Give tasks color-coded labels so you can spot related work at a glance.'],
    nl: ['Labels', 'Geef taken gekleurde labels, zodat je bij elkaar horende taken in één oogopslag herkent.'],
    shots: [
      { id: 'labels', platform: 'Mac', en: 'Color-coded task labels in Tobi Do', nl: 'Gekleurde taaklabels in Tobi Do' },
    ],
  },
  {
    id: 'filters', group: 'act',
    en: ['Filters and smart lists', 'Filter a list by label, deadline or priority. Save recurring combinations in a smart list.'],
    nl: ['Filters en slimme lijsten', 'Filter een lijst op label, deadline of prioriteit. Bewaar combinaties die je vaak gebruikt in een slimme lijst.'],
    shots: [
      { id: 'filters', platform: 'Mac', en: 'Active filters and matching tasks in a list', nl: 'Actieve filters en bijbehorende taken in een lijst' },
    ],
  },
  {
    id: 'devices', group: 'connect',
    en: ['iPhone, iPad and Mac', 'Use Tobi Do at your desk, with your iPad or on your phone.'],
    nl: ['iPhone, iPad en Mac', 'Gebruik Tobi Do aan je bureau, op je iPad of onderweg op je telefoon.'],
    shots: [
      { id: 'platform-mac', platform: 'Mac', en: 'The Tobi Do workspace on Mac', nl: 'De Tobi Do-werkruimte op de Mac' },
      { id: 'platform-iphone', platform: 'iPhone', en: 'A task list in Tobi Do on iPhone', nl: 'Een takenlijst in Tobi Do op de iPhone' },
      { id: 'platform-ipad', platform: 'iPad', en: 'A project in Tobi Do on iPad', nl: 'Een project in Tobi Do op de iPad' },
    ],
  },
  {
    id: 'sync', group: 'connect',
    en: ['iCloud sync', 'Keep your lists and tasks in sync across devices using your own Apple Account.'],
    nl: ['iCloud-synchronisatie', 'Houd je lijsten en taken op verschillende apparaten gelijk via je eigen Apple Account.'],
    shots: [
      { id: 'icloud', platform: 'iPad', en: 'iCloud sync settings in Tobi Do', nl: 'Instellingen voor iCloud-synchronisatie in Tobi Do' },
    ],
  },
  {
    id: 'sharing', group: 'connect',
    en: ['Shared lists', 'Invite others to a list through iCloud. Choose who can view or edit it and keep changes in sync among participants.'],
    nl: ['Gedeelde lijsten', 'Nodig anderen via iCloud uit voor een lijst. Bepaal wie mag kijken of bewerken en houd wijzigingen voor deelnemers gesynchroniseerd.'],
    shots: [
      { id: 'sharing', platform: 'Mac', en: 'A shared list with participants and their permissions', nl: 'Een gedeelde lijst met deelnemers en hun rechten' },
    ],
  },
];
