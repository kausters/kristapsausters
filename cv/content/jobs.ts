import { localized } from '../src/locale';
import { md } from '../src/markdown';
import { CURRENT, type Job } from '../src/types';

export const jobs: readonly Job[] = [
	{
		section: CURRENT,
		title: localized({ en: 'Front-end development', lv: 'Front-end izstrāde' }),
		subtitle: localized({ en: 'and team tech lead', lv: 'un komandas tehniskā vadība' }),
		company: md`[Printify](https://printify.com/)`,
		when: localized({ en: 'Fall 2019–Present', lv: '2019. rudens–Pašlaik' }),
		where: 'Spīķeri, Rīga',
		body: localized({
			en: md`
				Front-end staff engineer and team tech lead at Printify. Working on the main web app, the interactive product
				mockup generator, our cross-project UI component library and other areas during the company's start-up,
				scale-up and now corporate stages.

				Worked through migration from a legacy Backbone+jQuery codebase to a fully Angular-based setup, taking full
				advantage of TypeScript and RxJS. Have been leading the solving, planning and implementation of countless
				projects and user-facing features while using my role as a staff developer to actively drive innovation and
				push our work to excellence. Have onboarded many and mentored many more of our developers.
			`,
			lv: md`
				Front-end izstrādātājs uzņēmumā Printify. Darbs *Experience* un *Conversion* komandās ar galveno web
				aplikāciju un vairākiem projektiem kopīgu UI komponenšu bibliotēku.
			`,
		}),
	},
	{
		section: 2019,
		title: localized({ en: 'Front-end development', lv: 'Front-end izstrāde' }),
		company: md`[MikroTik](https://mikrotik.com/)`,
		when: localized({ en: 'Summer 2019', lv: '2019. vasara' }),
		where: 'VEF, Rīga',
		body: localized({
			en: md`
				Front-end developer at MikroTik. Worked on the main intranet CMS. Created a new build process for sharing
				modules between applications and incrementally upgrading underlying frameworks for each application
				separately. Managed to gain a 30× improvement in build times.
			`,
			lv: md`
				Front-end izstrādātājs uzņēmumā MikroTik. Darbs ar iekšējās vadības sistēmas funkcionalitāti un kodolu. Jauna
				*build* procesa izveidošana, lai nodrošinātu moduļu koplietošanu ar atšķirīgiem *framework* un to versijām,
				ar 30× kompilācijas ātruma pieaugumu.
			`,
		}),
	},
	{
		section: 2016,
		title: localized({ en: 'Front-end development', lv: 'Front-end izstrāde' }),
		company: localized({
			en: md`[Citadele Bank](https://www.citadele.lv/en)`,
			lv: md`[Banka Citadele](https://www.citadele.lv/lv)`,
		}),
		when: '2016–2019',
		where: 'Republikas laukums, Rīga',
		body: localized({
			en: md`
				Majority of my work here was on our [online banking](https://online.citadele.lv/ibbf/en_lv) system with a
				couple of auxiliary and internal systems on the side (my first time debugging a TV). For online banking I
				spearheaded the transition to using build systems for compiling, processing, and compressing the frontend
				parts. This allowed us to modularize, optimize and better futureproof our code (which in turn enables
				scaling and simplifies development), lets us deliver better products quicker for our business teams, and
				improves the experience and performance for our users. A win-win-win, amazing.

				For my daily tasks I work with managers, designers and backend developers for implementing new and updating
				existing features. Created, updated and rewrote from-the-ground-up many components used throughout the
				online banking system. My first Java experience. Received and gave valuable, productive & actionable
				feedback; improved my understanding and knowledge of how things, people, and enterprises work.
			`,
			lv: md`
				Front-end izstrādātājs Bankā Citadele. Darbs ar [internetbanku](https://online.citadele.lv/ibbf/lv_lv) un
				saistītiem resursiem kā arī ar sistēmām iekšējai lietošanai bankā. Build procesa ieviešana un front-end
				sistēmas optimizācija un modernizēšana. Esošās *enterprise* sistēmas ievērojami pārveidotas, modernizētas
				un uzlabotas; vienlaicīgi attīstītas savas un kolēģu zināšanas.
			`,
		}),
	},
	{
		section: 2015,
		title: localized({ en: 'Web development', lv: 'Web izstrāde' }),
		company: md`[Not Perfect | Y&R Riga](http://not-perfect.com)`,
		when: '2015–2016',
		where: 'Aristida Briāna iela, Rīga',
		body: localized({
			en: md`
				Working in one of Latvia's largest advertising agencies developing web applications and other digital
				solutions for both internal and client advertising campaign use. Done work for multiple boast-worthy
				clients with a knowledgeable team under tight schedules. In addition partially set up and managed the
				internal networking, communications and file exchange infrastructure.

				- **Not Perfect | Y&R Riga** web solutions for inner agency applications
				- **Eckes-Granini Group** employee yearly evaluations system
				- **Tele2 / Zelta Zivtiņa** various web and advertising solutions for a local mobile carrier
				- **[Happy Happy Joy Joy Festival](http://web.archive.org/web/20160306112336/http://thehappyhappyjoyjoyfestival.com/)**
				  and other projects for Not Perfect Education
			`,
			lv: md`
				Galvenais web izstrādātājs reklāmas aģentūrā Not Perfect | Y&R Riga. Veikta digitālo projektu pārraudzība
				un vadība, *full-stack* līmenī izstrādāti interaktīvi un funkcionāli web un citu veidu digitālie
				risinājumi gan klientiem, gan uzņēmuma iekšējai lietošanai, tai skaitā īpaši strauju procesu apstākļos.
				Papildus veikta uzņēmuma serveru uzturēšana un darbinieku iekšējās saziņas un sadarbības sistēmu
				uzstādīšana, papildināšana un uzturēšana.

				- **Not Perfect | Y&R Riga** web risinājumi iekšējai lietošanai aģentūrā
				- **Eckes-Granini Group** personāla sasniegumu ikgadējās vērtēšanas sistēma
				- **Tele2 / Zelta Zivtiņa** dažādi web un interaktīvi reklāmu risinājumi
				- **[Happy Happy Joy Joy Festival](http://web.archive.org/web/20160306112336/http://thehappyhappyjoyjoyfestival.com/)**
				  un citi Not Perfect Education projekti
			`,
		}),
	},
	{
		section: 2014,
		title: localized({ en: 'Technical lead / web development', lv: 'Tehniskā vadība / web izstrāde' }),
		company: md`[Kontakts](http://kontakts.lv)`,
		when: '2014–2015',
		where: 'Stabu iela, Rīga',
		body: localized({
			en: md`
				Worked as part of a small and close-knit team of digital artists, designers, developers and marketers all
				together forming a small, smart and lively digital/web/marketing agency. Fulfilled both a web development
				role with multiple successful projects of varying complexity, a CTO role of ensuring every person from the
				creative team in addition to every server, application and account of both the clients and the team works
				smoothly and flawlessly in unison.

				- **[Socifaction](http://web.archive.org/web/20180322020901/http://socifaction.com/)** social business initiative
				- **[Sīlis, Zābers & Kļava](http://p.szk.lv)** architects' office
				- **[Kaņepes Kultūras centrs](http://web.archive.org/web/20141018183211/http://www.kanepes.lv/)** culture centre
			`,
			lv: md`
				Tehniskais vadītājs un web izstrādātājs digitālajā aģentūrā Kontakts. Darbības laikā izstrādātas pilnas
				funkcionalitātes tīmekļa lapas ar specializētām, individuāli veidotām vadības sistēmām. Atbilstoši klientu
				un patērētāju specifikai īstenoti inovatīvas funkcionalitātes un ilgtspējīgi, funkcionāli dizaina
				risinājumi.

				Darba ietvaros papildus veikta arī serveru programmatūras uzstādīšana un uzturēšana, kā arī darbs ar
				dokumentiem gan klientu apkalpošanai, gan, kā uzņēmuma blakusnozare, Eiropas Savienības fondu finansējuma
				un dažādu iepirkumu konkursu apguvei.

				- **[Socifaction](http://web.archive.org/web/20180322020901/http://socifaction.com/)**
				- **[Sīlis, Zābers & Kļava](http://p.szk.lv)**
				- **[Kaņepes Kultūras centrs](http://web.archive.org/web/20141018183211/http://www.kanepes.lv/)**
			`,
		}),
	},
	{
		section: 2013,
		title: localized({ en: 'Web development', lv: 'Web izstrāde' }),
		company: md`[Weby / Armadillo](http://armadillo.lv)`,
		when: localized({ en: 'Winter 2013', lv: '2013. ziema' }),
		where: 'Raiņa bulvāris, Rīga',
		body: localized({
			en: md`
				Worked as a front-end developer as a part of 3-person Ruby on Rails-based developer team, building web
				applications for a variety of local and international clients.
			`,
			lv: md`
				Darbs pārsvarā ar web lapu front-end kodu dažādiem vietējiem un starptautiskiem uzņēmumiem un sociālām
				iniciatīvām.
			`,
		}),
	},
	{
		section: 2013,
		title: localized({ en: 'Product management', lv: 'Produktu vadība' }),
		company: md`[Creative Mobile](https://creative.gs)`,
		when: localized({ en: 'Fall 2013', lv: '2013. rudens' }),
		where: 'Kronvalda bulvāris, Rīga',
		body: localized({
			en: md`
				Was given a chance to learn product management with an amazing team selling digital products online. Was
				one half of the team tasked with moving into an entirely new market, and by thorough and continuous
				production user data analysis vastly improved user flows for better experience and conversions. First
				real-life encounter with Ruby on Rails and, on the other end of the spectrum, various direct online
				marketing techniques.
			`,
			lv: md`
				Jaunu produktu un pakalpojumu izstrāde un esošo pilnveidošana. Galvenie uzdevumi: nodrošināt uzņēmuma
				ieiešanu jaunā tirgū, optimizēt esošo produktu un pirkšanas procesu, kā arī ar ilgstoši iegūtu datu
				palīdzību analizēt un attīstīt esošos procesus un meklēt iespējas tos pilnveidot.
			`,
		}),
	},
	{
		section: 2013,
		title: localized({
			en: 'Site administration / web development',
			lv: 'Tīmekļa vietnes uzturēšana / web izstrāde',
		}),
		company: md`[AS Delfi](https://www.delfi.lv)`,
		when: localized({ en: 'Summer 2013', lv: '2013. vasara' }),
		where: 'Mūkusalas iela, Rīga',
		body: localized({
			en: md`
				Web front-end development & light server management in a relatively large-scale operation. Learned to
				really use Git and tolerate Vim. Part of probably the most rebellious developer team of all countries in
				this operation.
			`,
			lv: md`
				Lapas un iekšējo sistēmu pilnveidošana un dažādu ar lapas uzturēšanu un darbību saistītu uzdevumu
				veikšana, jaunu funkciju izveide, pārbaude un ieviešana.
			`,
		}),
	},
	{
		section: 2013,
		title: localized({ en: 'Freelance web development', lv: 'Web izstrāde' }),
		when: localized({ en: 'Spring 2013', lv: '2013. pavasaris' }),
		where: 'Skolas iela, Rīga',
		body: localized({
			en: md`
				Consulting and development of web solution design, functionality and general workings; development of
				look-and-feel and functionality of layouts in cooperation with marketing and digital agencies.

				- **[25th Latvian Song and 15th Dance Festival](http://web.archive.org/web/20130406084302/http://dziesmusvetki.tv/)**
				  ([info](http://burzum.lv/en/work/10/the-song-and-dance-festival-homepage/))
				- **[Drink and don't drive!](https://www.youtube.com/watch?v=PNvgNNbTVpo)** — annual anti-drunk driving
				  campaign for the national traffic safety authority
				- **Other campaigns and projects for a variety of clients**
			`,
			lv: md`
				Interneta risinājumu dizaina, funkcionalitātes un darbības konsultēšana; izklājumu izstrāde un
				programmēšana sadarbībā ar reklāmas un digitālajām aģentūrām un individuāli.

				- **[XXV Vispārējie latviešu Dziesmu un XV Deju svētki](http://web.archive.org/web/20130406084302/http://dziesmusvetki.tv/)**
				  ([info](http://burzum.lv/lv/work/10/dziesmu-un-deju-svetku-majas-lapa/))
				- **[Ja dzer, tad nebrauc!](https://www.youtube.com/watch?v=PNvgNNbTVpo)** — 2013. gada CSDD kampaņa
				- **Citas kampaņas un projekti dažādiem klientiem**
			`,
		}),
	},
	{
		section: 2012,
		title: localized({ en: 'Web development / digital design', lv: 'Web izstrāde / grafiskais dizains' }),
		company: localized({
			en: md`[Trojas Zirgs (“Trojan Horse”) / Burzum](http://burzum.lv/en/)`,
			lv: md`[Trojas Zirgs / Burzum](http://burzum.lv)`,
		}),
		when: '2012–2013',
		where: 'Alberta iela, Rīga',
		body: localized({
			en: md`
				Mainly web front-end development, working on projects from the start to the very end (and sometimes
				afterwards) on everything users see and touch, making sure things look, feel and generally are the best
				they can be.

				- **[Burzum](http://burzum.lv/en/)** — website for the agency itself
				- **[If You Like Latvia, Latvia Likes You](http://burzum.lv/en/work/5/baking-bread-in-the-facebook-oven/)**
				  — the official Facebook page and associated campaign for Latvia, followed by
				  [multiple](http://burzum.lv/en/work/9/the-facebook-latvian-anatomy-application/) content
				  [expansions](http://burzum.lv/en/work/15/the-facebook-latvian-language-application/)
				- **[Resignation generator “Come work for us”](http://burzum.lv/en/work/16/a-resignation-generator/)**
				  — Adwards 2012 winner for “Other digital solutions”
				- **[Deep White](http://deepwhite.lv/en)** agency website
				  ([info](http://burzum.lv/en/work/18/the-deep-white-homepage/))
				- **[Leo Burnett Rīga](http://web.archive.org/web/20120305200835/http://www.leoburnett.lv/)** agency
				  homepage and a couple microsites for specific occasions
				- **[Audi](http://burzum.lv/en/work/19/the-audi-q3-web-solution/),
				  [Volkswagen](http://burzum.lv/en/work/14/the-volkswagen-five-year-warranty/)** microsites for local
				  Latvian campaigns
				- **[Altebo](http://burzum.lv/en/work/21/the-altebo-travel-platform/)** travel platform
				- **Various projects for nationally recognised local and international businesses**
			`,
			lv: md`
				- **[Burzum](http://burzum.lv/)** — pašas aģentūras mājaslapa
				- **[If You Like Latvia, Latvia Likes You](http://burzum.lv/lv/work/5/maizes-cepsana-facebook-krasni/)**
				  — Latvijas oficiālā Facebook lapa un kampaņa ar
				  [dažādiem](http://burzum.lv/lv/work/9/facebook-latviesu-anatomijas-aplikacija/) satura
				  [papildinājumiem](http://burzum.lv/lv/work/15/facebook-latviesu-valodas-aplikacija/)
				- **[Atlūgumu ģenerators „Nāc strādāt pie mums”](http://burzum.lv/lv/work/16/atlugumu-generators/)**
				  — Adwards 2012 “Citu veidu digitālie risinājumi” uzvarētāja
				- **[Deep White](http://deepwhite.lv)** mājaslapa ([info](http://burzum.lv/lv/work/18/deep-white-majas-lapa/))
				- **[Leo Burnett Rīga](http://web.archive.org/web/20120305200835/http://www.leoburnett.lv/)** biroja
				  mājaslapa un Līgo apsveikuma lapa
				- **[Audi](http://burzum.lv/lv/work/19/audi-q3-web-risinajums/),
				  [Volkswagen](http://burzum.lv/lv/work/14/volkswagen-5-gadu-garantija/)** Latvijas kampaņu minisaiti
				- **[Altebo](http://burzum.lv/lv/work/21/altebo-celojumu-platforma/)** ceļojumu platforma
				- **Dažādi sabiedrībā zināmu vietēju un starptautisku uzņēmumu projekti**
			`,
		}),
	},
	{
		section: 2010,
		title: localized({ en: 'Web development / graphical design', lv: 'Web izstrāde / grafiskais dizains' }),
		when: '2010–2011',
		where: 'Skolas iela, Rīga',
		body: localized({
			en: md`
				Web design and development for various local businesses as a junior developer and assistant to a
				freelance designer.

				- **[Baltic Transfers](http://www.baltic-airport-transfers.com)**
				- **[Sporta centrs](http://sportacentrs.com)**
			`,
			lv: md`
				Piedalījos dažādu mājas lapu dizaina, struktūras un funkciju veidošanā kā dizainera palīgs un web
				programmētājs.

				- **[Baltic Transfers](http://www.baltic-airport-transfers.com)**
				- **[Sporta centrs](http://sportacentrs.com)**
			`,
		}),
	},
	{
		section: 2008,
		title: localized({ en: 'Translations', lv: 'Tulkojumi' }),
		company: md`[Skrivanek Latvija](http://www.skrivanek.lv)`,
		when: localized({ en: 'A long time ago', lv: 'Ļoti sen' }),
		where: 'Brīvības iela, Rīga',
		body: localized({
			en: md`
				English-Latvian translator for various projects such as automotive and consumer tech user manuals and
				various European Union institution projects.
			`,
			lv: md`
				Tulkojumi no angļu uz latviešu valodu Eiropas Savienības un ārvalstu uzņēmumu projektiem.
			`,
		}),
	},
];
