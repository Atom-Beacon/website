export interface SymphonyLesson {
  slug: string;
  title: string;
  summary: string;
  takeaway: string;
  sections: { title: string; paragraphs: string[] }[];
  example: { title: string; question: string; answer: string };
  sources: { title: string; url: string }[];
}

export const symphonyTitle = "The Energy Symphony: Clean Power in Harmony";

export const symphonyLessons: SymphonyLesson[] = [
  {
    slug: "keeping-the-grid-in-tune",
    title: "Keeping the Grid in Tune",
    summary: "How nuclear, wind, solar, storage, and flexible demand keep electricity flowing when we need it.",
    takeaway: "A dependable grid needs both enough energy over time and enough available power at the moment it matters.",
    sections: [
      {
        title: "Electricity is a live performance",
        paragraphs: [
          "Switch on a kettle and somewhere on the electricity system, supply must meet that new demand. Grid operators coordinate generators, storage, and electricity flows so that production and consumption stay closely balanced, including the energy lost along the way. It is less like filling a warehouse and more like keeping an orchestra together while the audience keeps changing the score.",
          "In alternating-current systems, frequency is one signal of that balance. Many grids operate at 50 hertz; others, including most of North America, at 60 hertz. A significant imbalance can push frequency away from its target. Operators therefore need fast responses as well as schedules for the next hour, day, and season. Having enough annual generation alone does not guarantee reliable service. [1]",
        ],
      },
      {
        title: "Power and energy are not the same thing",
        paragraphs: [
          "Power is the rate of producing or using energy, usually expressed in megawatts (MW). Energy is the amount delivered over time, often measured in megawatt-hours (MWh). A generator delivering 100 MW continuously for three hours supplies 300 MWh. A battery capable of discharging at 100 MW might contain only 200 MWh of usable energy: at full output, that is roughly two hours, before considering operational limits.",
          "Capacity factor compares actual energy production with what a generator would produce running at its rated output throughout a period. It is useful for understanding energy output, but it is not a complete reliability score. Timing, planned maintenance, unexpected outages, weather, and the strength of connections to other regions all matter. Two resources with the same nameplate capacity can serve very different purposes. [2]",
        ],
      },
      {
        title: "Each instrument has a different strength",
        paragraphs: [
          "Nuclear plants can supply large amounts of low-carbon electricity through day and night. Wind and solar contribute energy when their resources are available; forecasts help operators anticipate their variable output. Hydropower can provide flexible output where reservoirs and water conditions allow. Geothermal can provide steady generation in suitable locations. Batteries respond quickly, while flexible customers can shift some consumption away from a busy hour.",
          "Coal, oil, and natural gas helped build the modern electricity system and still serve important roles around the world. Their future contribution depends on local resources, economics, emissions goals, and policy. An energy-inclusive approach recognizes what each source can offer without pretending that every technology has identical environmental effects or operational limits. The useful question is which combination meets a particular community’s needs. [1][3]",
        ],
      },
      {
        title: "Nuclear does not have to play one unchanging note",
        paragraphs: [
          "Some nuclear reactors can change their power output to follow demand, and experience in countries such as France shows that flexible operation is not simply a future concept. But flexibility is plant-specific. Reactor design, fuel condition, operating procedures, maintenance considerations, and licensing requirements influence how far and how quickly output may change. It would be misleading to assign one universal ramp rate to all reactors. [2][3]",
          "Economics also matters. A nuclear plant has substantial costs even when it generates less electricity, so running steadily may be attractive. A different option is to keep producing useful energy while redirecting some output into heat, hydrogen, or storage. That turns flexibility into a question about both production and customers—the subject of the next lesson. [2]",
        ],
      },
      {
        title: "Storage and transmission change the arrangement",
        paragraphs: [
          "Storage moves energy through time; transmission moves it across distance. A battery can absorb electricity during a sunny afternoon and return it during an evening peak. A transmission line can connect a region with strong wind production to another with higher demand. Neither creates energy from nothing, and both have limits: storage loses some energy and eventually empties, while transmission lines have finite capacity. [1][4]",
          "Planning for a short evening peak is different from planning for several days of difficult weather or a major generator outage. Engineers examine many hours and plausible combinations of events, rather than assuming every resource will be available at its maximum simultaneously. A diverse portfolio can reduce exposure to individual failures, but the portfolio still needs careful design. [4]",
        ],
      },
      {
        title: "Reliability includes more than the energy balance",
        paragraphs: [
          "Voltage control, reserves, protection systems, and recovery after disturbances are part of keeping the lights on. Large rotating generators contribute physical inertia that slows some frequency changes. Wind, solar, and batteries connected through power electronics can also provide important grid services when equipment and controls are designed for that purpose. Grid-forming inverters are one evolving tool, not a reason to dismiss any source. [1]",
          "Good planning joins these technical needs with affordability and environmental responsibility. An appealing mix on an annual energy chart may still need stronger wires, additional reserves, or different controls. Clean power in harmony means valuing the whole performance: energy, timing, stability, and the people who pay for and depend on the system.",
        ],
      },
    ],
    example: {
      title: "Try the evening balance",
      question: "A fictional town needs 600 MW for two hours. Nuclear supplies 300 MW, wind 100 MW, and hydro 100 MW. How much battery energy would cover the remaining gap?",
      answer: "The gap is 100 MW. Over two hours, that requires 200 MWh delivered by a battery able to supply at least 100 MW. Real planning would also account for losses, reserves, and usable state of charge. This is a simplified teaching example, not a forecast for an actual grid.",
    },
    sources: [
      { title: "IEA / RTE — Conditions and requirements for a power system with a high share of renewables (2021)", url: "https://www.iea.org/reports/conditions-and-requirements-for-the-technical-feasibility-of-a-power-system-with-a-high-share-of-renewables-in-france-towards-2050" },
      { title: "NREL — Flexible Nuclear Energy for Clean Energy Systems (2020)", url: "https://www.osti.gov/biblio/1665841/" },
      { title: "IEA — Nuclear Power in a Clean Energy System (2019)", url: "https://www.iea.org/reports/nuclear-power-in-a-clean-energy-system" },
      { title: "DOE / INL — Study of Storage Requirements and Costs for Shaping Renewables and Nuclear Energy (2023)", url: "https://www.osti.gov/servlets/purl/1984047" },
    ],
  },
  {
    slug: "beyond-the-turbine",
    title: "Beyond the Turbine: Heat and Hydrogen",
    summary: "Why nuclear heat can warm communities, support industry, and help make hydrogen—not just electricity.",
    takeaway: "The value of nuclear heat depends on its temperature, the distance to a customer, and the cost of the complete system.",
    sections: [
      {
        title: "A reactor is a heat source first",
        paragraphs: [
          "A nuclear reactor releases energy as heat. In a conventional power station, that heat ultimately drives a turbine and generator. Electricity is wonderfully versatile, but factories and homes also need heat directly. Sending all useful energy through a generator is not always the best match for what a customer wants. Nuclear cogeneration explores how a plant can provide electricity and useful heat together. [1]",
          "Two labels help explain the difference: MWth means megawatts of thermal power, while MWe means megawatts of electrical power. In a deliberately simplified example, a plant receiving 3,000 MWth and converting one-third of it into electricity produces about 1,000 MWe. The rest is not automatically available as useful industrial heat: its temperature and where it leaves the system determine what can be recovered. [1][2]",
        ],
      },
      {
        title: "Not all heat can do the same job",
        paragraphs: [
          "A warm-water network, a paper mill, and a steel furnace need different temperatures. Heat suitable for warming buildings cannot simply replace the much hotter conditions required by some industrial processes. The engineering question is not just how much energy exists, but whether it can be delivered at the right temperature, pressure, and flow. [1]",
          "Existing water-cooled reactors can support some heating and steam applications. Higher-temperature reactor designs may widen the range of possible uses, but no reactor type is a universal replacement for every industrial furnace. Equipment, materials, licensing, and commercial experience must match the application. Electrification, heat pumps, renewable heat, geothermal, and fuels can also contribute; nuclear heat is another useful option in that portfolio. [1]",
        ],
      },
      {
        title: "District heating is already more than an idea",
        paragraphs: [
          "A district heating network carries heat through pipes to multiple buildings. At Beznau in Switzerland, the REFUNA network uses heat from the nuclear power plant to serve surrounding communities. Heat exchangers transfer energy between separate circuits; the neighborhood heating water is not circulated through the reactor core. This operating example shows that nuclear heat can serve everyday needs as well as large industrial customers. [3]",
          "Location matters. Long pipes cost money, lose heat, and require rights of way. Demand also changes with the seasons, and customers need a supply during plant maintenance. Backup boilers, storage, or other heat sources can help. An operating network in one place therefore demonstrates feasibility, not an automatic business case for every nuclear site. Dense local demand and suitable infrastructure are important advantages. [1][3]",
        ],
      },
      {
        title: "Hydrogen connects electricity to industry",
        paragraphs: [
          "Hydrogen is a feedstock for chemicals and refining, and a potential tool for other industrial processes. It is an energy carrier, not a primary source: energy must first be used to make it. Electrolysis splits water into hydrogen and oxygen using electricity. If that electricity comes from nuclear, wind, solar, hydro, or another low-emissions supply, it can reduce the production pathway’s emissions, subject to the full system boundaries. [1][4]",
          "At Nine Mile Point in New York, Constellation announced the start of a nuclear-powered hydrogen demonstration facility in 2023. Its low-temperature electrolyzer supplies hydrogen for uses at the station. The project is evidence that an existing nuclear plant can be connected to hydrogen production; it is not evidence that a vast nuclear-hydrogen industry is already operating or that every project will be economical. [4]",
        ],
      },
      {
        title: "Steam opens another route—but the details matter",
        paragraphs: [
          "High-temperature steam electrolysis supplies some of the required energy as heat, reducing the electricity needed at the electrolyzer compared with splitting liquid water under suitable conditions. That can make nuclear heat attractive alongside electricity. However, the source of the steam, any additional heating, equipment durability, and the definition of efficiency all affect the result. A reduction in electrical input is not a guarantee of lower total cost. [1][2]",
          "Nor does every such system require a future high-temperature reactor. Systems may combine heat from an existing plant with additional heating equipment. Researchers study several configurations, and commercial readiness differs among components and projects. Readers should look for demonstrated performance and clear system boundaries rather than a single impressive efficiency number. [2]",
        ],
      },
      {
        title: "Useful heat is not free heat",
        paragraphs: [
          "Extracting higher-quality steam can reduce the electricity a turbine produces. Heat exchangers, pipelines, electrolyzers, compressors, and storage all cost money. Hydrogen production also requires treated water and arrangements for transport or on-site use. The relevant comparison includes the value of forgone electricity, equipment utilization, maintenance, and the customer’s alternative supply—not just the reactor’s fuel bill. [1][2]",
          "Connecting industrial equipment to a nuclear site also requires appropriate safety boundaries. Engineers must prevent an industrial disturbance from compromising nuclear safety and protect products and customers from radioactive contamination. Separate circuits, barriers, monitoring, and regulatory review depend on the design. Cogeneration adds opportunities, but it does not remove the responsibilities of nuclear operation. [1]",
        ],
      },
      {
        title: "A second customer can create new flexibility",
        paragraphs: [
          "A plant with both grid and industrial customers may have more ways to use its output. When electricity demand is lower, additional production could go to hydrogen or another flexible process. When demand rises, more electricity could serve the grid. That only works within the capabilities of the plant and the customer: a factory cannot always pause, and an electrolyzer’s operating choices affect its economics. [2]",
          "The promising future is not one technology replacing everything else. It is a better match between supply and useful work: electricity for motors, suitable heat for buildings and processes, and hydrogen where its particular properties earn their place. Nuclear energy can contribute beyond the turbine while working alongside the sources and industries that already keep society moving.",
        ],
      },
    ],
    example: {
      title: "Follow the energy, not just the label",
      question: "A fictional cogeneration plant delivers 90 MWe of electricity and 60 MWth of useful heat from a 300 MWth input. What fraction of its input becomes useful output?",
      answer: "(90 + 60) ÷ 300 = 50%. This simplified energy accounting combines electrical and useful thermal output. It does not mean that electricity and heat have equal economic value, or that either can be substituted for the other without losses.",
    },
    sources: [
      { title: "IAEA — Industrial applications and nuclear cogeneration", url: "https://www.iaea.org/topics/non-electric-applications/industrial-applications-and-nuclear-cogeneration" },
      { title: "NREL — Flexible Nuclear Energy for Clean Energy Systems (2020)", url: "https://www.osti.gov/biblio/1665841/" },
      { title: "REFUNA — How its district heating system works (German)", url: "https://www.refuna.ch/fernwaerme/grundprinzip.html" },
      { title: "Constellation — Nine Mile Point begins demonstration-scale hydrogen production (2023)", url: "https://www.constellationenergy.com/news/2023/Constellation-Starts-Production-at-Nations-First-One-Megawatt-Demonstration-Scale-Nuclear-Powered-Clean-Hydrogen-Facility.html" },
    ],
  },
  {
    slug: "designing-the-energy-orchestra",
    title: "Designing the Energy Orchestra",
    summary: "Bring the pieces together: what makes an integrated energy system reliable, affordable, and practical?",
    takeaway: "The best energy mix is a well-tested local design, not a universal recipe or a contest between technologies.",
    sections: [
      {
        title: "Start with the job, not a favorite technology",
        paragraphs: [
          "Imagine planning energy for a coastal city with factories, apartment buildings, electric buses, and a growing port. Its needs include dependable electricity, winter heat, and perhaps hydrogen for industrial customers. Before choosing equipment, planners must ask when each need occurs, how much interruption is acceptable, and what the community can afford. Those questions define the job the energy system must do.",
          "An integrated energy system connects multiple supplies and uses so they can work together. The connection may be physical, such as a heat pipeline, or operational, such as scheduling an electrolyzer around grid conditions. Simply placing a reactor, wind farm, and solar array near one another does not automatically create an optimized system. Integration requires controls, infrastructure, agreements, and a reason for each connection. [1]",
        ],
      },
      {
        title: "Two kinds of harmony",
        paragraphs: [
          "At the grid level, geographically separate nuclear, wind, solar, hydro, and other resources contribute through a shared electricity network. Their owners need not operate a single facility together. System operators coordinate flows and balance demand. This familiar form of integration already happens wherever a grid has a diverse generation mix. [2]",
          "A tightly coupled hybrid system goes further. It might route some nuclear heat to industry, supply an electrolyzer from nuclear and renewable electricity, or coordinate storage with several generators. Such arrangements can create new value, but they also introduce equipment interfaces and competing priorities. Researchers evaluate configurations rather than treating all hybrids as one proven commercial product. [1]",
        ],
      },
      {
        title: "An operating example—and its proper boundaries",
        paragraphs: [
          "The United Arab Emirates offers a real example of nuclear and solar contributing to the same national electricity system. ENEC announced commercial operation of Barakah’s fourth reactor in 2024, completing the four-unit plant. Nuclear production and the country’s solar developments show how different low-carbon resources can contribute within a broader system. [3]",
          "That is not the same as saying Barakah and a particular solar park form one directly coupled hybrid facility, or that nuclear alone balances every change in solar output. Gas generation, networks, operating reserves, and the rest of the system remain relevant. Keeping that distinction clear lets readers appreciate a genuine achievement without giving it capabilities the evidence does not establish. [2][3]",
        ],
      },
      {
        title: "Think in hours, seasons, and disruptions",
        paragraphs: [
          "A useful plan studies the sequence of demand and supply. A sunny day may provide abundant solar output, but evening demand can rise as solar production falls. Wind conditions can change over hours or days. Nuclear maintenance must be scheduled, water availability can constrain hydro, and electricity lines or generators can fail. A mix must work through these conditions, not only during its best afternoon. [2][4]",
          "Batteries, pumped storage, flexible consumption, interconnections, and other resources serve different time scales. Demand response might move vehicle charging to a quieter hour, provided drivers still have enough charge when they need it. Heat storage can separate the timing of heat production and use. Every option has a limit; planners test what happens when several pressures occur together. [1][4]",
        ],
      },
      {
        title: "Affordability is a whole-system question",
        paragraphs: [
          "The cost of electricity from one generator is useful information, but it does not describe the entire cost of delivering dependable service. Transmission, storage, reserves, fuel, financing, and equipment replacement all contribute. So do construction schedules: a delayed asset may require temporary supply and carry financing costs before it produces anything. Comparing technologies fairly means asking the same service question of each proposed portfolio. [2][4]",
          "Adding an industrial customer can create revenue, but only if the customer can pay for the energy and the connection is worthwhile. Running an electrolyzer only during occasional low-price hours may reduce electricity spending while leaving expensive equipment idle for much of the year. Running it more often improves utilization but changes energy costs. There is no universal answer without assumptions about prices, demand, and contracts. [1]",
        ],
      },
      {
        title: "Local conditions write the score",
        paragraphs: [
          "A sunny region, a windy coastline, a hydro-rich country, and a dense industrial area will not choose identical portfolios. Existing plants, transmission routes, workforce skills, water access, land use, and permitting all influence what is practical. Communities also deserve a voice in decisions about infrastructure, benefits, environmental effects, and long-term responsibilities. [1][2]",
          "Coal, oil, and natural gas supplied the energy that built much of today’s economy and remain important in many regions. Nuclear, renewables, efficiency, storage, and emissions-reduction technologies can contribute to future goals in different ways. Respecting every source does not require ignoring trade-offs; it requires factual comparisons and a transition designed around real people rather than labels.",
        ],
      },
      {
        title: "A better test for the next exciting announcement",
        paragraphs: [
          "When a new energy project makes headlines, ask what it will deliver: electricity, useful heat, hydrogen, or some combination. Then ask whether it is operating, under construction, a demonstration, or a proposal. Look for the customer, the required connections, the permitting position, and the plan for outages. A technology can be promising while its business case or integration arrangements remain unfinished. [1]",
          "The Energy Symphony is ultimately about designing cooperation. Steady generation, variable renewable output, flexible customers, storage, and strong networks can each improve the performance of the others when matched well. Progress comes from proving those connections and adapting them to local needs. The reward is practical: dependable energy for homes and industry, broader opportunities for engineers and communities, and more ways to build a lower-emissions future.",
        ],
      },
    ],
    example: {
      title: "Choose a question worth asking",
      question: "A proposed solar-and-nuclear industrial hub promises cheap hydrogen. What would you want to know before judging that claim?",
      answer: "Check its operating status, electrolyzer capacity and expected utilization, electricity and heat inputs, water needs, hydrogen customer, transport costs, and outage plan. Ask whether the quoted cost includes financing, storage, and delivery. A compelling technology combination needs a credible complete-system case.",
    },
    sources: [
      { title: "NREL — Flexible Nuclear Energy for Clean Energy Systems (2020)", url: "https://www.osti.gov/biblio/1665841/" },
      { title: "IEA — Nuclear Power in a Clean Energy System (2019)", url: "https://www.iea.org/reports/nuclear-power-in-a-clean-energy-system" },
      { title: "ENEC — Barakah Unit 4 commences commercial operation (2024)", url: "https://www.enec.ae/news/latest-news/uae-celebrates-historic-milestone-as-unit-4-of-the-barakah-plant-commences-commercial-operation/" },
      { title: "DOE / INL — Study of Storage Requirements and Costs for Shaping Renewables and Nuclear Energy (2023)", url: "https://www.osti.gov/servlets/purl/1984047" },
    ],
  },
];