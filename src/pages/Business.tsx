import { Building2, ExternalLink, MapPin, ArrowRight, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

export interface Company {
  name: string;
  slug: string;
  website: string;
  hq: string;
  focus: string;
  purePlay: boolean;
  description: string;
  exciting: string;
  challenges: string;
  recentNews: { title: string; url: string }[];
  ticker?: string;
  exchange?: string;
  isPublic: boolean;
  fundingInfo?: string;
}

export const companies: Company[] = [
  {
    name: "Cameco Corporation",
    slug: "cameco",
    website: "https://www.cameco.com",
    hq: "Saskatoon, Saskatchewan, Canada",
    focus: "Uranium mining, refining, conversion, and fuel manufacturing",
    purePlay: true,
    isPublic: true,
    ticker: "CCJ",
    exchange: "NYSE",
    description: "Cameco is one of the world's largest uranium producers, providing about 15% of global uranium production. The company operates mines in Canada (notably the Cigar Lake and McArthur River mines in Saskatchewan's Athabasca Basin) and Kazakhstan. Cameco also operates uranium refining and conversion facilities, making it one of the few vertically integrated nuclear fuel companies in the world.",
    exciting: "Cameco is uniquely positioned to benefit from the nuclear renaissance. The company's tier-one assets in the Athabasca Basin contain some of the highest-grade uranium deposits on Earth. With long-term supply contracts and rising uranium prices driven by new reactor construction worldwide, Cameco's strategic position is strengthening.",
    challenges: "Uranium price volatility, geopolitical supply chain risks (particularly regarding Kazakhstan), and the long lead times required to restart idled mining capacity. Environmental permitting for new mines remains complex.",
    recentNews: [
      { title: "Cameco reports strong 2025 results as uranium demand surges", url: "https://www.cameco.com/media/news" },
      { title: "McArthur River mine expansion plans advance", url: "https://www.cameco.com/media/news" },
      { title: "Cameco signs long-term uranium supply agreements with Asian utilities", url: "https://www.cameco.com/media/news" },
    ],
  },
  {
    name: "Constellation Energy",
    slug: "constellation-energy",
    website: "https://www.constellationenergy.com",
    hq: "Baltimore, Maryland, USA",
    focus: "Nuclear power plant operation, clean energy generation",
    purePlay: false,
    isPublic: true,
    ticker: "CEG",
    exchange: "NASDAQ",
    description: "Constellation Energy is America's largest operator of nuclear power plants, with a fleet of approximately 13 nuclear units across multiple states. Spun off from Exelon in 2022, Constellation is the nation's largest producer of carbon-free energy. The company also operates natural gas, hydro, wind, and solar assets, but nuclear is the backbone of its business.",
    exciting: "Constellation's massive nuclear fleet makes it a critical player in decarbonization. The company has been signing power purchase agreements (PPAs) with major tech companies seeking 24/7 carbon-free energy for data centers — including a landmark deal to restart Three Mile Island Unit 1. This positions Constellation at the intersection of nuclear energy and the AI revolution.",
    challenges: "Aging fleet requiring life extensions and significant capital investment. Regulatory uncertainty around license renewals. Competition from subsidized renewables in some markets.",
    recentNews: [
      { title: "Constellation advances Three Mile Island Unit 1 restart plans", url: "https://www.constellationenergy.com/newsroom.html" },
      { title: "Tech giants sign clean energy deals with Constellation", url: "https://www.constellationenergy.com/newsroom.html" },
      { title: "Constellation reports record clean energy generation in 2025", url: "https://www.constellationenergy.com/newsroom.html" },
    ],
  },
  {
    name: "NuScale Power",
    slug: "nuscale-power",
    website: "https://www.nuscalepower.com",
    hq: "Corvallis, Oregon, USA",
    focus: "Small Modular Reactor design and technology",
    purePlay: true,
    isPublic: true,
    ticker: "SMR",
    exchange: "NYSE",
    description: "NuScale Power is a pioneering SMR company that received the first-ever Small Modular Reactor design certification from the U.S. Nuclear Regulatory Commission in January 2023. Their VOYGR power plant design uses a light-water reactor module that generates 77 MWe per module, with plants configurable in arrays of 4, 6, or 12 modules.",
    exciting: "NuScale's NRC certification is a historic milestone — no other SMR has achieved this regulatory approval. Their design uses natural circulation for cooling, eliminating the need for reactor coolant pumps and making the design inherently safer. The company is pursuing deployments in the U.S. and internationally, including Romania, South Korea, and other markets.",
    challenges: "The cancellation of the Carbon Free Power Project (CFPP) in Idaho in 2023 was a setback, driven by rising cost estimates. NuScale must demonstrate that SMR economics can be competitive. Revenue generation remains limited as the company is pre-commercial.",
    recentNews: [
      { title: "NuScale explores new deployment sites following design certification", url: "https://www.nuscalepower.com/en/news" },
      { title: "NuScale partners with international utilities for SMR projects", url: "https://www.nuscalepower.com/en/news" },
      { title: "NuScale advances SMR technology for data center power needs", url: "https://www.nuscalepower.com/en/news" },
    ],
  },
  {
    name: "TerraPower",
    slug: "terrapower",
    website: "https://www.terrapower.com",
    hq: "Bellevue, Washington, USA",
    focus: "Advanced nuclear reactor design (Natrium sodium-cooled fast reactor)",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Founded by Bill Gates in 2008. Backed by Gates' personal investment alongside Breakthrough Energy Ventures. Total funding exceeds $1 billion including significant DOE cost-sharing for the Natrium demonstration project.",
    description: "Founded in 2008 by Bill Gates, TerraPower is developing the Natrium reactor — a sodium-cooled fast reactor paired with a molten salt energy storage system. The Natrium design can produce 345 MWe of baseload power with the ability to ramp up to 500 MWe during peak demand using its integrated storage. TerraPower is building its first Natrium demonstration plant in Kemmerer, Wyoming, at the site of a retiring coal plant.",
    exciting: "The Natrium design is revolutionary — it can burn spent fuel from conventional reactors, reducing waste while generating power. The integrated molten salt energy storage allows it to complement renewable energy by flexing output. The Kemmerer demonstration plant represents a major step toward commercializing advanced reactor technology, with construction underway and operation expected in the late 2020s.",
    challenges: "First-of-a-kind construction risk, securing HALEU (High-Assay Low-Enriched Uranium) fuel supply, and navigating NRC licensing for a novel reactor design. The project timeline has slipped due to HALEU supply chain issues.",
    recentNews: [
      { title: "TerraPower's Natrium plant construction progresses in Wyoming", url: "https://www.terrapower.com/news/" },
      { title: "Bill Gates highlights nuclear energy's role in AI infrastructure", url: "https://www.terrapower.com/news/" },
      { title: "TerraPower secures additional funding for Natrium development", url: "https://www.terrapower.com/news/" },
    ],
  },
  {
    name: "Oklo Inc.",
    slug: "oklo",
    website: "https://oklo.com",
    hq: "Santa Clara, California, USA",
    focus: "Advanced fission microreactors and fuel recycling",
    purePlay: true,
    isPublic: true,
    ticker: "OKLO",
    exchange: "NYSE",
    description: "Oklo is developing compact fast reactors called the Aurora powerhouse, designed to produce 15-50 MWe. What sets Oklo apart is their focus on using recycled nuclear fuel — they plan to power their reactors with fuel recovered from used nuclear fuel from existing reactors. Led by CEO Jacob DeWitte, Oklo went public via SPAC merger in 2024 and is backed by Sam Altman (OpenAI CEO).",
    exciting: "Oklo's vision of closing the nuclear fuel cycle by recycling spent fuel is transformative — turning waste into an energy resource. Their compact form factor makes nuclear accessible for remote communities, industrial sites, and military installations. The company's high-profile backing from Silicon Valley investors signals growing tech-sector interest in nuclear energy.",
    challenges: "Oklo's initial NRC application was denied in 2022, requiring additional safety analysis. Developing fuel recycling capability at commercial scale is technically complex. The company is pre-revenue and faces a long path to commercial deployment.",
    recentNews: [
      { title: "Oklo resubmits NRC license application with enhanced safety case", url: "https://oklo.com/news" },
      { title: "Oklo signs agreements for Aurora powerhouse deployments", url: "https://oklo.com/news" },
      { title: "Oklo advances fuel recycling technology development", url: "https://oklo.com/news" },
    ],
  },
  {
    name: "BWX Technologies (BWXT)",
    slug: "bwxt",
    website: "https://www.bwxt.com",
    hq: "Lynchburg, Virginia, USA",
    focus: "Nuclear components, fuel, naval reactors, medical isotopes",
    purePlay: true,
    isPublic: true,
    ticker: "BWXT",
    exchange: "NYSE",
    description: "BWX Technologies is a leading supplier of nuclear components and fuel to the U.S. government, particularly for the U.S. Navy's nuclear submarine and aircraft carrier fleet. BWXT manufactures nuclear reactor components, fuel assemblies, and precision naval nuclear components. The company also produces medical isotopes (Technetium-99m) used in millions of diagnostic procedures annually.",
    exciting: "BWXT is the only company in the United States that manufactures naval nuclear reactors and fuel — a position of extraordinary strategic importance. The company is also a leader in developing small modular reactors for commercial and defense applications, including the BWXT Advanced Nuclear Reactor (BANR) microreactor. Their medical isotopes division addresses a critical healthcare need.",
    challenges: "Heavy dependence on U.S. government contracts creates concentration risk. The transition to commercial nuclear markets requires different capabilities than defense work. Scaling medical isotope production to meet global demand is an ongoing challenge.",
    recentNews: [
      { title: "BWXT wins expanded naval nuclear fuel contract", url: "https://www.bwxt.com/news" },
      { title: "BWXT advances microreactor design for defense and commercial use", url: "https://www.bwxt.com/news" },
      { title: "BWXT medical isotopes division expands production capacity", url: "https://www.bwxt.com/news" },
    ],
  },
  {
    name: "Kairos Power",
    slug: "kairos-power",
    website: "https://kairospower.com",
    hq: "Alameda, California, USA",
    focus: "Fluoride salt-cooled high-temperature reactor (KP-FHR)",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Founded in 2016. Has raised over $500 million in total funding from investors including Breakthrough Energy Ventures, Prelude Ventures, and the U.S. Department of Energy's Advanced Reactor Demonstration Program (ARDP).",
    description: "Kairos Power is developing the KP-FHR (Kairos Power Fluoride Salt-Cooled High-Temperature Reactor), which uses molten fluoride salt as coolant and ceramic-coated pebble fuel called TRISO (TRi-structural ISOtropic) fuel particles. The design combines the proven safety of high-temperature gas reactor fuel with the superior heat transfer properties of molten salt coolant.",
    exciting: "Kairos received NRC approval to build its Hermes demonstration reactor in Oak Ridge, Tennessee — the first new non-water-cooled reactor authorized for construction in the U.S. in over 50 years. Their iterative, hardware-focused development approach emphasizes rapid prototyping and testing, a methodology more common in Silicon Valley than in traditional nuclear.",
    challenges: "First-of-a-kind technology risk, scaling from demonstration to commercial deployment, and establishing a supply chain for TRISO fuel and fluoride salt coolant. Competing with more established reactor designs for utility contracts.",
    recentNews: [
      { title: "Kairos Power's Hermes reactor construction advances in Tennessee", url: "https://kairospower.com/news/" },
      { title: "Kairos receives additional DOE funding for reactor development", url: "https://kairospower.com/news/" },
      { title: "Kairos Power expands team and facilities for Hermes project", url: "https://kairospower.com/news/" },
    ],
  },
  {
    name: "Centrus Energy",
    slug: "centrus-energy",
    website: "https://www.centrusenergy.com",
    hq: "Bethesda, Maryland, USA",
    focus: "Uranium enrichment and HALEU production",
    purePlay: true,
    isPublic: true,
    ticker: "LEU",
    exchange: "NYSE",
    description: "Centrus Energy is a trusted American supplier of nuclear fuel and services. Since 1998, the company has provided its utility customers with more than 1,850 reactor years of fuel. Critically, Centrus is the only U.S.-owned, U.S.-technology enrichment company and is leading the effort to produce HALEU (High-Assay Low-Enriched Uranium) — the fuel required by most advanced reactor designs.",
    exciting: "Centrus began producing HALEU at its Piketon, Ohio facility in 2023 — the first new U.S. uranium enrichment in 70 years. HALEU is essential for nearly every advanced reactor design being developed, making Centrus a critical link in the advanced nuclear fuel supply chain. In December 2025, Centrus launched commercial LEU enrichment activities with new centrifuge manufacturing, targeting new capacity online by 2029.",
    challenges: "Scaling HALEU production to meet the needs of the emerging advanced reactor market requires massive capital investment. Currently, Russia is the only large-scale commercial HALEU producer, creating a geopolitical imperative to develop Western supply. Enrichment technology is sensitive from a nonproliferation standpoint.",
    recentNews: [
      { title: "Centrus launches commercial LEU enrichment activities", url: "https://www.centrusenergy.com/news/centrus-launches-commercial-leu-enrichment-activities/" },
      { title: "Centrus reports 2025 revenue of $448.7 million", url: "https://investors.centrusenergy.com/news-releases" },
      { title: "Centrus secures DOE contract extension for HALEU production", url: "https://investors.centrusenergy.com/news-releases" },
    ],
  },
  {
    name: "GE Vernova (GE Hitachi Nuclear Energy)",
    slug: "ge-vernova",
    website: "https://www.gevernova.com/nuclear",
    hq: "Wilmington, North Carolina, USA (GE Hitachi); Cambridge, Massachusetts (GE Vernova)",
    focus: "Nuclear reactor design, services, and SMR technology",
    purePlay: false,
    isPublic: true,
    ticker: "GEV",
    exchange: "NYSE",
    description: "GE Hitachi Nuclear Energy is a joint venture between GE Vernova and Hitachi, combining decades of nuclear engineering expertise. The company services the existing global fleet of boiling water reactors and is developing the BWRX-300, a 300 MWe small modular reactor. GE Vernova, the parent company, is a broad energy technology conglomerate that also includes wind, gas, and grid businesses.",
    exciting: "The BWRX-300 has been selected for deployment in multiple countries including Canada (Ontario Power Generation), Poland, and the Czech Republic. Its simplified design — using natural circulation and a steel/concrete composite containment — targets a construction cost significantly lower than conventional nuclear plants. GE Hitachi's extensive experience with BWR technology provides a strong foundation.",
    challenges: "As part of a larger conglomerate, nuclear competes for capital and attention with other GE Vernova divisions. The BWRX-300 is still in the licensing process in most markets. Competition from other SMR designs is intensifying.",
    recentNews: [
      { title: "Ontario Power Generation advances BWRX-300 deployment at Darlington", url: "https://www.gevernova.com/nuclear/news" },
      { title: "Poland selects GE Hitachi BWRX-300 for nuclear program", url: "https://www.gevernova.com/nuclear/news" },
      { title: "GE Vernova reports growing nuclear order backlog", url: "https://www.gevernova.com/nuclear/news" },
    ],
  },
  {
    name: "Westinghouse Electric Company",
    slug: "westinghouse",
    website: "https://www.westinghousenuclear.com",
    hq: "Cranberry Township, Pennsylvania, USA",
    focus: "Nuclear reactor design, fuel, services, and decommissioning",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Acquired by Cameco Corporation (NYSE: CCJ) and Brookfield Renewable Partners (NYSE: BEP) in November 2023 for $7.9 billion. Previously owned by Toshiba, and before that by BNFL. One of the oldest nuclear companies in the world.",
    description: "Westinghouse is one of the world's most established nuclear companies, with roots dating back to the dawn of the commercial nuclear era. The company designed the first commercial pressurized water reactor and today provides fuel, services, and technology to approximately half of the world's operating nuclear plants. Westinghouse's AP1000 is the most advanced Generation III+ reactor design in operation, with four units operating in China and two at the Vogtle plant in Georgia, USA.",
    exciting: "The AP1000's proven design and recent operational success at Vogtle (the first new U.S. nuclear units in 30+ years) positions Westinghouse for international growth. The company is also developing the AP300 SMR and the eVinci microreactor, expanding its portfolio across the spectrum. Westinghouse was acquired by Cameco and Brookfield Renewable Partners in 2023 for $7.9 billion, signaling strong confidence in nuclear's future.",
    challenges: "The Vogtle project experienced significant cost overruns and delays (original budget ~$14B, final cost ~$35B), which has created skepticism about large nuclear construction projects. Westinghouse must demonstrate that lessons learned will prevent similar issues in future builds.",
    recentNews: [
      { title: "Westinghouse pursues AP1000 and AP300 deployments internationally", url: "https://www.westinghousenuclear.com/about/news" },
      { title: "Vogtle Units 3 and 4 achieve full commercial operation", url: "https://www.westinghousenuclear.com/about/news" },
      { title: "Westinghouse advances eVinci microreactor for defense and remote power", url: "https://www.westinghousenuclear.com/about/news" },
    ],
  },
  {
    name: "Framatome",
    slug: "framatome",
    website: "https://www.framatome.com",
    hq: "Paris, France",
    focus: "Nuclear reactor components, fuel, instrumentation, and services",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Subsidiary of EDF (Électricité de France), which owns 75.5%. Mitsubishi Heavy Industries holds 19.5%, and Assystem holds 5%. EDF is majority state-owned (French government holds ~84%). EDF was taken fully private in 2023 via a €9.7 billion tender offer.",
    description: "Framatome (majority-owned by EDF, the French state utility) is a global leader in nuclear energy technology and services. The company designs and manufactures fuel assemblies, reactor components, and instrumentation and control systems. Framatome is a key partner in the EPR (European Pressurized Reactor) program and services a large portion of the global nuclear fleet.",
    exciting: "As part of France's ambitious nuclear expansion program — which includes building at least 6 new EPR2 reactors — Framatome is at the center of Europe's nuclear renaissance. The company's deep expertise in nuclear fuel and components makes it an essential partner for operators worldwide. Framatome is also developing advanced fuel designs including accident-tolerant fuels (ATF) that could further improve reactor safety.",
    challenges: "The EPR program has faced delays and cost overruns (Flamanville 3, Olkiluoto 3, Hinkley Point C). Framatome must help deliver the EPR2 on time and on budget to restore confidence. Competition from Russian and Chinese nuclear exporters in global markets.",
    recentNews: [
      { title: "Framatome begins manufacturing for France's EPR2 reactor program", url: "https://www.framatome.com/medias/news" },
      { title: "Framatome advances accident-tolerant fuel development", url: "https://www.framatome.com/medias/news" },
      { title: "Framatome expands North American fuel manufacturing capacity", url: "https://www.framatome.com/medias/news" },
    ],
  },
  {
    name: "Terrestrial Energy",
    slug: "terrestrial-energy",
    website: "https://www.terrestrialenergy.com",
    hq: "Oakville, Ontario, Canada",
    focus: "Integral Molten Salt Reactor (IMSR) design and development",
    purePlay: true,
    isPublic: true,
    ticker: "IMSR",
    exchange: "NASDAQ",
    description: "Terrestrial Energy is developing the Integral Molten Salt Reactor (IMSR), a Generation IV nuclear plant that uses liquid molten salt as both fuel and coolant. Founded in 2013, the company is now publicly traded under the IMSR ticker. The IMSR is designed to deliver both electricity and high-temperature industrial heat (up to 585 C), targeting applications like hydrogen production, desalination, and petrochemical processing where conventional reactors are often less practical.",
    exciting: "The IMSR's use of liquid fuel dissolved directly in molten salt is a fundamentally different approach — it operates at near-atmospheric pressure, reducing pressure-driven accident risk and simplifying plant systems. Terrestrial Energy has advanced engagement with both U.S. and Canadian regulators, including DOE pilot program agreements and CNSC vendor design review progress. With fresh public-market capital and a clear industrial heat strategy, IMSR is one of the most closely watched molten salt programs.",
    challenges: "Molten salt reactor technology, while theoretically elegant, has limited operational history — the last MSR (ORNL's Molten-Salt Reactor Experiment) operated in the 1960s. Material corrosion from fluoride salts at high temperatures remains an engineering challenge. The company is pre-revenue and faces a long path to first commercial deployment. Competition from other SMR designs with more conventional (and better-understood) technology is intense.",
    recentNews: [
      { title: "Terrestrial Energy announces Q4 and full year 2025 results", url: "https://ir.terrestrialenergy.com/" },
      { title: "Terrestrial Energy advances CNSC Vendor Design Review for IMSR", url: "https://www.terrestrialenergy.com/news/" },
      { title: "Terrestrial Energy targets industrial heat market with molten salt technology", url: "https://www.terrestrialenergy.com/news/" },
    ],
  },
  {
    name: "Korea Hydro & Nuclear Power (KHNP)",
    slug: "khnp",
    website: "https://www.khnp.co.kr/eng",
    hq: "Gyeongju, South Korea",
    focus: "Nuclear plant operation, APR1400 exports, and SMR development",
    purePlay: true,
    isPublic: false,
    fundingInfo: "State-owned utility subsidiary of Korea Electric Power Corporation (KEPCO). KHNP is the core operator of South Korea's nuclear fleet and leads EPC/export programs through Team Korea partnerships.",
    description: "Korea Hydro & Nuclear Power (KHNP) is South Korea's primary nuclear operator and one of the most experienced builders of standardized pressurized water reactors. It operates a large domestic fleet and is central to the country's export strategy for APR1400 reactors. KHNP's project delivery track record in Korea and the UAE has made it a benchmark for schedule discipline in modern nuclear construction.",
    exciting: "KHNP combines utility-scale operating know-how with export execution — a rare combination in global nuclear. The company is a leading bidder in new-build markets and is also expanding into advanced reactor work, including SMRs and digital plant upgrades. As countries prioritize energy security, KHNP's ability to deliver full-plant programs has strategic value.",
    challenges: "As a state-linked entity, KHNP's strategy can shift with national policy cycles. Export projects face geopolitical, financing, and localization hurdles, especially in competitive tenders against Western and state-backed rivals. Long-term profitability is also influenced by domestic tariff and market reform decisions.",
    recentNews: [
      { title: "KHNP reports restart and continued operation progress across domestic reactor fleet", url: "https://www.khnp.co.kr/eng/content/688/main.do?mnCd=EN030201" },
      { title: "KHNP advances international new-build cooperation under Team Korea framework", url: "https://www.khnp.co.kr/eng/content/688/main.do?mnCd=EN030201" },
      { title: "KHNP expands SMR and advanced nuclear R&D initiatives", url: "https://www.khnp.co.kr/eng/content/688/main.do?mnCd=EN030201" },
    ],
  },
  {
    name: "Rosatom",
    slug: "rosatom",
    website: "https://www.rosatom.ru/en/",
    hq: "Moscow, Russia",
    focus: "State nuclear conglomerate: reactor exports, fuel cycle, and services",
    purePlay: true,
    isPublic: false,
    fundingInfo: "State corporation wholly owned by the Russian Federation. Operates across mining, enrichment, fuel fabrication, reactor construction, operations support, and decommissioning.",
    description: "Rosatom is one of the most vertically integrated nuclear organizations in the world, active across the full value chain from uranium to reactor exports. Through subsidiaries such as ASE and TVEL, it delivers VVER reactor projects, fuel services, and long-term operating support in multiple countries. Its bundled offering often includes financing, fuel, and training.",
    exciting: "Rosatom's integrated export model has historically allowed rapid international project rollout, particularly in emerging markets seeking turnkey nuclear programs. The company also remains influential in advanced fuel cycles, fast reactors, and isotope production. Few competitors can match its full-stack nuclear delivery capability.",
    challenges: "Sanctions, geopolitics, and national security concerns are major constraints in many Western-aligned markets. Financing and insurance structures can be harder to secure under heightened political risk. Country customers also face long-term dependence concerns around fuel and service supply continuity.",
    recentNews: [
      { title: "Rosatom reports progress on international VVER construction portfolio", url: "https://www.rosatom.ru/en/press-centre/news/" },
      { title: "Rosatom outlines updates in fuel cycle and enrichment programs", url: "https://www.rosatom.ru/en/press-centre/news/" },
      { title: "Rosatom highlights global isotope and research reactor developments", url: "https://www.rosatom.ru/en/press-centre/news/" },
    ],
  },
  {
    name: "China National Nuclear Corporation (CNNC)",
    slug: "cnnc",
    website: "https://en.cnnc.com.cn",
    hq: "Beijing, China",
    focus: "State nuclear development: reactor construction, fuel cycle, and R&D",
    purePlay: true,
    isPublic: false,
    fundingInfo: "State-owned enterprise under China's central government. CNNC oversees reactor development, engineering, fuel services, and international cooperation through multiple listed and unlisted subsidiaries.",
    description: "China National Nuclear Corporation (CNNC) is one of the principal organizations behind China's rapid nuclear expansion. The group is involved in domestic construction of Hualong One and other reactor technologies, alongside fuel fabrication, uranium procurement, and research programs. CNNC is also increasingly active in export and partnership discussions across Asia and beyond.",
    exciting: "CNNC sits at the center of the world's largest current nuclear buildout. The scale and pace of deployment provide valuable execution learning curves, supply chain depth, and manufacturing momentum. CNNC's broad platform across construction, fuel, and operations gives it long-term strategic resilience.",
    challenges: "Limited transparency compared with publicly listed Western peers can make direct benchmarking more difficult for international investors and analysts. Export growth depends on host-country politics, financing structures, and standards alignment. Global market access can also be constrained by trade and security tensions.",
    recentNews: [
      { title: "CNNC reports continued progress on domestic Hualong One construction program", url: "https://en.cnnc.com.cn/col/col16553/index.html" },
      { title: "CNNC highlights advances in fuel cycle and nuclear technology R&D", url: "https://en.cnnc.com.cn/col/col16553/index.html" },
      { title: "CNNC expands international nuclear cooperation initiatives", url: "https://en.cnnc.com.cn/col/col16553/index.html" },
    ],
  },
  {
    name: "EDF (Électricité de France)",
    slug: "edf",
    website: "https://www.edf.fr/en",
    hq: "Paris, France",
    focus: "Utility-scale nuclear generation and new EPR2 reactor program",
    purePlay: false,
    isPublic: false,
    fundingInfo: "Majority state-owned and fully renationalized by the French government in 2023. EDF operates one of the largest nuclear fleets in the world and anchors France's long-term new-build strategy.",
    description: "EDF is one of the world's most important nuclear operators, running France's extensive reactor fleet and playing a central role in European energy security. The company is responsible for life-extension investments across existing units while preparing a new generation of EPR2 reactors. EDF also has a significant international presence through engineering, project participation, and subsidiaries.",
    exciting: "Few organizations have EDF's operating scale and institutional nuclear experience. France's recommitment to nuclear expansion puts EDF at the center of Europe's baseload decarbonization strategy. If EDF can execute EPR2 with improved schedule and cost discipline, it could reset confidence in large-reactor delivery.",
    challenges: "EDF faces heavy capital requirements, aging assets, and complex outage management. Prior EPR projects experienced high-profile delays and overruns, and investors will closely watch whether execution has materially improved. Electricity pricing policy and political mandates can also affect financial flexibility.",
    recentNews: [
      { title: "EDF updates France's nuclear fleet maintenance and production outlook", url: "https://www.edf.fr/en/the-edf-group/dedicated-sections/journalists/all-press-releases" },
      { title: "EDF advances planning work for France's EPR2 reactor program", url: "https://www.edf.fr/en/the-edf-group/dedicated-sections/journalists/all-press-releases" },
      { title: "EDF reports progress on long-term nuclear investment roadmap", url: "https://www.edf.fr/en/the-edf-group/dedicated-sections/journalists/all-press-releases" },
    ],
  },
  {
    name: "Commonwealth Fusion Systems",
    slug: "commonwealth-fusion-systems",
    website: "https://cfs.energy",
    hq: "Devens, Massachusetts, USA",
    focus: "Fusion energy development (SPARC tokamak and ARC power plant)",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private MIT spinout founded in 2018. Has raised more than $2 billion from investors including Breakthrough Energy Ventures, Temasek, The Engine, and strategic energy partners.",
    description: "Commonwealth Fusion Systems (CFS) is building one of the world's most closely watched private fusion programs. Its near-term focus is SPARC, a compact tokamak designed to demonstrate net fusion energy performance using high-temperature superconducting magnets. CFS plans to follow SPARC with ARC, a grid-scale commercial fusion power plant concept.",
    exciting: "CFS helped prove high-field magnet performance at scale, a major technical unlock for compact tokamak designs. The company has moved quickly from lab breakthroughs to large hardware and facility buildout, with SPARC construction underway in Massachusetts. Its strong capital base and institutional partnerships make CFS a leading contender in fusion commercialization.",
    challenges: "Fusion timelines remain inherently uncertain, and major plasma physics and materials risks still lie between demonstrations and commercial plants. Capital intensity is extreme even by nuclear standards. CFS must deliver repeatable engineering milestones while managing expectations around power-delivery schedules.",
    recentNews: [
      { title: "CFS provides SPARC construction and commissioning pathway updates", url: "https://cfs.energy/news-and-media/" },
      { title: "CFS details progress in high-temperature superconducting magnet program", url: "https://cfs.energy/news-and-media/" },
      { title: "CFS advances commercial ARC fusion plant development strategy", url: "https://cfs.energy/news-and-media/" },
    ],
  },
  {
    name: "General Atomics",
    slug: "general-atomics",
    website: "https://www.ga.com",
    hq: "San Diego, California, USA",
    focus: "Fusion research, advanced reactors, and nuclear technology systems",
    purePlay: false,
    isPublic: false,
    fundingInfo: "Private defense and technology company with diversified operations spanning aerospace, defense, and energy. Nuclear programs include fusion research and advanced reactor concepts via General Atomics Electromagnetic Systems.",
    description: "General Atomics is a long-standing U.S. technology company with deep roots in advanced energy and fusion science. It operates key programs such as the DIII-D National Fusion Facility (under U.S. DOE contract) and develops nuclear-related technologies through multiple divisions. While not a pure nuclear equity story, GA remains highly influential in U.S. nuclear innovation ecosystems.",
    exciting: "General Atomics brings decades of engineering depth and institutional credibility to fusion and advanced reactor work. Its role in DIII-D positions the company close to frontier fusion science, while its broader systems capabilities support commercialization pathways. GA's ability to bridge government research and industrial execution is a meaningful differentiator.",
    challenges: "Because General Atomics is privately held and diversified, outside investors have limited transparency into standalone nuclear economics. Many programs depend on public-sector funding cycles and long development timelines. Converting research leadership into near-term commercial reactor deployment remains a non-trivial challenge.",
    recentNews: [
      { title: "General Atomics reports new milestones at DIII-D fusion research facility", url: "https://www.ga.com/press-releases" },
      { title: "GA-EMS highlights advanced reactor and fuel cycle development work", url: "https://www.ga.com/press-releases" },
      { title: "General Atomics expands partnerships across advanced energy systems", url: "https://www.ga.com/press-releases" },
    ],
  },
  {
    name: "Helion Energy",
    slug: "helion-energy",
    website: "https://www.helionenergy.com",
    hq: "Everett, Washington, USA",
    focus: "Fusion energy — pulsed non-ignition field-reversed configuration",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Founded in 2013 by David Kirtley. Has raised over $577 million in total funding. Key investors include Sam Altman (OpenAI CEO, who served as chairman), SoftBank (led a $425 million round in January 2025 valuing the company at $5.4 billion), Mithril Capital, Capricorn Investment Group, and Y Combinator. One of the highest-valued private fusion companies in the world.",
    description: "Helion Energy is a privately held fusion energy company developing a radically different approach to fusion power. Unlike tokamak designs (which aim to confine plasma in a magnetic donut), Helion uses a pulsed field-reversed configuration (FRC) — accelerating two plasma rings to over 1 million mph and colliding them to achieve fusion conditions. The company's approach is designed to directly convert fusion energy into electricity without a steam turbine, using electromagnetic induction.",
    exciting: "In February 2026, Helion's Polaris prototype became the first privately funded fusion machine to demonstrate measurable deuterium-tritium (D-T) fusion, achieving plasma temperatures of 150 million degrees Celsius — an industry first. Helion has a power purchase agreement with Microsoft to deliver fusion electricity by 2028. Construction of their first commercial plant, Orion, is underway in Malaga, Washington, with all major permits secured. Helion's direct energy conversion approach could make fusion plants far simpler and cheaper than conventional steam-cycle designs.",
    challenges: "Fusion remains one of the hardest engineering problems in history. While Helion has hit impressive milestones, sustained net energy gain (Q > 1) has not yet been publicly demonstrated. The 2028 Microsoft PPA timeline is extremely ambitious. Scaling from laboratory prototypes to a grid-connected power plant involves enormous engineering leaps. Regulatory frameworks for fusion are still being developed.",
    recentNews: [
      { title: "Helion's Polaris achieves first private D-T fusion at 150 million °C", url: "https://www.helionenergy.com/articles/helion-achieves-new-fusion-energy-milestones/" },
      { title: "Helion secures land and begins building world's first fusion power plant", url: "https://www.helionenergy.com/articles/helion-secures-land-and-begins-building-site-of-worlds-first-fusion-power-plant/" },
      { title: "Helion raises $425M from SoftBank at $5.4B valuation", url: "https://www.helionenergy.com/articles/" },
    ],
  },
  {
    name: "X-energy",
    slug: "x-energy",
    website: "https://x-energy.com",
    hq: "Rockville, Maryland, USA",
    focus: "High-Temperature Gas-Cooled Reactor (HTGR) and TRISO fuel manufacturing",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private (IPO filing pending). Founded in 2009 by Kam Ghaffarian. Has raised over $1.7 billion in total funding. Key investors include Ares Management, the U.S. Department of Energy (ARDP), and strategic partners. Filed a draft IPO registration statement with the SEC in March 2026. Previously attempted a SPAC merger in 2022 that was later withdrawn.",
    description: "X-energy is developing the Xe-100, an 80 MWe high-temperature gas-cooled reactor (HTGR) that uses helium as its coolant and TRISO (TRi-structural ISOtropic) fuel particles — tiny uranium kernels encased in multiple layers of ceramic and carbon that act as their own containment. The company is vertically integrated: through its TRISO-X subsidiary, it is building the first commercial TRISO fuel fabrication facility in the United States in Oak Ridge, Tennessee.",
    exciting: "The Xe-100's TRISO fuel is often called 'the most robust nuclear fuel on Earth' — it can withstand temperatures over 1,600°C without releasing fission products, making a meltdown physically impossible. The reactor produces steam at 565°C, hot enough for industrial process heat applications. X-energy has partnerships with Dow Chemical (to power an industrial site), the U.S. Department of Defense, and Talen Energy for gigawatt-scale deployment evaluations. The TRISO-X fuel facility will serve not only X-energy's reactors but could supply fuel for other advanced reactor designs.",
    challenges: "First-of-a-kind construction risk for both the reactor and fuel facility. HTGR technology, while proven in concept (German AVR/THTR, U.S. Fort St. Vrain), has a mixed operational history. Competing for utility contracts against more established LWR-based SMRs. The TRISO fuel supply chain is still being established at commercial scale.",
    recentNews: [
      { title: "X-energy submits draft IPO registration statement to the SEC", url: "https://www.x-energy.com/news/" },
      { title: "X-energy and Talen Energy evaluate gigawatt-scale Xe-100 deployment", url: "https://www.x-energy.com/news/" },
      { title: "X-energy and IHI Corporation partner on U.S.-Japan SMR supply chain", url: "https://www.x-energy.com/news/" },
    ],
  },
  {
    name: "Holtec International",
    slug: "holtec",
    website: "https://www.holtec.com",
    hq: "Camden, New Jersey, USA",
    focus: "SMR design, spent fuel storage, and nuclear plant decommissioning",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Founded in 1986 by Kris Singh. Holtec is entirely privately held with no known outside institutional investors — an unusual position for a company of its scale. Revenue comes from its established nuclear services business (dry cask storage, decommissioning contracts). Received $1.5 billion in DOE loan guarantees for the Palisades restart.",
    description: "Holtec International is a diversified nuclear technology company that has become one of the most consequential — and controversial — players in the U.S. nuclear industry. Originally known for designing dry cask storage systems for spent nuclear fuel (the HI-STORM and HI-STAR systems used at reactor sites worldwide), Holtec has expanded aggressively into plant decommissioning and new reactor construction. The company acquired the shuttered Palisades nuclear plant in Michigan and the Oyster Creek site in New Jersey, and is developing the SMR-300 (an evolution of the earlier SMR-160), a 300 MWe light-water small modular reactor designed with passive safety systems.",
    exciting: "Holtec's 'Mission 2030' program aims to build America's first SMR-300 units at the Palisades site in Michigan — a bold plan to transform a decommissioning site into a showcase for new nuclear. The company successfully restarted the Palisades plant with $1.5 billion in DOE loan support, making it the first U.S. nuclear plant to come back from retirement. The SMR-300's passive safety design requires no operator action or external power for emergency cooling, relying entirely on gravity and natural circulation.",
    challenges: "Holtec has faced scrutiny over its business practices, including questions about decommissioning fund management and contract disputes. The company's ambitious promises — from rapid SMR deployment to plant restarts — have sometimes outpaced execution. NRC licensing of the SMR-300 is still in early stages. Holtec is privately held, making financial transparency more limited than public competitors.",
    recentNews: [
      { title: "Holtec launches 'Mission 2030' to deploy first SMR-300s at Palisades", url: "https://www.holtec.com/news" },
      { title: "Palisades nuclear plant restart advances with DOE loan support", url: "https://www.holtec.com/news" },
      { title: "Holtec advances SMR-300 design for NRC pre-application review", url: "https://www.holtec.com/news" },
    ],
  },
  {
    name: "Rolls-Royce SMR",
    slug: "rolls-royce-smr",
    website: "https://www.rolls-royce-smr.com",
    hq: "Derby, United Kingdom",
    focus: "Factory-built small modular reactor for UK and international markets",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Subsidiary of Rolls-Royce Holdings plc (LON: RR). Backed by a consortium including the UK government (£210 million), BNF Resources, Exelon Generation, and Qatar Investment Authority. Rolls-Royce Holdings is publicly traded on the London Stock Exchange.",
    description: "Rolls-Royce SMR is a subsidiary of Rolls-Royce Holdings plc dedicated to developing a 470 MWe pressurized water reactor designed for factory manufacture and rapid on-site assembly. The concept leverages Rolls-Royce's decades of experience building nuclear reactors for the Royal Navy's submarine fleet. The SMR design uses proven PWR technology but packages it in a modular format where major components are manufactured in a centralized factory and shipped to site, targeting a 4-year construction timeline. The company has grown to over 860 employees.",
    exciting: "The UK government has committed substantial funding to Rolls-Royce SMR as a cornerstone of its energy security strategy — Great British Nuclear selected the design for potential deployment at multiple UK sites. The factory-build approach could solve nuclear's biggest problem: construction cost and schedule overruns. By manufacturing components in controlled factory conditions and assembling on-site like large industrial equipment, Rolls-Royce aims to deliver nuclear plants at predictable cost. The company is also pursuing international markets including the Czech Republic, the Netherlands, and Turkey.",
    challenges: "The design is still progressing through the UK's Generic Design Assessment (GDA) — a rigorous multi-year regulatory review. No Rolls-Royce SMR has been built yet, so cost and schedule projections remain theoretical. Competition from other SMR designs (GE Hitachi BWRX-300, NuScale VOYGR) is fierce. Building the factory manufacturing capability itself requires major upfront investment.",
    recentNews: [
      { title: "UK's Great British Nuclear selects Rolls-Royce SMR for deployment sites", url: "https://www.rolls-royce-smr.com/press" },
      { title: "Rolls-Royce SMR progresses through UK Generic Design Assessment", url: "https://www.rolls-royce-smr.com/press" },
      { title: "Rolls-Royce SMR pursues international partnerships in Europe and beyond", url: "https://www.rolls-royce-smr.com/press" },
    ],
  },
  // === NEW COMPANIES ===
  {
    name: "Radiant Industries",
    slug: "radiant",
    website: "https://www.radiantnuclear.com",
    hq: "El Segundo, California, USA",
    focus: "Portable nuclear microreactors to replace diesel generators",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Founded in 2019 by Doug Bernauer, a former SpaceX engineer. Total funding exceeds $565 million across multiple rounds. Raised $100 million in Series C (November 2024) and an additional $165 million Series C extension (May 2025) led by DCVC. In December 2025, Radiant raised over $300 million in a Series D round. Other investors include Union Square Ventures and Founders Fund.",
    description: "Radiant Industries is developing the Kaleidos, a portable nuclear microreactor designed to be transported by truck, ship, or aircraft and deployed anywhere diesel generators currently operate. The reactor uses TRISO-based HALEU fuel and a gas-cooled design to produce approximately 1 MWe of electricity — enough to power about 1,000 homes or a forward military base. Founded by Doug Bernauer, who previously worked on propulsion systems at SpaceX, Radiant brings a Silicon Valley rapid-iteration philosophy to nuclear engineering.",
    exciting: "Radiant's vision is to mass-produce microreactors like vehicles off an assembly line — a first for nuclear. In October 2024, the company completed a successful passive cooldown test, demonstrating the reactor can safely shut down without operator intervention or external power. In April 2025, the DOE selected Radiant to receive HALEU fuel for its first reactor test at Idaho National Laboratory's DOME facility, scheduled for 2026. If successful, Kaleidos would be the first new commercial test reactor operated in the U.S. in decades. Radiant has grown to nearly 200 employees.",
    challenges: "The microreactor market is unproven — no company has yet commercially deployed a portable reactor. NRC licensing for a transportable reactor is unprecedented and may face regulatory hurdles. HALEU fuel supply remains constrained industry-wide. The economics of mass-produced reactors are theoretical until a factory is built and operating. Competition from other microreactor developers (Westinghouse eVinci, BWXT BANR) is growing.",
    recentNews: [
      { title: "Radiant selected by DOE to receive HALEU fuel for first Kaleidos reactor test", url: "https://www.radiantnuclear.com/blog/haleu-allocation/" },
      { title: "Radiant raises over $300 million in Series D funding", url: "https://www.radiantnuclear.com/blog/series-d-announcement/" },
      { title: "Radiant completes passive cooldown test for Kaleidos microreactor", url: "https://www.radiantnuclear.com/blog/passive-cooldown-demo/" },
    ],
  },
  {
    name: "NANO Nuclear Energy",
    slug: "nano-nuclear",
    website: "https://nanonuclearenergy.com",
    hq: "New York, New York, USA",
    focus: "Micro modular reactors, portable nuclear power, and fuel transportation",
    purePlay: true,
    isPublic: true,
    ticker: "NNE",
    exchange: "NASDAQ",
    description: "NANO Nuclear Energy is a publicly traded advanced nuclear energy company developing two proprietary microreactor platforms: ZEUS, a solid-core battery reactor, and ODIN, a low-pressure coolant reactor. In January 2025, NANO Nuclear acquired Ultra Safe Nuclear Corporation's patented Micro Modular Reactor (MMR®) and Pylon transportable reactor technologies for $8.5 million, significantly expanding its reactor portfolio and patent library. The company also operates HALEU Energy Fuel Inc., focused on nuclear fuel fabrication and transportation logistics. NANO Nuclear IPO'd on NASDAQ in 2024.",
    exciting: "NANO Nuclear is one of the few pure-play publicly traded microreactor companies, giving retail investors direct exposure to the portable nuclear market. The MMR® acquisition added one of the highest technology-readiness-level advanced reactors in development. The company's vertically integrated approach — spanning reactor design, fuel fabrication, and fuel transportation via its subsidiary Advanced Fuel Transportation Inc. (AFT) — is unique in the industry. NANO Nuclear has approximately 50 employees and a market cap of roughly $690 million as of early 2026.",
    challenges: "The company is pre-revenue with no operational reactors. Multiple reactor designs in parallel (ZEUS, ODIN, MMR®) could dilute focus and resources. NRC licensing for any of these designs is years away. The stock has been volatile, trading as high as $45 and as low as $17 since its 2024 IPO. Competition in the microreactor space is fierce.",
    recentNews: [
      { title: "NANO Nuclear closes acquisition of patented MMR® and Pylon reactor technologies", url: "https://ir.nanonuclearenergy.com/news-releases/news-release-details/nano-nuclear-energy-closes-acquisition-patented-micro-modular" },
      { title: "NANO Nuclear reports fiscal year 2025 financial results", url: "https://ir.nanonuclearenergy.com/news-releases/news-release-details/nano-nuclear-reports-fiscal-year-2025-financial-results-and" },
      { title: "NANO Nuclear announces Q2 fiscal 2026 operational highlights", url: "https://ir.nanonuclearenergy.com/news-releases" },
    ],
  },
  {
    name: "Lightbridge Corporation",
    slug: "lightbridge",
    website: "https://www.ltbridge.com",
    hq: "Reston, Virginia, USA",
    focus: "Advanced metallic nuclear fuel technology",
    purePlay: true,
    isPublic: true,
    ticker: "LTBR",
    exchange: "NASDAQ",
    description: "Lightbridge Corporation is developing a next-generation metallic nuclear fuel that could significantly improve the performance, economics, and safety of both existing and new nuclear reactors. Unlike conventional ceramic uranium oxide fuel pellets, Lightbridge's patented fuel uses a metallic alloy of uranium and zirconium in a unique multi-lobe rod design that increases the fuel's surface area and thermal conductivity. The company was founded in 2006 and has been collaborating with national laboratories including Idaho National Laboratory (INL) and the Canadian Nuclear Laboratories (CNL) on fuel irradiation testing.",
    exciting: "Lightbridge's fuel technology is a 'drop-in' upgrade — it can be used in existing reactors without major modifications, potentially increasing power output by up to 10% while improving safety margins. The metallic fuel's higher thermal conductivity means lower operating temperatures and better performance during accident scenarios. In April 2026, Lightbridge received a U.S. patent for metallic fuel assemblies for CANDU reactors, expanding its addressable market to Canada's reactor fleet. The fuel could also extend the operating life of aging reactors, making it relevant to the global fleet of 440+ operating reactors.",
    challenges: "Lightbridge is still in the fuel qualification and testing phase — commercial deployment is years away. The company is pre-revenue with ongoing net losses (fiscal year 2025 net loss of approximately $12 million). Fuel qualification requires extensive irradiation testing and NRC approval, which is a multi-year process. The company's market cap is small (~$150 million), making it a speculative investment. Competition from other advanced fuel programs (e.g., Framatome's accident-tolerant fuel) exists.",
    recentNews: [
      { title: "Lightbridge receives U.S. patent for metallic fuel assemblies for CANDU reactors", url: "https://www.ltbridge.com/investors/news-events/press-releases" },
      { title: "Lightbridge provides business update and fiscal year 2025 financial results", url: "https://www.ltbridge.com/investors/news-events/press-releases/detail/457/lightbridge-provides-business-update-and-announces-fiscal-year-2025-financial-results" },
      { title: "Lightbridge advances fuel irradiation testing at Idaho National Laboratory", url: "https://www.ltbridge.com/investors/news-events/press-releases" },
    ],
  },
  {
    name: "Uranium Energy Corp",
    slug: "uranium-energy-corp",
    website: "https://www.uraniumenergy.com",
    hq: "Corpus Christi, Texas, USA",
    focus: "U.S.-focused uranium mining, exploration, and physical uranium holdings",
    purePlay: true,
    isPublic: true,
    ticker: "UEC",
    exchange: "NYSE American",
    description: "Uranium Energy Corp (UEC) is the largest U.S.-listed pure-play uranium company, focused on low-cost in-situ recovery (ISR) production in Texas and Wyoming. UEC owns two fully licensed and constructed ISR hub-and-spoke processing platforms — the Hobson plant in South Texas and the Irigaray plant in Wyoming — plus a portfolio of permitted U.S. projects and exploration assets in Canada (Athabasca Basin) and Paraguay. The company also holds one of the largest physical uranium inventories of any North American producer, acquired during periods of low spot prices.",
    exciting: "UEC is positioned as a domestic supply solution at a time when U.S. utilities and the federal government are actively working to reduce dependence on Russian and Kazakh uranium. The company restarted production at its Wyoming Christensen Ranch operation in 2024 and is ramping ISR output across its Texas and Wyoming hubs. Its physical uranium holdings act as a leveraged play on uranium spot prices without the operational risks of new mine construction. UEC's Athabasca Basin assets (acquired via the UEX and Rio Tinto Roughrider transactions) give it exposure to some of the highest-grade undeveloped uranium deposits on Earth.",
    challenges: "Uranium spot prices remain volatile and well below incentive levels for some higher-cost projects. ISR production ramp-ups have historically taken longer than projected. UEC remains unprofitable on a GAAP basis in most quarters, with earnings heavily influenced by uranium price movements and inventory revaluations. Permitting for new U.S. mines is slow, and water-use regulations affect ISR specifically.",
    recentNews: [
      { title: "UEC reports production ramp at Christensen Ranch and Hobson hub", url: "https://www.uraniumenergy.com/news/" },
      { title: "UEC completes acquisition of Rio Tinto's Roughrider uranium project", url: "https://www.uraniumenergy.com/news/" },
      { title: "UEC quarterly results and physical uranium inventory update", url: "https://www.uraniumenergy.com/news/" },
    ],
  },
  {
    name: "Denison Mines Corp",
    slug: "denison-mines",
    website: "https://www.denisonmines.com",
    hq: "Toronto, Ontario, Canada",
    focus: "Uranium exploration and development in Canada's Athabasca Basin",
    purePlay: true,
    isPublic: true,
    ticker: "DNN",
    exchange: "NYSE American",
    description: "Denison Mines is a uranium exploration and development company with a portfolio of projects in Saskatchewan's Athabasca Basin, the highest-grade uranium district in the world. Its flagship asset is the 95%-owned Wheeler River project, which hosts the Phoenix and Gryphon deposits. Phoenix is being developed as the first in-situ recovery (ISR) uranium mine in Canada — a technique long used in the U.S. and Kazakhstan but new to the high-grade hard-rock geology of the Athabasca. Denison also holds a 22.5% interest in the McClean Lake mill operated by Orano and a stake in physical uranium through the Uranium Participation Corporation lineage.",
    exciting: "Wheeler River Phoenix is one of the few near-term new uranium mines globally with strong economics: a feasibility study supports very low operating costs by ISR standards and a long mine life. Denison received Canadian Nuclear Safety Commission (CNSC) hearing dates and continues to advance permitting toward a final construction decision. Successful ISR proof-of-concept work in 2022-2024 was a major de-risking event. Denison's project pipeline (Wheeler River, Waterbury Lake, McClean North) provides multi-decade growth optionality in the world's premier uranium district.",
    challenges: "Wheeler River still requires final regulatory approval and a construction decision; first production is several years away. ISR has never been commercially proven in Athabasca-style high-grade sandstone-hosted deposits, so technical execution risk is real. Denison is pre-production and dependent on equity markets and uranium prices for capital. Canadian regulatory timelines are thorough but slow.",
    recentNews: [
      { title: "Denison advances Wheeler River Phoenix toward construction decision", url: "https://www.denisonmines.com/news/" },
      { title: "Denison reports ISR field test results from Phoenix deposit", url: "https://www.denisonmines.com/news/" },
      { title: "Denison quarterly results and project update", url: "https://www.denisonmines.com/news/" },
    ],
  },
  {
    name: "Newcleo",
    slug: "newcleo",
    website: "https://www.newcleo.com",
    hq: "London, United Kingdom (with operations in Italy, France, and Switzerland)",
    focus: "Lead-cooled fast reactor (LFR) technology and MOX fuel fabrication",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private, with a pending U.S. public listing. Founded in 2021 by physicist Stefano Buono. Has raised more than €500 million in equity to date, including an $85 million round closed in February 2026. In May 2026, Newcleo announced a definitive business combination agreement with NewHold Investment Corp III (NASDAQ: NHIC) at a $2.4 billion pre-money valuation, supported by a $220 million PIPE. The transaction could deliver up to $429 million in proceeds (before redemptions) and is expected to close in the second half of 2026, with Newcleo trading on Nasdaq under a new ticker upon completion.",
    description: "Newcleo is a European advanced nuclear developer building a closed-fuel-cycle platform around lead-cooled fast reactor (LFR) technology and mixed-oxide (MOX) fuel made from depleted uranium and plutonium recovered from used nuclear fuel. The company's reference design is a 200 MWe LFR-AS-200 reactor, with a smaller 30 MWe Precursor demonstration reactor planned in Italy as a key intermediate step. Newcleo's strategy combines reactor development with its own MOX fuel manufacturing capability — targeting a vertically integrated offer that turns existing nuclear waste streams into usable fuel.",
    exciting: "Newcleo's pitch is unusual in advanced nuclear: a credible path to turning today's plutonium and depleted-uranium stockpiles into long-lived fuel, while operating at near-atmospheric pressure with passive safety characteristics of lead coolant. The company has assembled a deep European engineering bench, secured large equity rounds in a difficult capital environment, and is now moving toward a U.S. public listing via SPAC at a $2.4B pre-money valuation. In April 2026, Newcleo also launched pre-application engagement with the U.S. Nuclear Regulatory Commission for its first U.S. advanced reactor and fuel fabrication facility — opening a transatlantic deployment path alongside its Italian and French programs.",
    challenges: "Lead-cooled fast reactors have limited modern commercial operating history — material compatibility, corrosion control, and inspection of lead-cooled primary systems remain significant engineering challenges. Newcleo is pre-revenue, with first commercial operation years away and substantial capex still ahead for the Precursor and MOX facilities. The SPAC merger is subject to customary closing conditions, shareholder votes, and redemption risk that can materially change net proceeds. European licensing across multiple jurisdictions and U.S. NRC engagement in parallel add regulatory complexity.",
    recentNews: [
      { title: "Newcleo plans Nasdaq listing in $2.4 billion SPAC deal with NewHold (NHIC)", url: "https://finimize.com/content/newcleo-plans-nasdaq-listing-in-24-billion-spac-deal" },
      { title: "Newcleo launches pre-application engagement with U.S. NRC for first U.S. reactor and fuel facility", url: "https://finance.yahoo.com/sectors/energy/articles/newcleo-launches-pre-application-engagement-130000825.html" },
      { title: "Newcleo closes $85 million funding round to advance Italian Precursor reactor", url: "https://www.nucnet.org/news/european-nuclear-company-newcleo-closes-latest-funding-round-of-usd85-million-2-3-2026" },
    ],
  },
  {
    name: "Last Energy",
    slug: "last-energy",
    website: "https://www.lastenergy.com",
    hq: "Washington, D.C., United States",
    focus: "20 MWe factory-built PWR microreactors sold directly to industrial power buyers",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Founded in 2019 by Bret Kugelmass. Backed by venture investors including Gigafund and League Ventures, with disclosed funding in the tens of millions of dollars and a business model that leans on customer prepayments and power purchase agreements rather than large upfront equity raises.",
    description: "Last Energy builds the PWR-20, a 20 MWe (60 MWth) pressurized water microreactor assembled from modular, truck-shippable units. Rather than selling reactors, the company sells electricity and heat under long-term power purchase agreements, retaining ownership and operation of the plants. Its deliberate design choice is conservatism: standard light-water chemistry, conventional fuel, and off-the-shelf components, with novelty concentrated in manufacturing and delivery rather than physics. The company has focused early deployment efforts on Europe — particularly the United Kingdom, Poland, and Romania — and more recently on Texas, where it has announced plans for a multi-unit site serving data center demand.",
    exciting: "Last Energy's factory-first thesis attacks nuclear's real problem: construction cost and schedule, not reactor physics. Because each unit is small and repeatable, the company can iterate quickly and finance projects unit by unit. Selling power instead of hardware sidesteps the customer's capital burden entirely — a compelling proposition for industrial parks and data centers that want firm clean power without owning a nuclear asset. The company has assembled a large pipeline of signed agreements and has been unusually fast at building demonstration hardware.",
    challenges: "No Last Energy reactor has yet been licensed or operated commercially. Regulatory frameworks in the UK, Poland, and the U.S. are not yet optimized for fleets of very small reactors, and per-megawatt licensing overhead falls hardest on microreactors. The company's pipeline is largely non-binding, and converting agreements into financed, permitted projects is the hard part. Selling power rather than reactors means Last Energy carries construction and operating risk on its own balance sheet.",
    recentNews: [
      { title: "Last Energy advances Texas microreactor site targeting data center demand", url: "https://www.lastenergy.com/news" },
      { title: "Last Energy progresses UK regulatory engagement for PWR-20", url: "https://www.lastenergy.com/news" },
      { title: "Last Energy expands European deployment agreements", url: "https://www.lastenergy.com/news" },
    ],
  },
  {
    name: "Aalo Atomics",
    slug: "aalo-atomics",
    website: "https://www.aalo.com",
    hq: "Austin, Texas, United States",
    focus: "Sodium-cooled microreactors purpose-built for AI data center campuses",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Founded in 2023 by Matt Loszak and Yasir Arafat, a former Idaho National Laboratory reactor designer. Has raised over $130 million across seed, Series A, and Series B rounds from investors including Crucible Capital, 8VC, Alumni Ventures, and Valor Equity Partners.",
    description: "Aalo Atomics designs the Aalo Pod, a cluster of sodium-cooled, low-pressure microreactors sized to deliver roughly 50 MWe per pod — explicitly scoped to power a single AI data center campus. The company's design philosophy borrows from Idaho National Laboratory's MARVEL microreactor program and emphasizes factory production, no water cooling requirement, and site flexibility. Aalo broke ground on its Aalo-X experimental reactor at Idaho National Laboratory in 2025 under a DOE authorization pathway, aiming for one of the fastest reactor build timelines in modern U.S. history.",
    exciting: "Aalo is one of the clearest examples of nuclear designed backwards from a customer rather than forwards from a reactor. Sizing the product to a data center campus, eliminating water cooling, and targeting a factory output cadence rather than bespoke construction gives the company a credible manufacturing story. Building Aalo-X under DOE authorization rather than NRC licensing lets it demonstrate hardware years earlier than a conventional path would allow, and the AI power crunch has given it an unusually motivated customer base.",
    challenges: "Sodium-cooled systems require careful handling of a coolant that reacts with air and water, and the industry's operating experience base is thin compared with light-water technology. Aalo is very young, pre-revenue, and moving fast in a field where schedule slips are the norm. A DOE-authorized experimental reactor does not translate automatically into an NRC-licensed commercial fleet, and the company will eventually face the full commercial licensing process. Fuel supply — particularly HALEU — is a shared constraint across the advanced reactor sector.",
    recentNews: [
      { title: "Aalo Atomics breaks ground on Aalo-X experimental reactor at Idaho National Laboratory", url: "https://www.aalo.com/news" },
      { title: "Aalo raises Series B to scale microreactor manufacturing for data centers", url: "https://www.aalo.com/news" },
      { title: "Aalo announces data center partnership for Aalo Pod deployment", url: "https://www.aalo.com/news" },
    ],
  },
  {
    name: "Deep Fission",
    slug: "deep-fission",
    website: "https://www.deepfission.com",
    hq: "Berkeley, California, United States",
    focus: "Small pressurized water reactors emplaced a mile underground in borehole shafts",
    purePlay: true,
    isPublic: true,
    ticker: "DFIS",
    exchange: "NASDAQ",
    description: "Deep Fission takes a conventional 15 MWe pressurized water reactor and places it at the bottom of a 30-inch-diameter borehole roughly one mile below the surface. At that depth, the surrounding rock and water column supply the containment and pressure that a surface plant must build with steel and concrete — about 160 atmospheres of hydrostatic pressure and a mile of geology between the core and the biosphere. The reactor is lowered and retrieved on a cable for refueling and maintenance. The company went public in 2025 through a reverse merger and trades on Nasdaq, an unusual route for a company at this stage of development.",
    exciting: "The borehole concept is the rare nuclear idea that removes cost rather than adding technology. Using rock as containment eliminates the single most expensive structure at a conventional plant, and the drilling techniques involved are well understood from the oil and gas industry. Deep Fission has announced multi-gigawatt agreements with data center developers and has been engaging the NRC on a licensing pathway for the concept. If the economics hold, siting flexibility and passive geological safety are genuinely differentiated.",
    challenges: "No reactor has ever been licensed to operate in a deep borehole, and the NRC has no established framework for the configuration — inspection, emergency response, and retrievability questions are all novel. The company is pre-revenue with a very early technology readiness level, and its announced customer agreements are largely conditional. Going public early exposes Deep Fission to market volatility and disclosure pressure well before it has demonstrated hardware. Drilling and retrieval reliability over a decades-long operating life remains unproven.",
    recentNews: [
      { title: "Deep Fission announces gigawatt-scale data center power agreement", url: "https://www.deepfission.com/news" },
      { title: "Deep Fission begins NRC pre-application engagement for borehole reactor", url: "https://www.deepfission.com/news" },
      { title: "Deep Fission completes public listing and reports development milestones", url: "https://www.deepfission.com/news" },
    ],
  },
  {
    name: "Valar Atomics",
    slug: "valar-atomics",
    website: "https://www.valaratomics.com",
    hq: "El Segundo, California, United States",
    focus: "High-temperature gas-cooled microreactors for electricity and synthetic fuel production",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Founded in 2023 by Isaiah Taylor. Has raised roughly $150 million across seed and Series A rounds, with backing from Snowpoint Ventures, Riot Ventures, and other technology-oriented investors.",
    description: "Valar Atomics develops the Ward, a small high-temperature gas-cooled reactor intended to be produced at high volume. The company's stated ambition extends beyond electricity: high-temperature heat can drive synthetic hydrocarbon fuel synthesis, which Valar treats as a primary product rather than a side application. In 2025 the company achieved first criticality of a test reactor at a site in the Philippines, working under that country's regulatory framework — an unconventional strategy of proving hardware abroad while pursuing U.S. licensing in parallel. Valar was also selected for the DOE reactor pilot program aimed at achieving criticality on federal sites.",
    exciting: "Valar is one of the very few advanced reactor startups to have actually achieved criticality on a test unit, which puts it ahead of most peers on hardware experience rather than paper design. The synthetic fuel angle opens a market far larger than the grid and sidesteps the transmission interconnection queues that constrain electricity-only projects. Selection for the DOE pilot program provides a credible domestic pathway alongside international testing.",
    challenges: "Testing abroad raises questions about how directly that experience transfers to NRC licensing, which remains the gate for U.S. commercial deployment. High-temperature gas reactors require TRISO or similar advanced fuel, tying the company to a supply chain that is only now scaling. Synthetic fuel economics depend on carbon feedstock costs and policy support that may not materialize. The company is very young, and its aggressive public timelines leave little margin for the setbacks that reactor projects routinely encounter.",
    recentNews: [
      { title: "Valar Atomics achieves first criticality of test reactor", url: "https://www.valaratomics.com/news" },
      { title: "Valar Atomics selected for DOE advanced reactor pilot program", url: "https://www.valaratomics.com/news" },
      { title: "Valar Atomics raises Series A to scale reactor production", url: "https://www.valaratomics.com/news" },
    ],
  },
  {
    name: "Natura Resources",
    slug: "natura-resources",
    website: "https://www.naturaresources.com",
    hq: "Abilene, Texas, United States",
    focus: "Molten salt reactors for university research, medical isotopes, and produced water treatment",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Founded in 2020 by Doug Robison, a Texas oil and gas operator. Funded through private investment, Texas state appropriations supporting the Abilene Christian University research program, and DOE cost-share awards rather than large venture rounds.",
    description: "Natura Resources develops liquid-fueled molten salt reactors, working in close partnership with Abilene Christian University's Nuclear Energy eXperimental Testing (NEXT) Lab. Its MSRR-1 research reactor received a construction permit from the Nuclear Regulatory Commission in 2024 — the first NRC construction permit issued for a liquid-fueled molten salt reactor and only the second research reactor permit in decades. The company's commercial concept, Natura MSR-100, targets 100 MWth for electricity, medical isotope production, and treating produced water from oil and gas operations, an application well suited to West Texas.",
    exciting: "Natura holds something almost no other advanced reactor developer has: an actual NRC construction permit for a non-light-water reactor. Building on a university campus creates a workforce pipeline and a research platform simultaneously, and the produced-water treatment application gives the company a customer base — Permian Basin operators — with a real and expensive problem to solve. The Texas policy environment has been notably supportive.",
    challenges: "Liquid-fueled molten salt reactors face difficult materials and chemistry problems: corrosion of structural alloys, tritium management, and online fuel salt processing all remain areas of active research. A research reactor construction permit is a meaningful milestone but a long way from a commercial operating license. Natura is small and less capitalized than venture-backed competitors, and its timeline depends heavily on university and state partnerships continuing to fund the program.",
    recentNews: [
      { title: "Natura Resources receives NRC construction permit for MSRR-1 molten salt research reactor", url: "https://www.naturaresources.com/news" },
      { title: "Natura and Abilene Christian University advance NEXT Lab reactor construction", url: "https://www.naturaresources.com/news" },
      { title: "Natura outlines produced water treatment application for MSR-100", url: "https://www.naturaresources.com/news" },
    ],
  },
  {
    name: "Blue Energy",
    slug: "blue-energy",
    website: "https://www.blueenergy.com",
    hq: "Redwood City, California, United States",
    focus: "Shipyard-built nuclear plants installed on offshore and near-shore marine foundations",
    purePlay: true,
    isPublic: false,
    fundingInfo: "Private. Founded in 2023 by Marcus Edwards and Chris Ritter. Backed by venture investors including At One Ventures, Crosscut Ventures, and other climate-focused funds, with disclosed funding in the tens of millions of dollars.",
    description: "Blue Energy applies offshore oil and gas construction methods to nuclear power. Rather than pouring concrete on a greenfield site, the company builds reactor plants inside shipyards and installs them on jacket foundations in shallow coastal water. The reactor technology itself is intentionally conventional — licensed light-water designs from established vendors — with the innovation concentrated in construction method, siting, and supply chain. The pitch is that shipyards already deliver complex nuclear-grade steel structures on schedule, and that moving construction into that environment removes the field labor productivity problem that has plagued land-based nuclear projects.",
    exciting: "Blue Energy targets the single largest source of nuclear cost overruns — on-site construction — without asking regulators to approve unproven physics. Coastal and near-shore siting provides abundant cooling water, avoids land acquisition fights, and puts generation close to coastal load centers and data center corridors. The U.S. shipbuilding base has spare capacity and a nuclear-qualified workforce from naval programs, which is a genuine strategic asset.",
    challenges: "Marine siting introduces regulatory questions the NRC has rarely addressed for commercial power reactors: security in a maritime environment, environmental review under coastal statutes, and interaction with maritime authorities. Corrosion, storm loading, and decommissioning of offshore structures add engineering and cost considerations. The company is early stage with no licensed project, and shipyard capacity that looks available today competes with defense shipbuilding demand.",
    recentNews: [
      { title: "Blue Energy advances shipyard-built nuclear plant concept with utility partners", url: "https://www.blueenergy.com/news" },
      { title: "Blue Energy announces coastal siting studies for offshore nuclear installations", url: "https://www.blueenergy.com/news" },
      { title: "Blue Energy raises venture funding to advance marine nuclear construction", url: "https://www.blueenergy.com/news" },
    ],
  },
  {
    name: "Mitsubishi Heavy Industries",
    slug: "mitsubishi-heavy-industries",
    website: "https://www.mhi.com",
    hq: "Tokyo, Japan",
    focus: "PWR reactor supply, plant restarts, SRZ-1200 next-generation reactor, and heavy nuclear components",
    purePlay: false,
    isPublic: true,
    ticker: "7011",
    exchange: "TSE",
    description: "Mitsubishi Heavy Industries is Japan's principal nuclear plant supplier and one of a small handful of companies worldwide capable of forging and machining large reactor pressure vessels, steam generators, and turbines. MHI supplied most of Japan's pressurized water reactor fleet and has led the restart engineering, safety upgrades, and regulatory work that brought reactors back online after Fukushima. Its next-generation offering, the SRZ-1200, is a 1,200 MWe advanced PWR being developed with Japanese utilities, and the company is also working on a small modular reactor concept and a high-temperature gas reactor program with the Japan Atomic Energy Agency. Nuclear sits inside a much larger industrial group spanning aerospace, energy systems, and defense.",
    exciting: "MHI benefits from something most advanced nuclear companies lack entirely: an existing heavy manufacturing base, a licensed reactor product, and decades of delivery experience. Japan's policy reversal toward restarting and building new nuclear capacity puts MHI at the center of a national program, and the company's forging capability makes it a bottleneck supplier for the global industry. Diversification across aerospace, gas turbines, and defense provides financial stability that pure-play developers cannot match.",
    challenges: "Japanese reactor restarts remain slow and politically contested at the prefectural level, and new-build decisions have repeatedly slipped. The SRZ-1200 is a large light-water reactor in a market currently enthusiastic about small modular designs, which may limit its addressable customers. As a conglomerate, MHI's nuclear results are diluted within a much larger business, so investors get limited pure exposure to the sector. Export competition from Korean, Russian, and Chinese vendors is intense on price.",
    recentNews: [
      { title: "MHI advances SRZ-1200 next-generation PWR development with Japanese utilities", url: "https://www.mhi.com/news" },
      { title: "MHI supports additional Japanese reactor restarts and safety upgrades", url: "https://www.mhi.com/news" },
      { title: "MHI progresses small modular reactor and high-temperature gas reactor programs", url: "https://www.mhi.com/news" },
    ],
  },
];

/* @todo:
   - Add a "Fusion Pioneers" subsection for fusion-focused companies
   - Add geographic filtering (Americas, Europe, Asia)
   - Add pure-play vs conglomerate toggle
*/

const Business = () => (
  <div className="container py-12">
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Building2 className="h-8 w-8 text-primary" />
        <h1 className="font-heading text-4xl font-bold text-foreground">Nuclear Energy Companies</h1>
      </div>
      <p className="text-muted-foreground mb-4 text-lg">
        The companies driving nuclear innovation — from uranium mining to advanced reactor design. Pure-play nuclear companies are highlighted.
      </p>
      <p className="text-sm text-muted-foreground mb-12">
        Each company has a <Link to="/companies" className="text-primary hover:underline">dedicated investor profile</Link> with market data, funding history, and press releases.
      </p>

      <div className="space-y-10">
        {companies.map((company, i) => (
          <article
            key={company.name}
            className="retro-card animate-fade-in-up opacity-0"
            style={{ animationDelay: `${i * 0.05}s`, animationFillMode: 'forwards' }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="font-heading text-2xl font-bold text-foreground">{company.name}</h2>
                  {company.purePlay && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">Pure Nuclear</span>
                  )}
                  {company.isPublic && company.ticker && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-secondary/50 text-foreground font-mono font-medium">
                      {company.exchange}: {company.ticker}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {company.hq}
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  to={`/companies/${company.slug}`}
                  className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium"
                >
                  <TrendingUp className="h-3.5 w-3.5" />
                  Investor Profile
                </Link>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium"
                >
                  Official Website <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-2">{company.focus}</p>

            <div className="space-y-3 mb-4">
              <p className="text-muted-foreground leading-relaxed">{company.description}</p>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">What Makes Them Exciting</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{company.exciting}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Challenges</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{company.challenges}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="text-sm font-semibold text-foreground mb-2">Recent Headlines</h3>
              <ul className="space-y-1.5">
                {company.recentNews.map((news, j) => (
                  <li key={j}>
                    <a
                      href={news.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline inline-flex items-start gap-1"
                    >
                      <ArrowRight className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                      {news.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 retro-card bg-primary/5">
        <h3 className="font-heading text-xl font-semibold text-foreground mb-3">About This Page</h3>
        <p className="text-muted-foreground leading-relaxed text-sm">
          This page provides an overview of key companies in the nuclear energy sector. Company information is compiled from public sources including company websites, SEC filings, press releases, and industry reports. News headlines link to company newsrooms — visit their sites for the latest updates. <strong>This is not investment advice.</strong> For the most current information, always refer to official company communications and regulatory filings.
        </p>
      </div>
    </div>
  </div>
);

export default Business;
