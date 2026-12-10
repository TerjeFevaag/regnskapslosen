// Short texts are from the client's old site. The longer "intro" and "points"
// are draft copy based on those texts and must be reviewed by the client.
export type Service = {
  slug: string;
  title: string;
  /** Short title used in FAQ heading when the full title is too long (e.g. "Regnskap" vs "Regnskap fra A til Å"). */
  shortTitle?: string;
  text: string;
  metaDescription: string;
  intro: string[];
  points: string[];
  forWho: string;
  /** Photo in /public/images (without extension) used on cards and in the page hero. */
  image: { name: string; alt: string; position?: string };
  /** Team member image key (e.g. "team-grete-orsal") shown in the contact-person aside. Overrides auto-rotation. */
  teamMember?: string;
  /** Draft FAQ copy – must be reviewed by the client. */
  faqs: Faq[];
};

export type Faq = { q: string; a: string; link?: { text: string; href: string } };

export const SERVICES: Service[] = [
  {
    slug: "regnskap",
    title: "Regnskap fra A til Å",
    shortTitle: "Regnskap",
    text: "Du skal ikke bruke en dag mer enn nødvendig på regnskapet. Vi tar alt det løpende – og sier fra hvis noe krever din oppmerksomhet.",
    metaDescription:
      "Komplett regnskapsføring for bedrifter i hele Norge. Autorisert regnskapsfører tar seg av alt fra bilag til årsregnskap i Tripletex — ta kontakt for en uforpliktende prat.",
    intro: [
      "Mange bedriftseiere bruker mer tid enn de burde på regnskapet – eller oppdager for sent at noe er feil. Forsinkede bilag, glemt mva-melding og et regnskap som ikke stemmer skaper stress og kan koste penger.",
      "Vi tar over det løpende arbeidet: bokføring, lønnskjøring, mva-meldinger og årsoppgjør. Du får en fast kontaktperson hos oss i Kristiansund som kjenner virksomheten din, og tilgang til egne tall i Tripletex når du vil.",
    ],
    points: [
      "Løpende bokføring og bankavstemming",
      "Lønnskjøring og feriepengeberegning",
      "Mva-meldinger og skattefrister – vi passer på dem for deg",
      "Årsregnskap og årsoppgjør",
      "Forklaring av tallene – på et språk du forstår",
    ],
    forWho:
      "Bedrifter fra enkeltpersonforetak til aksjeselskap som vil ha et regnskap de kan stole på – og slippe å tenke på det til hverdag.",
    image: { name: "radgivning-kunde", alt: "Autorisert regnskapsfører fra Regnskapslosen i møte med bedriftskunde ved skrivebordet", position: "center" },
    teamMember: "team-grete-orsal",
    faqs: [
      { q: "Hva er grensen for mva-registrering?", a: "Du må registrere deg i Merverdiavgiftsregisteret når omsetningen de siste 12 månedene overstiger 50 000 kroner. Vi hjelper deg å vurdere når det er aktuelt og registrerer deg." },
      { q: "Hva skjer hvis vi ikke leverer mva-meldingen i tide?", a: "Skatteetaten ilegger forsinkelsesgebyr, og renter kan løpe fra fristen. Vi følger opp alle frister for deg slik at det ikke skjer." },
      { q: "Kan jeg trekke fra mva på alle kjøp?", a: "Nei, bare kjøp som brukes i den mva-pliktige virksomheten gir rett til fradrag. Du har for eksempel ikke fradragsrett for mva på mat, representasjon eller kjøp til privat bruk. Vi veileder deg på hva som er fradragsberettiget." },
      { q: "Hvem leverer skattemeldingen for bedriften min?", a: "For aksjeselskap leverer vi næringsoppgaven som del av årsoppgjøret. For enkeltpersonforetak inngår næringsoppgaven i din personlige skattemelding, og vi hjelper deg med den." },
      { q: "Hva skjer hvis vi har etterslep i regnskapet?", a: "Vi hjelper deg å rydde opp. Vi vurderer situasjonen, legger en plan og kommer à jour. Det er bedre å ta tak i det tidlig enn å la det hope seg opp." },
      { q: "Holder dere til i Kristiansund, eller jobber dere over hele landet?", a: "Vi holder til på Storgata 2 i Kristiansund, men jobber digitalt med bedrifter i hele landet. Med Tripletex og digital bilagsflyt er det ingen praktisk forskjell om du er i Kristiansund, Trondheim eller Oslo — du har samme faste kontaktperson og samme tilgang til tallene dine uansett." },
    ],
  },
  {
    slug: "digitalisering-og-optimalisering",
    title: "Digitalisering og optimalisering",
    text: "Manuelt arbeid, dobbeltregistrering og rutiner ingen har sett på siden de ble laget koster mer enn du tror. Vi finner ut hva som kan forbedres – og gjør det.",
    metaDescription:
      "Digitaliser økonomirutinene og spar tid. Regnskapslosen hjelper bedrifter i hele Norge med automatisering, systemvalg og smartere arbeidsflyt i hverdagen.",
    intro: [
      "Digitalisering og optimalisering er der Regnskapslosen startet. Fra Kristiansund har vi hjulpet bedrifter over hele landet finne arbeidsoppgaver som kan automatiseres, systemer som snakker bedre sammen, og rutiner som faktisk holder i hverdagen.",
      "Vi kartlegger hva som faktisk er problemet, setter opp systemene riktig og sørger for at alle som bruker dem vet hvordan. Mange bedrifter opplever at oppgaver som tok en dag i måneden krymper til en time.",
    ],
    points: [
      "Kartlegging av hva som kan automatiseres eller forbedres",
      "Oppsett og konfigurasjon av Tripletex",
      "Integrasjoner mellom eksisterende systemer",
      "Opplæring og oppfølging frem til det sitter",
    ],
    forWho:
      "Bedrifter som bruker mye tid på manuelt arbeid, eller som vil få mer ut av systemene de allerede har.",
    image: { name: "mote-tripletex", alt: "Regnskapslosens team i møterommet, med Tripletex på skjermen", position: "center" },
    teamMember: "team-anna-dillan",
    faqs: [
      { q: "Er digitale bilag godkjent?", a: "Ja. Bildet av en kvittering er godkjent som bilag så lenge det er leselig og viser dato, beløp, mva og leverandør. I Tripletex kan du ta bilde med mobilen og sende det rett inn." },
      { q: "Hva kan automatiseres i Tripletex?", a: "Bankavlesing, kreditorfaktura, bilagsflyt og purringer kan i stor grad automatiseres. Nøyaktig hva som passer for din bedrift avhenger av størrelse og rutiner, og det ser vi på sammen.", link: { text: "Les mer om Tripletex →", href: "/tripletex" } },
      { q: "Kan vi koble nettbutikken vår til Tripletex?", a: "Tripletex har integrasjoner mot blant annet WooCommerce, Shopify og flere faktureringssystemer. Vi hjelper deg å sette opp koblingen og teste at tallene stemmer." },
      { q: "Hva koster det å bytte regnskapssystem?", a: "Tripletex-lisensen er rimelig, og byttet er gratis. Overgangen er enklere enn mange tror — vi setter det opp og viser deg det nødvendige, slik at du ikke mister historikk og at driften ikke stopper opp." },
      { q: "Hvem eier dataene i systemet?", a: "Det gjør du. Tripletex er et norsk system med servere i Norge, og dataene dine tilhører deg, ikke systemleverandøren eller oss." },
      { q: "Holder dere til i Kristiansund, eller jobber dere over hele landet?", a: "Vi holder til på Storgata 2 i Kristiansund, men jobber digitalt med bedrifter i hele landet. Med Tripletex og digital bilagsflyt er det ingen praktisk forskjell om du er i Kristiansund, Trondheim eller Oslo — du har samme faste kontaktperson og samme tilgang til tallene dine uansett." },
    ],
  },
  {
    slug: "strukturering",
    title: "Strukturering",
    text: "Uklare rutiner og ansvar koster tid og skaper unødvendige feil. Vi setter opp et system der alle vet hva de skal gjøre – og når.",
    metaDescription:
      "Uklare rutiner koster tid og penger. Regnskapslosen setter opp klare ansvarslinjer, faste prosesser og oversikt over frister for bedrifter i hele Norge.",
    intro: [
      "Mange bedrifter samler opp bilag, glemmer frister og er usikre på hvem som egentlig har ansvar for hva i regnskapet. Strukturering handler om å rydde opp i det – og holde det ryddig.",
      "Vi kartlegger hvordan dere jobber i dag, finner flaskehalsene og lager et opplegg som fungerer i hverdagen. Resultatet er færre overraskelser, bedre kontroll og et regnskap som er klart når det skal være det.",
    ],
    points: [
      "Kartlegging av dagens rutiner og ansvarsfordeling",
      "Faste rutiner for bilag og innrapportering",
      "Oversikt over frister og rapporteringsplikter",
      "Tydelig oppgavefordeling mellom deg og oss",
    ],
    forWho:
      "Voksende bedrifter og nye AS-er som vil ha orden fra starten, og etablerte bedrifter som har merket at rutinene ikke lenger henger sammen.",
    image: { name: "mote-gjennomgang", alt: "Regnskapslosen-teamet planlegger oppgaver sammen i møterom", position: "center" },
    teamMember: "team-jorunn-stromsvag",
    faqs: [
      { q: "Hvem er ansvarlig for mva-meldingen, oss eller dere?", a: "Det avtaler vi tydelig fra start. Som autorisert regnskapsfører tar vi ansvaret for mva-meldingen på vegne av deg, men du er alltid informert om hva som leveres og når." },
      { q: "Hva bør vi ha klart til årsoppgjøret?", a: "Alle bilag bokført og avstemt, banken kontrollert, utestående fakturaer avklart og eventuelle lønn- og feriepengeposter på plass. Vi sender deg en sjekkliste i god tid." },
      { q: "Hva gjør vi hvis vi ansetter noen for første gang?", a: "Du blir arbeidsgiverpliktig med A-melding, feriepenger, yrkesskadeforsikring og eventuelt pensjon (OTP). Vi hjelper deg å sette opp alt riktig fra start." },
      { q: "Kan dere overta rutinene fra en regnskapsfører vi bytter fra?", a: "Ja. Vi innhenter informasjon fra den tidligere regnskapsføreren, går gjennom status og sørger for en smidig overgang uten hull i historikken." },
      { q: "Holder dere til i Kristiansund, eller jobber dere over hele landet?", a: "Vi holder til på Storgata 2 i Kristiansund, men jobber digitalt med bedrifter i hele landet. Med Tripletex og digital bilagsflyt er det ingen praktisk forskjell om du er i Kristiansund, Trondheim eller Oslo — du har samme faste kontaktperson og samme tilgang til tallene dine uansett." },
    ],
  },
  {
    slug: "selskapsetablering",
    title: "Selskapsetablering",
    text: "Valg av selskapsform har mer å si for skatten og risikoen din enn de fleste tror. Vi hjelper deg ta riktig beslutning – og setter alt opp fra start.",
    metaDescription:
      "Hjelp til selskapsetablering for bedrifter i hele Norge: valg mellom ENK og AS, registrering og første regnskap. Regnskapslosen guider deg trygt fra start.",
    intro: [
      "ENK eller AS? Mange velger selskapsform uten å ha regnet på konsekvensene. Feil valg kan bety unødvendig høy skatt, personlig ansvar for gjeld, eller at du må gjøre en ombygging senere.",
      "Vi veileder deg gjennom valget, registrerer selskapet og setter opp regnskapet riktig fra dag én. Du slipper å bruke tid på byråkrati og starter heller på det som faktisk driver virksomheten fremover.",
    ],
    points: [
      "Valg av selskapsform",
      "Registrering av selskapet",
      "Oppstart av regnskap og system",
      "Løpende administrasjon av selskapet",
    ],
    forWho: "Deg som skal starte ny virksomhet, omdanne ENK til AS, eller trenger hjelp å forstå hvilken selskapsform som passer best.",
    image: { name: "to-kollegaer-banner", alt: "To kolleger fra Regnskapslosen foran roll-up på kontoret", position: "center" },
    teamMember: "team-grete-orsal",
    faqs: [
      { q: "Når bør jeg gå fra ENK til AS?", a: "En vanlig tommelfingerregel er når overskuddet overstiger omtrent 500 000 kroner, fordi AS-strukturen da kan gi lavere skatt og et tydeligere skille mellom privat og bedrift. Tidspunktet avhenger også av risiko og vekstplaner. Vi regner på din situasjon." },
      { q: "Hva er minimumskravet til aksjekapital?", a: "Du trenger minst 30 000 kroner i aksjekapital for å stifte et AS. Beløpet kan du selv bestemme bruken av, og det trenger ikke stå ubrukt." },
      { q: "Kan jeg omdanne ENK til AS uten å skatte av det?", a: "Ja, skattefri omdanning er mulig hvis du gjør det etter reglene. Det innebærer at alle eiendeler og gjeld overføres til AS-et til skattemessige verdier. Vi hjelper deg gjennom prosessen." },
      { q: "Hva er forskjellen på lønn og utbytte fra AS-et?", a: "Lønn er fradragsberettiget i selskapet og gir deg pensjonsopptjening, men belastes trygdeavgift. Utbytte beskattes som kapitalinntekt uten trygdeavgift, men er ikke fradragsberettiget. Den beste kombinasjonen avhenger av din situasjon." },
      { q: "Kan jeg starte et AS alene?", a: "Ja, du kan stifte et AS alene som enestyre og eneaksjonær. Du trenger ikke partnere." },
      { q: "Holder dere til i Kristiansund, eller jobber dere over hele landet?", a: "Vi holder til på Storgata 2 i Kristiansund, men jobber digitalt med bedrifter i hele landet. Med Tripletex og digital bilagsflyt er det ingen praktisk forskjell om du er i Kristiansund, Trondheim eller Oslo — du har samme faste kontaktperson og samme tilgang til tallene dine uansett." },
    ],
  },
  {
    slug: "controller",
    title: "Controller",
    text: "Regnskapsfører fører det som har skjedd. Controller forteller deg hva som er i ferd med å skje – tidlig nok til å gjøre noe med det.",
    metaDescription:
      "Controllertjenester for voksende bedrifter i hele Norge: budsjettering, likviditetsstyring, rapportering og tett oppfølging av regnskapet gjennom året.",
    intro: [
      "Mange voksende bedrifter oppdager for sent at lønnsomheten er lavere enn den ser ut, at likviditeten strammer seg til, eller at budsjettet fra januar ikke lenger henger sammen med virkeligheten. Problemet er ikke regnskapet – det er at ingen analyserer det.",
      "Vi fungerer som din deltids-økonomisjef. Vi går gjennom tallene jevnlig, varsler deg om avvik og muligheter, og gir deg et klart bilde av om bedriften er i rute – på et språk du forstår, ikke bare kontostrenger og kolonner.",
    ],
    points: [
      "Månedlig gjennomgang av resultat og likviditet",
      "Budsjett og løpende avviksanalyse",
      "Likviditetsprognose fremover i tid",
      "Rapporter for deg, styret eller banken",
    ],
    forWho:
      "Bedrifter i vekst eller med kompleksitet som ikke kan forsvare en heltids økonomisjef – men trenger noen som holder den oversikten.",
    image: { name: "kontor-kollegaer", alt: "Regnskapslosens controller-rådgiver og kollega samarbeider ved skrivebordet", position: "center" },
    teamMember: "team-anna-dillan",
    faqs: [
      { q: "Hva er forskjellen på regnskapsføring og controller-tjeneste?", a: "Regnskapsføring dokumenterer det som har skjedd: bilag, lønn, mva og årsoppgjør. Controller-tjenesten bruker tallene til å styre fremover: budsjett, likviditetsstyring, analyser og rapportering. De to utfyller hverandre godt.", link: { text: "Les mer om regnskapstjenesten →", href: "/tjenester/regnskap" } },
      { q: "Hva er en likviditetsprognose, og trenger vi det?", a: "En likviditetsprognose viser når penger kommer inn og går ut de neste ukene og månedene. Det gir deg tid til å handle før det eventuelt strammer seg til, i stedet for å bli overrasket. De fleste bedrifter har nytte av det." },
      { q: "Kan dere hjelpe oss å forstå hvorfor lønnsomheten har falt?", a: "Ja. Vi går gjennom tallene, skiller mellom volum, margin og kostnad, og finner ut hva som faktisk driver endringen. Det er en av de mest verdifulle tingene vi kan gjøre for en bedrift." },
      { q: "Hvem bør eie budsjettprosessen?", a: "Budsjettet bør utarbeides av deg som kjenner driften. Vi bidrar med strukturen, tallgrunnlaget og kvalitetssikrer at det er realistisk og kan brukes til løpende oppfølging." },
      { q: "Hvor ofte bør vi ha økonomirapport?", a: "Det avhenger av størrelse og tempo i bedriften. Mange har nytte av månedlig rapport; kvartalsvis passer for roligere virksomheter. Vi tilpasser det til ditt behov." },
      { q: "Holder dere til i Kristiansund, eller jobber dere over hele landet?", a: "Vi holder til på Storgata 2 i Kristiansund, men jobber digitalt med bedrifter i hele landet. Med Tripletex og digital bilagsflyt er det ingen praktisk forskjell om du er i Kristiansund, Trondheim eller Oslo — du har samme faste kontaktperson og samme tilgang til tallene dine uansett." },
    ],
  },
  {
    slug: "okonomisk-radgiving",
    title: "Økonomisk rådgiving",
    text: "Noen beslutninger er for viktige til å ta på magefølelse. Vi hjelper deg forstå tallene bak – slik at du velger riktig.",
    metaDescription:
      "Økonomisk rådgiving for bedrifter i hele Norge: hjelp til beslutninger om lønn, utbytte, investering og selskapsstrategi. Ta kontakt for en uforpliktende samtale.",
    intro: [
      "Skal du investere i nytt utstyr, ansette, ta ut lønn eller utbytte, kjøpe ut en kompanjong? Mange slike valg har store konsekvenser for skatten og selskapet, og det finnes sjelden ett riktig svar.",
      "Vi regner på konsekvensene, presenterer alternativene og gir deg et klart bilde av hva som passer for din situasjon. Du bestemmer – vi sørger for at du har grunnlaget for å gjøre det trygt.",
    ],
    points: [
      "Lønnsuttaksstrategi – optimal balanse mellom lønn og utbytte",
      "Gjennomgang av lønnsomhet og kostnadsdrivere",
      "Rådgiving ved investering, ansettelse og omstrukturering",
      "Beslutningsstøtte basert på tallene dine",
    ],
    forWho:
      "Bedriftseiere som har spørsmål de ikke finner svaret på i regnskapet alene – lønnsuttaksstrategi, investeringer, ombygging eller vekstplaner.",
    image: { name: "samtale-grete-jorunn", alt: "Regnskapsfører fra Regnskapslosen i personlig rådgivingsmøte med bedriftseier", position: "center" },
    faqs: [
      { q: "Hva bør jeg ta i lønn fra AS-et mitt?", a: "Det er et av de vanligste rådgivingsspørsmålene, og det finnes ikke ett svar. Lønn gir deg pensjon via folketrygden og er fradragsberettiget i selskapet, men belastes trygdeavgift. Utbytte beskattes som kapitalinntekt uten trygdeavgift, men er ikke fradragsberettiget. Den optimale kombinasjonen avhenger av din inntekt, alder og selskapets økonomi. Vi regner på din situasjon." },
      { q: "Er det gunstig å kjøpe bil gjennom selskapet?", a: "Det avhenger av bruksmønsteret. Fordelsbeskatning av yrkesbil er høy og kan fort utslette fordelen for de fleste. For biler med mye yrkeskjøring kan det likevel lønne seg. Vi går gjennom tallene for deg før du bestemmer deg." },
      { q: "Hva betyr det at bedriften er lønnsom men ikke har penger?", a: "Resultatet og likviditeten er to forskjellige ting. Bedriften kan vise overskudd mens pengene er bundet i varelager, utestående fakturaer eller avdrag på lån. Vi hjelper deg forstå sammenhengen og planlegge deretter." },
      { q: "Hva bør jeg tenke på hvis jeg vil selge bedriften en dag?", a: "Det er lurt å begynne tidlig. Kjøpere ser på struktur, historikk og lønnsomhet over tid. Vi kan hjelpe deg sette bedriften i stand for salg og gi deg et realistisk bilde av verdien." },
      { q: "Hva er forskjellen på rådgiving og controller-tjeneste?", a: "Controller handler om løpende oppfølging av tall gjennom året. Rådgiving er mer situasjonsbestemt: en beslutning du skal ta, en problemstilling du vil forstå, eller et spørsmål du ikke finner svaret på andre steder.", link: { text: "Les mer om controller-tjenesten →", href: "/tjenester/controller" } },
      { q: "Holder dere til i Kristiansund, eller jobber dere over hele landet?", a: "Vi holder til på Storgata 2 i Kristiansund, men jobber digitalt med bedrifter i hele landet. Med Tripletex og digital bilagsflyt er det ingen praktisk forskjell om du er i Kristiansund, Trondheim eller Oslo — du har samme faste kontaktperson og samme tilgang til tallene dine uansett." },
    ],
  },
];

export const getService = (slug: string) =>
  SERVICES.find((s) => s.slug === slug);
