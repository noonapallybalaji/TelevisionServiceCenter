import type { ImageKey } from './images';
import type { IconName } from '../components/Icon';

export type ServiceId = 'led' | 'lcd' | 'smart' | 'android' | '4k' | 'oled' | 'qled' | 'plasma';

export interface ServiceItem {
  title: string;
  description: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Service {
  id: ServiceId;
  /** Exact legacy URL — must not change. */
  path: string;
  name: string; // "LED TV Repair"
  shortName: string; // "LED TV"
  icon: IconName;
  image: ImageKey;
  imageAlt: string;
  cardText: string;
  heroTitle: string;
  heroText: string;
  intro: string[];
  problems: ServiceItem[];
  repairs: ServiceItem[];
  processNote: string;
  faqs: FaqItem[];
  related: ServiceId[];
  metaTitle: string;
  metaDescription: string;
}

export const SERVICES: Service[] = [
  {
    id: 'led',
    path: '/led-tv-service.html',
    name: 'LED TV Repair',
    shortName: 'LED TV',
    icon: 'tv',
    image: 'led-tv-living-room',
    imageAlt: 'LED TV on a media unit in a living room',
    cardText: 'Diagnosis and repair for LED-backlit TVs: no picture, dim screens, power faults and sound problems.',
    heroTitle: 'LED TV Repair in Secunderabad',
    heroText:
      'Dark screen, flickering picture or a TV that will not power on? We inspect LED TVs, find the cause and explain the repair before any work begins.',
    intro: [
      'LED TVs use rows of small LEDs behind an LCD panel to light the picture. When one LED strip fails, the whole screen can go dark even though sound still works. This is one of the most common faults we are asked to look at.',
      'Because LED TVs combine a backlight, a power supply, a main board and a display panel, the same symptom can have several causes. A proper inspection is the first step, so you get an accurate picture of what is wrong and what a repair involves.',
    ],
    problems: [
      { title: 'Sound but no picture', description: 'Often linked to failed backlight LED strips or a backlight driver issue.' },
      { title: 'Dim or uneven brightness', description: 'Dark patches, bright spots or a screen that is darker on one side.' },
      { title: 'TV not turning on', description: 'No standby light, clicking sounds or the TV switching off by itself.' },
      { title: 'Lines or bands on screen', description: 'Vertical or horizontal lines that can point to panel or cable faults.' },
      { title: 'No sound or distorted audio', description: 'Speaker, audio circuit or settings problems.' },
      { title: 'Ports not responding', description: 'HDMI, USB or antenna inputs that no longer detect devices.' },
    ],
    repairs: [
      { title: 'Backlight strip assessment', description: 'Checking LED strips and the backlight circuit when the screen is dark or uneven.' },
      { title: 'Power supply board', description: 'Diagnosing start-up, standby and random shutdown faults.' },
      { title: 'Main board and inputs', description: 'Troubleshooting HDMI, USB, tuner and processing issues.' },
      { title: 'Audio section', description: 'Inspecting speakers, connections and the audio circuit.' },
    ],
    processNote:
      'LED backlight repairs usually require opening the TV and removing the panel layers carefully, so we always confirm the diagnosis and estimate with you first.',
    faqs: [
      {
        q: 'My LED TV has sound but no picture. Can it be repaired?',
        a: 'In many cases this points to a backlight fault, which can often be addressed. Shine a torch close to the screen: if you can faintly see the picture, the backlight is the likely cause. Contact us with your brand and model so we can advise on the next step.',
      },
      {
        q: 'Is it worth repairing an LED TV instead of replacing it?',
        a: 'It depends on the fault, the TV size and the cost of parts. After diagnosis we explain the estimate so you can decide. You are never asked to proceed without your approval.',
      },
      {
        q: 'Can you repair a cracked LED TV screen?',
        a: 'A physically cracked panel usually needs a full panel replacement, which can be expensive and depends on availability for your model. Contact us with the model number and we will let you know what is possible.',
      },
      {
        q: 'How do I book an LED TV repair?',
        a: 'Call or WhatsApp us on +91 70753 12340, or use the online booking form. Sharing a photo of the problem helps us understand it faster.',
      },
    ],
    related: ['lcd', 'smart', '4k'],
    metaTitle: 'LED TV Repair in Secunderabad | Television Service Center',
    metaDescription:
      'LED TV repair in Secunderabad for no picture, backlight faults, power problems, screen lines and sound issues. Call or WhatsApp +91 70753 12340 to book an inspection.',
  },
  {
    id: 'lcd',
    path: '/lcd-tv-service.html',
    name: 'LCD TV Repair',
    shortName: 'LCD TV',
    icon: 'monitor',
    image: 'tv-board-testing',
    imageAlt: 'Technician testing an LCD TV circuit board with a multimeter',
    cardText: 'Help for older and current LCD TVs with flickering, faded pictures, lines and power issues.',
    heroTitle: 'LCD TV Repair Services',
    heroText:
      'Many LCD TVs still have years of use left in them. We diagnose flickering, faded pictures, lines and power faults so you can make an informed repair decision.',
    intro: [
      'LCD TVs have been in homes for many years, and some older models use fluorescent (CCFL) backlights instead of LEDs. Faults in these TVs often come from ageing power components, inverter boards or loose internal connections.',
      'Our first step is a careful inspection to identify whether the issue is in the power section, the backlight, the main board or the panel itself. We then explain what repair is realistic for your TV and what it is likely to cost.',
    ],
    problems: [
      { title: 'Flickering picture', description: 'Screen brightness pulsing or flashing, common in ageing backlight circuits.' },
      { title: 'Faded or washed-out colours', description: 'Picture quality that has slowly declined over time.' },
      { title: 'Vertical or horizontal lines', description: 'Lines that appear constantly or come and go.' },
      { title: 'Picture appears then disappears', description: 'Screen lights up for a few seconds and goes dark.' },
      { title: 'Power and standby problems', description: 'TV stuck in standby or not responding to the power button.' },
    ],
    repairs: [
      { title: 'Inverter and backlight circuits', description: 'For CCFL-lit LCD TVs where the picture flashes or vanishes.' },
      { title: 'Power section repair', description: 'Checking ageing components that affect start-up and stability.' },
      { title: 'Internal connections and cables', description: 'Inspecting ribbon cables and connectors linked to lines and distortion.' },
      { title: 'Main board diagnosis', description: 'Locating faults that affect inputs, picture processing or menus.' },
    ],
    processNote:
      'For older LCD models, some parts may be harder to source. If a part is not readily available, we tell you before any repair is agreed.',
    faqs: [
      {
        q: 'Do you repair older LCD TVs?',
        a: 'Yes, we look at older LCD models too. Part availability varies by model and age, so we confirm what is possible after inspection.',
      },
      {
        q: 'Why does my LCD TV picture flash and then go dark?',
        a: 'This is often related to the backlight or inverter circuit, but power faults can cause it too. A diagnosis is needed to confirm the cause.',
      },
      {
        q: 'Can lines on an LCD screen be fixed?',
        a: 'Some lines are caused by loose or faulty connections, which can often be addressed. Lines caused by panel damage may need a panel replacement. We explain which applies after inspection.',
      },
      {
        q: 'How are LCD TV repair charges decided?',
        a: 'Charges depend on the fault found, the parts required and the work involved. We share an estimate after diagnosis and wait for your approval.',
      },
    ],
    related: ['led', 'plasma', '4k'],
    metaTitle: 'LCD TV Repair Services | Television Service Center, Secunderabad',
    metaDescription:
      'LCD TV repair for flickering, faded pictures, screen lines, inverter and power faults. Diagnosis and estimate before repair. Call +91 70753 12340.',
  },
  {
    id: 'smart',
    path: '/smart-tv-service.html',
    name: 'Smart TV Repair',
    shortName: 'Smart TV',
    icon: 'wifi',
    image: 'smart-tv-remote',
    imageAlt: 'Remote control pointed at a smart TV menu',
    cardText: 'Fixes for Wi-Fi drops, freezing menus, app problems, boot loops and smart TV hardware faults.',
    heroTitle: 'Smart TV Repair Services',
    heroText:
      'When your smart TV freezes, restarts, drops Wi-Fi or will not load apps, we help find out whether it is a settings, software or hardware problem.',
    intro: [
      'Smart TVs are small computers as well as displays. Alongside the usual picture, sound and power components, they rely on software, memory and network hardware. That means some problems can be fixed with a reset or update, while others need board-level repair.',
      'We start by understanding the symptoms, then check settings, software behaviour and the relevant hardware. You get a clear explanation of the cause and the options before any paid repair work starts.',
    ],
    problems: [
      { title: 'Wi-Fi keeps disconnecting', description: 'TV cannot find networks or loses the connection repeatedly.' },
      { title: 'Freezing or slow menus', description: 'Laggy interface, delayed remote response or frequent hangs.' },
      { title: 'Stuck on logo or restarting', description: 'Boot loops where the TV never reaches the home screen.' },
      { title: 'Apps not opening or crashing', description: 'Streaming apps failing to load, update or play.' },
      { title: 'Picture or sound faults', description: 'Display and audio problems that affect any TV, smart or not.' },
    ],
    repairs: [
      { title: 'Software and settings check', description: 'Resets, updates and configuration checks where appropriate.' },
      { title: 'Network hardware diagnosis', description: 'Investigating Wi-Fi and LAN connectivity faults.' },
      { title: 'Main board and memory', description: 'Diagnosing boot loops and freezes linked to hardware.' },
      { title: 'Display and audio repair', description: 'Backlight, power and sound faults on smart TVs.' },
    ],
    processNote:
      'Before you contact us, note your TV brand and model and when the problem started. If the TV still works partly, a photo or short video of the error helps.',
    faqs: [
      {
        q: 'Will a factory reset fix my smart TV?',
        a: 'Sometimes. A reset can clear software problems but will remove your apps and settings. If it does not help, or the TV cannot reach the menu, a hardware check is needed.',
      },
      {
        q: 'My smart TV is stuck on the logo screen. What does that mean?',
        a: 'This is usually a software or main board issue. It needs diagnosis to confirm whether a software recovery or a board repair is required.',
      },
      {
        q: 'Can you fix Wi-Fi problems on a smart TV?',
        a: 'We check the TV settings, the software and the network hardware inside the TV. If the issue is with your home internet or router, we will let you know.',
      },
      {
        q: 'Do you repair all smart TV brands?',
        a: 'Please share your brand and model when you contact us, and we will confirm whether we can help with your TV.',
      },
    ],
    related: ['android', '4k', 'led'],
    metaTitle: 'Smart TV Repair Services | Television Service Center',
    metaDescription:
      'Smart TV repair for Wi-Fi problems, freezing, boot loops, app crashes, picture and sound faults. Book online or call +91 70753 12340.',
  },
  {
    id: 'android',
    path: '/Android-tv-service.html',
    name: 'Android TV Repair',
    shortName: 'Android TV',
    icon: 'smartphone',
    image: 'android-tv-apps',
    imageAlt: 'Android-style TV home screen with streaming apps',
    cardText: 'Support for Android and Google TV models: slow performance, app crashes, updates and boot issues.',
    heroTitle: 'Android TV Repair Services',
    heroText:
      'Android and Google TV models can slow down, crash apps or get stuck during updates. We diagnose software and hardware causes and explain your options clearly.',
    intro: [
      'Android TVs run a full operating system with app stores, voice search and casting. Over time, limited storage, failed updates or hardware faults can make them slow, unstable or unable to start.',
      'We look at both sides: the software behaviour, storage and update status, and the physical hardware such as the main board, power supply and display. That way, you are not paying for a board repair when a software recovery is enough, or vice versa.',
    ],
    problems: [
      { title: 'Very slow performance', description: 'Lag across menus and apps, often after updates or as storage fills up.' },
      { title: 'Apps crashing or "storage full"', description: 'Apps closing unexpectedly or failing to install or update.' },
      { title: 'Stuck during a software update', description: 'Updates that freeze, fail or leave the TV unusable.' },
      { title: 'Boot loop on startup', description: 'Repeated restarts or a TV stuck on the startup animation.' },
      { title: 'Voice remote or casting issues', description: 'Remote pairing, voice search or casting not working.' },
      { title: 'Display or sound faults', description: 'Hardware problems with the screen or audio.' },
    ],
    repairs: [
      { title: 'Software recovery', description: 'Reset and recovery procedures where suitable for your model.' },
      { title: 'Storage and performance', description: 'Identifying storage, app and update issues that slow the TV.' },
      { title: 'Main board diagnosis', description: 'For boot loops and crashes that software steps cannot fix.' },
      { title: 'Remote and connectivity', description: 'Pairing, Bluetooth and network-related troubleshooting.' },
    ],
    processNote:
      'If your TV still turns on, note any error messages and the software version from the settings menu. It helps speed up diagnosis.',
    faqs: [
      {
        q: 'Why is my Android TV so slow?',
        a: 'Common reasons include low free storage, many background apps or a problematic update. Hardware issues can also cause slowness. A check helps identify the cause.',
      },
      {
        q: 'My Android TV failed during an update. Can it be recovered?',
        a: 'In many cases a recovery procedure is possible, depending on the model and what went wrong. If a hardware fault caused the failure, board-level repair may be needed.',
      },
      {
        q: 'Will I lose my apps and accounts?',
        a: 'Some software recovery steps reset the TV, which removes apps and sign-ins. We will tell you before doing anything that erases your data.',
      },
      {
        q: 'Is an Android TV repair different from a regular smart TV repair?',
        a: 'The hardware is similar, but Android TVs have their own software, update and recovery process. We take this into account during diagnosis.',
      },
    ],
    related: ['smart', 'qled', '4k'],
    metaTitle: 'Android TV Repair Services | Television Service Center',
    metaDescription:
      'Android and Google TV repair for slow performance, app crashes, failed updates, boot loops and hardware faults. Call or WhatsApp +91 70753 12340.',
  },
  {
    id: '4k',
    path: '/4k-tv-service.html',
    name: '4K TV Repair',
    shortName: '4K TV',
    icon: 'layers',
    image: 'technician-tv-panel',
    imageAlt: 'Technician working on the rear of a large 4K TV',
    cardText: 'Diagnosis for 4K Ultra HD TVs: HDMI and HDR issues, picture faults, panel lines and power problems.',
    heroTitle: '4K Ultra HD TV Repair',
    heroText:
      'Large 4K TVs pack advanced processing, HDR and high-bandwidth inputs. We diagnose picture, input and power faults with the care these screens need.',
    intro: [
      '4K TVs display four times the detail of Full HD, which means more demanding processing boards, high-speed panel connections and HDMI inputs that must handle 4K and HDR signals. Faults in any of these can show up as lines, flickering, no signal or a blank screen.',
      'Larger 4K screens are also delicate to open and handle. We take time to inspect the TV properly and explain whether the fault lies in the power supply, main board, timing control (T-con) circuit, backlight or panel.',
    ],
    problems: [
      { title: 'No signal on HDMI', description: '4K sources such as set-top boxes or consoles not detected.' },
      { title: 'Lines, blocks or ghosting', description: 'Picture distortion that may come from boards or panel connections.' },
      { title: 'HDR content looks wrong', description: 'Washed-out or overly dark picture when playing HDR content.' },
      { title: 'Half screen dark', description: 'One half or section of the screen not displaying properly.' },
      { title: 'Power and restart issues', description: 'TV switching off, restarting or not starting at all.' },
    ],
    repairs: [
      { title: 'HDMI and input diagnosis', description: 'Testing ports, settings and the input circuitry.' },
      { title: 'T-con and panel connections', description: 'Checking the circuits that drive the display panel.' },
      { title: 'Backlight assessment', description: 'Investigating dark, dim or uneven areas of the screen.' },
      { title: 'Power and main board', description: 'Locating faults behind start-up and stability problems.' },
    ],
    processNote:
      'Big screens need careful handling. If your TV is large or wall-mounted, mention its size and mounting when you book so we can plan the inspection.',
    faqs: [
      {
        q: 'My 4K TV shows "no signal" from my set-top box. Is it the TV?',
        a: 'Not always. HDMI cables, source settings and HDMI port settings can cause this. If those check out, the TV input circuit may need diagnosis.',
      },
      {
        q: 'Can you repair lines on a 4K TV?',
        a: 'Lines may come from the T-con board, panel cables or the panel itself. After inspection, we explain the likely cause and whether repair is practical.',
      },
      {
        q: 'Do you handle large 4K TVs?',
        a: 'Please tell us the screen size and whether it is wall-mounted when you contact us, so we can discuss the best way to inspect it.',
      },
      {
        q: 'How long does a 4K TV repair take?',
        a: 'Repair time depends on the fault and part availability. We give you an expected timeline along with the estimate.',
      },
    ],
    related: ['led', 'oled', 'qled'],
    metaTitle: '4K TV Repair | Ultra HD TV Service | Television Service Center',
    metaDescription:
      '4K Ultra HD TV repair for HDMI no-signal, lines, HDR picture issues, backlight and power faults. Diagnosis and estimate first. Call +91 70753 12340.',
  },
  {
    id: 'oled',
    path: '/oled-tv-service.html',
    name: 'OLED TV Repair',
    shortName: 'OLED TV',
    icon: 'sun',
    image: 'oled-tv-living-room',
    imageAlt: 'Slim OLED-style TV mounted in a modern living room',
    cardText: 'Careful diagnosis for OLED TVs: image retention, flickering, colour faults and power problems.',
    heroTitle: 'OLED TV Repair Services',
    heroText:
      'OLED TVs deliver deep blacks and vivid colour, but their thin panels need careful handling. We diagnose retention, flicker, colour and power faults methodically.',
    intro: [
      'Unlike LED and LCD TVs, OLED TVs have no backlight. Each pixel produces its own light, which allows ultra-thin designs and perfect blacks. It also means the faults are different: image retention, uneven colour or panel-driving issues rather than backlight failure.',
      'OLED panels are thin and fragile, and replacement panels can be a significant cost. We focus on accurate diagnosis first, so you understand whether the fault is in a board that can be repaired or in the panel itself.',
    ],
    problems: [
      { title: 'Image retention or burn-in', description: 'Faint logos or shapes that remain visible on screen.' },
      { title: 'Flickering or dimming', description: 'Brightness changes that are not caused by picture settings.' },
      { title: 'Colour tint or uneven areas', description: 'Pink, green or discoloured patches or bands.' },
      { title: 'TV turns off by itself', description: 'Unexpected shutdowns or failure to start.' },
      { title: 'Lines across the screen', description: 'Fine vertical or horizontal lines on the panel.' },
    ],
    repairs: [
      { title: 'Panel and settings assessment', description: 'Checking panel maintenance features and picture settings first.' },
      { title: 'Power supply diagnosis', description: 'For shutdowns and start-up failures.' },
      { title: 'Main board and T-con checks', description: 'Diagnosing board faults behind lines and colour issues.' },
      { title: 'Repair or replace guidance', description: 'Honest advice when a panel fault makes repair uneconomical.' },
    ],
    processNote:
      'Avoid pressing on the screen or cleaning it with harsh liquids. A photo of the problem, taken straight on, helps us judge the issue before inspection.',
    faqs: [
      {
        q: 'Can OLED burn-in be repaired?',
        a: 'Mild image retention can sometimes reduce using the TV’s built-in panel refresh features. Permanent burn-in generally means the panel itself is affected. We can assess the TV and explain your options.',
      },
      {
        q: 'Why does my OLED TV switch off by itself?',
        a: 'It can be a power supply or board fault, or a protection feature reacting to a problem. It needs diagnosis to confirm.',
      },
      {
        q: 'Are OLED repairs expensive?',
        a: 'It depends on the fault. Board-level repairs typically cost less than a panel replacement. We share an estimate after diagnosis, so you can decide.',
      },
      {
        q: 'How should I transport an OLED TV?',
        a: 'Keep it upright, avoid pressure on the screen and use the original box if you have it. Contact us before moving the TV so we can advise.',
      },
    ],
    related: ['qled', '4k', 'smart'],
    metaTitle: 'OLED TV Repair Services | Television Service Center',
    metaDescription:
      'OLED TV repair for image retention, flickering, colour tint, lines and power faults. Careful diagnosis and clear estimates. Call +91 70753 12340.',
  },
  {
    id: 'qled',
    path: '/qled-tv-service.html',
    name: 'QLED TV Repair',
    shortName: 'QLED TV',
    icon: 'cpu',
    image: 'tv-mainboard-closeup',
    imageAlt: 'Close-up of a TV main board with a ribbon cable connector',
    cardText: 'Repairs for QLED TVs: backlight and local dimming faults, software glitches and display issues.',
    heroTitle: 'QLED TV Repair Services',
    heroText:
      'QLED TVs combine an LED backlight with quantum dot technology. We diagnose backlight, local dimming, software and board faults to restore your picture.',
    intro: [
      'QLED is an LED-backlit LCD TV with an added quantum dot layer for brighter, more saturated colour. Many models use full-array or mini-LED backlights with local dimming, which adds more zones and electronics that can fail.',
      'Typical QLED faults include dark zones, uneven brightness, flickering and software problems on the smart platform. We inspect the TV systematically and explain the cause, estimate and options before any repair begins.',
    ],
    problems: [
      { title: 'Dark zones or blotches', description: 'Sections of the screen that stay dim, often backlight-related.' },
      { title: 'Blooming or flicker', description: 'Halos around bright objects or flickering dimming zones.' },
      { title: 'No picture with sound', description: 'Screen stays black while audio continues to play.' },
      { title: 'Software glitches', description: 'Freezing menus, app issues or settings that do not save.' },
      { title: 'Colour faults', description: 'Strong tints or colour bands across the picture.' },
    ],
    repairs: [
      { title: 'Backlight and dimming zones', description: 'Assessing LED arrays and the local dimming circuit.' },
      { title: 'Power and driver boards', description: 'Diagnosing boards that power the backlight and panel.' },
      { title: 'Main board and software', description: 'Addressing smart platform and processing faults.' },
      { title: 'Panel and connection checks', description: 'Inspecting cables and the panel for colour and line faults.' },
    ],
    processNote:
      'Before booking, try a picture test from the TV menu if available, and note whether the fault appears on all inputs. It helps narrow the cause.',
    faqs: [
      {
        q: 'Is a QLED TV repaired differently from an LED TV?',
        a: 'QLED TVs are LED-backlit, so many repairs are similar. However, local dimming and quantum dot layers need extra care when the TV is opened.',
      },
      {
        q: 'Why are there dark patches on my QLED screen?',
        a: 'Dark zones commonly relate to the backlight or dimming circuit. A diagnosis confirms which part is responsible.',
      },
      {
        q: 'Can software problems on a QLED TV be fixed?',
        a: 'Many software issues can be resolved through updates or resets. If they keep returning, the main board may need inspection.',
      },
      {
        q: 'Which QLED brands do you work on?',
        a: 'Share your brand and model number when you enquire and we will confirm whether we can assist.',
      },
    ],
    related: ['led', 'oled', 'android'],
    metaTitle: 'QLED TV Repair Services | Television Service Center',
    metaDescription:
      'QLED TV repair for dark zones, local dimming faults, no picture, software glitches and colour issues. Call or WhatsApp +91 70753 12340.',
  },
  {
    id: 'plasma',
    path: '/plasma-tv-service.html',
    name: 'Plasma TV Repair',
    shortName: 'Plasma TV',
    icon: 'zap',
    image: 'circuit-board-macro',
    imageAlt: 'Close-up of a circuit board being soldered',
    cardText: 'Assessment of older plasma TVs: no picture, clicking at start-up, burn-in and board faults.',
    heroTitle: 'Plasma TV Repair Services',
    heroText:
      'Plasma TVs are no longer made, but many still give a great picture. We assess common plasma faults and give honest advice on whether repair makes sense.',
    intro: [
      'Plasma TVs use small cells of gas to produce light, and they rely on several high-voltage driver boards to work. When one of these boards fails, the TV may click, blink its standby light or show no picture.',
      'As plasma production has ended, part availability is the key question for any repair. We inspect the TV, identify the faulty section and tell you clearly whether parts are obtainable and whether the repair is worthwhile.',
    ],
    problems: [
      { title: 'Clicking, then no picture', description: 'TV tries to start but shuts down, often a board fault.' },
      { title: 'Blinking standby light', description: 'Fault codes indicated by flashing LEDs.' },
      { title: 'Burn-in or ghost images', description: 'Static images that remain faintly visible.' },
      { title: 'Colour distortion', description: 'Discoloured areas, noise or sparkling pixels.' },
      { title: 'No sound or buzzing', description: 'Audio faults or buzzing from the TV.' },
    ],
    repairs: [
      { title: 'Driver board diagnosis', description: 'Checking the high-voltage boards that drive the panel.' },
      { title: 'Power supply repair', description: 'Addressing start-up and shutdown faults.' },
      { title: 'Fault code reading', description: 'Using standby-light patterns to narrow down the cause.' },
      { title: 'Repair feasibility advice', description: 'Clear guidance on part availability and value.' },
    ],
    processNote:
      'Plasma panels are heavy and hold high voltages internally. Please do not open the TV yourself; contact us with the brand, model and symptoms instead.',
    faqs: [
      {
        q: 'Do you still repair plasma TVs?',
        a: 'We can assess plasma TVs. Whether a repair is possible depends mainly on the fault and the availability of parts for your model.',
      },
      {
        q: 'My plasma TV clicks and the light blinks. What does that mean?',
        a: 'The TV has likely detected a fault and shut down to protect itself. Counting the blinks can help identify the faulty board. Contact us with the details.',
      },
      {
        q: 'Is it worth repairing a plasma TV?',
        a: 'Sometimes, especially for well-kept, larger models. We give honest advice after diagnosis so you can decide.',
      },
      {
        q: 'Can plasma burn-in be removed?',
        a: 'Light image retention may fade with use. Deep burn-in usually cannot be reversed because it affects the panel cells.',
      },
    ],
    related: ['lcd', 'led', 'oled'],
    metaTitle: 'Plasma TV Repair Services | Television Service Center',
    metaDescription:
      'Plasma TV repair assessment for clicking with no picture, blinking standby lights, board faults and burn-in. Honest repair advice. Call +91 70753 12340.',
  },
];

export const SERVICE_BY_ID = Object.fromEntries(SERVICES.map((s) => [s.id, s])) as Record<ServiceId, Service>;

export const TV_TYPE_OPTIONS = [...SERVICES.map((s) => ({ value: s.id, label: s.shortName })), { value: 'not-sure', label: 'Not sure' }];
