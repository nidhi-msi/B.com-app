export const bevae181 = {
  code: "BEVAE-181",
  title: "Environmental Studies",
  credits: 4,
  category: "Ability Enhancement Compulsory Course (AECC)",
  officialBlocks: "4 Blocks • 14 Units",
  description:
    "Environment and ecosystems, natural resources, biodiversity, pollution, waste management, climate change, environmental legislation, human communities and environmental ethics. Covers IGNOU Blocks 1–4.",
  chapters: [
    {
      id: "bevae181-ch1",
      number: 1,
      title: "Environment & Ecosystems",
      summary: "Human-environment relationship, ecosystem structure and function, food chains, biogeochemical cycles and major ecosystems.",
      topics: [
        {
          id: "bevae181-t1",
          title: "Environment, Human-Environment Relationship & Ecosystems",
          content: `Environment is the sum total of all biotic (living) and abiotic (non-living) conditions surrounding an organism. Abiotic components include air, water, soil, temperature, light and minerals; biotic components include producers, consumers and decomposers. The biosphere is the zone of life where the atmosphere, lithosphere and hydrosphere interact.

Human-environment relationship: environment determinism (nature controls human life), possibilism (humans can modify nature with technology, associated with Vidal de la Blache) and neo-determinism (humans can modify nature within limits). Humans depend on the environment for resources, energy and waste absorption, and modify it through agriculture, urbanisation, industry and transport.

Ecosystem: a self-regulating unit of living organisms interacting with their physical environment. Structure: abiotic components, producers (autotrophs — green plants), consumers (herbivores, carnivores, omnivores) and decomposers (saprophytes — bacteria, fungi). Functions: productivity (primary/secondary), decomposition, energy flow (10% law — only about 10% energy passes to the next trophic level; food chains and food webs; ecological pyramids) and nutrient cycling (biogeochemical cycles — carbon, nitrogen, phosphorus, water).

Major ecosystems: forests (tropical rainforest, deciduous, coniferous, mangroves), grasslands, deserts, aquatic (freshwater lakes, rivers, wetlands; marine — estuaries, coral reefs, oceans) and human-modified ecosystems (croplands, cities). Each has characteristic climate, soil, flora, fauna and adaptations.`,
          mnemonic: "Ecosystem = Abiotic + Producers + Consumers + Decomposers; Energy flow is one-way, nutrients are recycled.",
          example: "In a pond ecosystem, phytoplankton are producers, zooplankton and small fish are consumers, and bacteria/fungi on the pond bed are decomposers. Sunlight is the ultimate energy source and nutrients cycle between water, sediment and organisms.",
          keyFormulas: [
            "10% Law: energy transferred to next trophic level ≈ 10% of energy received",
            "Food chain: Producer → Herbivore → Carnivore → Top consumer",
          ],
          flashcards: [
            { front: "What are the four structural components of an ecosystem?", back: "Abiotic environment, producers, consumers and decomposers." },
            { front: "Who proposed possibilism?", back: "French geographer Vidal de la Blache; humans can modify the environment through technology and effort." },
          ],
          quiz: [
            {
              id: "q181-1",
              question: "Decomposers in an ecosystem are also known as:",
              options: ["Autotrophs", "Saprophytes", "Herbivores", "Carnivores"],
              correctIndex: 1,
              explanation: "Decomposers (bacteria, fungi) are saprophytes that break down dead organic matter into simpler inorganic substances.",
            },
            {
              id: "q181-2",
              question: "The air component of the biosphere is called:",
              options: ["Lithosphere", "Hydrosphere", "Atmosphere", "Cryosphere"],
              correctIndex: 2,
              explanation: "The atmosphere is the gaseous envelope of the Earth; the lithosphere is land, hydrosphere is water and cryosphere is ice.",
            },
          ],
        },
        {
          id: "bevae181-t2",
          title: "Biogeochemical Cycles & Major Ecosystems",
          content: `Biogeochemical cycles circulate nutrients between living organisms and the abiotic environment. They are gaseous (carbon, nitrogen, oxygen, water) and sedimentary (phosphorus, sulphur).

Carbon cycle: carbon dioxide is fixed by photosynthesis into organic compounds; returns to the atmosphere through respiration, decomposition, combustion of fossil fuels and volcanic activity. Oceans and forests act as carbon sinks. Excess CO₂ from fossil fuels drives the greenhouse effect and climate change.

Nitrogen cycle: atmospheric nitrogen (N₂) is converted by nitrogen-fixing bacteria (Rhizobium in legume roots, Azotobacter, cyanobacteria) and lightning into ammonia/ammonium; nitrifying bacteria convert it to nitrites and nitrates; plants absorb nitrates; animals eat plants; decomposers return ammonia; denitrifying bacteria (Pseudomonas) return N₂ to the atmosphere. The atmosphere is the main reservoir of nitrogen.

Phosphorus cycle: sedimentary; phosphorus is released by weathering of phosphate rocks, taken up by plants, passed to animals and returned by decomposition; it does not have a significant gaseous phase and is often a limiting nutrient in freshwater.

Water cycle: evaporation/transpiration → condensation → precipitation → runoff/groundwater → back to oceans; driven by solar energy and gravity.

Major ecosystems: tropical rainforests (high rainfall, high biodiversity, nutrient-poor soils), tropical deciduous forests, temperate forests (conifers), grasslands (savanna, prairies, steppes), deserts (hot and cold), wetlands (high productivity, flood control, water purification), estuaries (nurseries), coral reefs (high biodiversity, sensitive to temperature), mangroves (coastal protection, salt-tolerant).`,
          mnemonic: "Nitrogen cycle: Fixation → Nitrification → Assimilation → Ammonification → Denitrification.",
          example: "Legume crops like peas and beans form root nodules with Rhizobium, which fixes atmospheric nitrogen and reduces the need for chemical nitrogen fertilisers.",
          keyFormulas: [
            "Carbon cycle: Photosynthesis (fixation) ↔ Respiration, decomposition, combustion (release)",
            "Nitrogen cycle: N₂ → NH₃/NH₄⁺ → NO₂⁻ → NO₃⁻ → organic N → NH₃ → N₂",
          ],
          flashcards: [
            { front: "What is the main reservoir of nitrogen?", back: "The atmosphere, where nitrogen exists as N₂ gas (about 78% of air)." },
            { front: "Which bacteria convert nitrates back to nitrogen gas?", back: "Denitrifying bacteria such as Pseudomonas." },
          ],
          quiz: [
            {
              id: "q181-3",
              question: "The main reservoir of nitrogen in the biosphere is:",
              options: ["Oceans", "Rocks", "Atmosphere", "Living organisms"],
              correctIndex: 2,
              explanation: "The atmosphere is the largest reservoir of nitrogen (N₂); nitrogen-fixing bacteria make it available to living organisms.",
            },
            {
              id: "q181-4",
              question: "Spruce, fir and pine are characteristic trees of:",
              options: ["Tropical evergreen forest", "Coniferous forest", "Mangrove forest", "Deciduous forest"],
              correctIndex: 1,
              explanation: "Spruce, fir and pine are needle-leaved conifers found in temperate/cold coniferous forests (taiga).",
            },
          ],
        },
      ],
    },
    {
      id: "bevae181-ch2",
      number: 2,
      title: "Natural Resources & Sustainable Development",
      summary: "Land, water, forest, energy and biodiversity resources; sustainable development goals and conservation.",
      topics: [
        {
          id: "bevae181-t3",
          title: "Land, Water, Forest & Energy Resources",
          content: `Natural resources are materials and energy from nature useful to humans: renewable (solar, wind, water, forests, biomass, soil fertility) and non-renewable (coal, petroleum, natural gas, minerals, nuclear fuels).

Land resources: land is finite; degradation occurs through deforestation, overgrazing, faulty irrigation (waterlogging, salinity), mining, urbanisation and industrial waste. Soil erosion (sheet, rill, gully, wind) reduces fertility; conservation by contour ploughing, terracing, strip cropping, shelter belts, crop rotation, organic farming and watershed management.

Water resources: only about 2.5% of Earth's water is freshwater, and most is locked in ice/glaciers; usable surface and groundwater is scarce. Over-extraction of groundwater, pollution and inefficient irrigation create scarcity. Conservation: rainwater harvesting, watershed management, drip/sprinkler irrigation, check dams, roof-top harvesting, reuse and recycling, desalination (energy-intensive).

Forest resources: functions — timber, fuelwood, non-timber forest products (NTFP), medicine, food, carbon sink, oxygen production, soil and water conservation, habitat and livelihood for tribal communities. Causes of deforestation: agricultural expansion, fuelwood collection, logging, fires, mining, dams, infrastructure. Consequences: soil erosion, floods, loss of biodiversity, climate change, desertification, displacement of forest communities.

Energy resources: commercial (coal, oil, gas, electricity) and non-commercial (fuelwood, cow dung, crop residues); renewable (solar, wind, hydro, biomass, geothermal, tidal) and non-renewable (fossil fuels, nuclear). India's energy mix is coal-dominated; renewable energy (solar and wind) is growing. Energy conservation: efficient appliances, LED lighting, public transport, recycling, waste-to-energy, improved cookstoves.

Biodiversity: variety of life at genetic, species and ecosystem levels. Values: direct (food, medicine, timber, fuel), indirect (ecosystem services — oxygen, pollination, water purification, climate regulation, nutrient cycling) and non-use values (bequest, existence, aesthetic, option values). India is a megadiverse country with hotspots (Western Ghats, Eastern Himalaya, Indo-Burma, Sundaland).`,
          mnemonic: "Natural Resources = L-W-F-E-B (Land, Water, Forest, Energy, Biodiversity).",
          example: "Rooftop rainwater harvesting in a housing society collects monsoon rain from roofs into recharge pits, raising groundwater levels and reducing urban flooding.",
          keyFormulas: [
            "Renewable = naturally replenished (solar, wind, biomass, water); Non-renewable = finite (coal, petroleum, minerals)",
            "Soil conservation = contour ploughing + terracing + strip cropping + shelter belts",
          ],
          flashcards: [
            { front: "Name three renewable energy sources.", back: "Solar, wind, hydro, biomass, geothermal — any three." },
            { front: "What are the consequences of deforestation?", back: "Soil erosion, floods, loss of biodiversity, climate change, desertification, loss of livelihoods and water-cycle disruption." },
          ],
          quiz: [
            {
              id: "q181-5",
              question: "Which of the following is a non-renewable resource?",
              options: ["Solar energy", "Wind energy", "Coal", "Biomass"],
              correctIndex: 2,
              explanation: "Coal is a fossil fuel formed over millions of years; it is exhaustible and non-renewable.",
            },
            {
              id: "q181-6",
              question: "Contour ploughing is a method of:",
              options: ["Increasing groundwater pollution", "Soil and water conservation", "Deforestation", "Urbanisation"],
              correctIndex: 1,
              explanation: "Ploughing along contours slows runoff, increases water infiltration and reduces soil erosion on slopes.",
            },
          ],
        },
        {
          id: "bevae181-t4",
          title: "Sustainable Development, Biodiversity & Conservation",
          content: `Sustainable development is development that meets the needs of the present without compromising the ability of future generations to meet their own needs (Brundtland Commission, Our Common Future, 1987). It balances economic growth, social equity and environmental protection (the three pillars). Some economists call it an "oxymoron" (Herman Daly) because unlimited growth conflicts with finite resources. The 2030 Agenda adopted by the UN in 2015 has 17 Sustainable Development Goals (SDGs), including No Poverty, Zero Hunger, Good Health, Quality Education, Clean Water and Sanitation, Affordable and Clean Energy, Decent Work and Economic Growth, Reduced Inequalities, Sustainable Cities, Responsible Consumption and Production, Climate Action, Life Below Water, Life on Land, Peace and Justice, and Partnerships. India's flagship schemes aligned with SDGs include Swachh Bharat, Jal Jeevan Mission, PM Ujjwala, National Solar Mission and Namami Gange.

Biodiversity loss causes: habitat destruction and fragmentation, over-exploitation (hunting, fishing, logging), invasive alien species, pollution, climate change, agriculture expansion and urbanisation. India's Wildlife (Protection) Act, 1972 schedules species; Biological Diversity Act, 2002 provides for NBA, State Biodiversity Boards and Biodiversity Management Committees; Forest (Conservation) Act, 1980 restricts diversion of forest land; Environment (Protection) Act, 1986 is umbrella legislation.

In-situ conservation (conserving species in their natural habitat): national parks, wildlife sanctuaries, biosphere reserves, tiger reserves, elephant reserves, sacred groves, community reserves and conservation reserves. Ex-situ conservation (outside natural habitat): zoos, botanical gardens, gene banks, seed banks, cryopreservation, captive breeding. Protected areas play a key role in in-situ conservation by safeguarding habitats, prey populations and ecological processes.`,
          mnemonic: "Sustainable Development = Economy + Society + Environment; SDGs = 17 goals, 2030 agenda.",
          example: "A biosphere reserve like Nilgiri protects core biodiversity while allowing sustainable livelihoods in buffer zones, balancing conservation with development.",
          keyFormulas: [
            "Sustainable Development = Present needs + Future generations' needs (Brundtland, 1987)",
            "In-situ = in natural habitat (national parks, sanctuaries, biosphere reserves); Ex-situ = outside habitat (zoos, gene banks)",
          ],
          flashcards: [
            { front: "Define sustainable development.", back: "Development that meets the needs of the present without compromising the ability of future generations to meet their own needs." },
            { front: "How many SDGs are there and by which year are they targeted?", back: "17 SDGs, targeted for 2030 under the UN 2030 Agenda for Sustainable Development." },
          ],
          quiz: [
            {
              id: "q181-7",
              question: "The concept of sustainable development was popularised by which report?",
              options: ["Our Common Future (Brundtland Report, 1987)", "Silent Spring", "The Limits to Growth", "Stockholm Declaration"],
              correctIndex: 0,
              explanation: "The Brundtland Commission report 'Our Common Future' (1987) gave the widely used definition of sustainable development.",
            },
            {
              id: "q181-8",
              question: "Which of the following is an example of in-situ conservation?",
              options: ["Botanical garden", "Zoo", "National park", "Seed bank"],
              correctIndex: 2,
              explanation: "National parks conserve species in their natural habitat (in-situ); zoos, botanical gardens and seed banks are ex-situ methods.",
            },
          ],
        },
      ],
    },
    {
      id: "bevae181-ch3",
      number: 3,
      title: "Environmental Issues, Pollution & Climate Change",
      summary: "Pollution, waste management, biodiversity threats, climate change, global environmental issues and natural calamities.",
      topics: [
        {
          id: "bevae181-t5",
          title: "Pollution, Pollutants & Waste Management",
          content: `Pollution is the addition of any substance or form of energy (heat, sound, radiation) to the environment at a rate faster than it can be dispersed, diluted, decomposed or recycled, causing harm to life or property. A pollutant is the agent; primary pollutants are emitted directly (CO, SO₂, NOₓ, particulates), secondary pollutants are formed in the atmosphere (photochemical smog, ozone, PAN). Point-source pollution comes from a single identifiable source (factory chimney); non-point-source pollution comes from diffuse sources (agricultural runoff, urban stormwater).

Air pollution: sources — fossil fuel combustion, vehicles, industries, thermal power plants, crop-residue burning, construction dust. Effects — respiratory and cardiovascular diseases, acid rain (SO₂ and NOₓ converted to sulphuric/nitric acid, damaging soils, forests, buildings), photochemical smog, ozone depletion (CFCs, halons), global warming. Control — scrubbers, electrostatic precipitators, catalytic converters, CNG/electric vehicles, renewable energy, pollution masks and air quality monitoring (AQI). National Air Quality Index tracks PM2.5, PM10, NO₂, SO₂, CO, O₃, NH₃, Pb.

Water pollution: sources — domestic sewage, industrial effluents, agricultural runoff (fertilisers, pesticides), oil spills, thermal pollution, religious immersion. Indicators: BOD (biochemical oxygen demand — organic pollution), COD, dissolved oxygen, coliform bacteria. Effects: waterborne diseases (cholera, typhoid, hepatitis, diarrhoea), eutrophication (nutrient enrichment causing algal blooms and oxygen depletion), bioaccumulation/biomagnification of pesticides and heavy metals (mercury, lead, cadmium). Control: sewage treatment, effluent treatment plants, integrated pest management, organic farming.

Soil pollution: pesticides, heavy metals, industrial waste, plastics, acid rain; leads to loss of fertility and contamination of food. Noise pollution: traffic, industry, festivals, loudspeakers; measured in decibels (dB); effects — hearing loss, hypertension, sleep disturbance. Radioactive pollution: nuclear tests, power plants, medical and industrial waste.

Waste management: waste = solid, liquid and gaseous. Solid waste includes municipal solid waste (biodegradable and non-biodegradable), industrial waste (hazardous, e-waste), biomedical waste (infectious, sharps), plastic and construction waste. Waste hierarchy: reduce → reuse → recycle → recover (energy) → dispose (landfill/incineration, least preferred). Segregation at source is essential: biodegradable waste (kitchen, garden) can be composted or converted to biogas; recyclable dry waste (paper, plastic, glass, metal) goes for recycling; hazardous and biomedical waste need separate collection and treatment. Swachh Bharat Mission (Urban) 2.0 promotes source segregation, composting and zero landfill. E-waste is managed under E-Waste (Management) Rules; plastic waste under Plastic Waste Management Rules.`,
          mnemonic: "Waste Hierarchy = Reduce → Reuse → Recycle → Recover → Dispose. Bio-medical waste = yellow, red, white, blue containers.",
          example: "A city that segregates waste at household level can compost 50% of its wet waste, recycle dry waste and send only a small fraction to landfill, reducing leachate and methane emissions.",
          keyFormulas: [
            "Waste Hierarchy: Reduce > Reuse > Recycle > Recover > Dispose",
            "BOD: higher BOD → more organic pollution → lower dissolved oxygen",
          ],
          flashcards: [
            { front: "What is the difference between primary and secondary pollutants?", back: "Primary pollutants are emitted directly from a source (CO, SO₂, particulates); secondary pollutants are formed by reactions in the atmosphere (ozone, photochemical smog, PAN)." },
            { front: "Why is segregation of waste at source necessary?", back: "It keeps biodegradable, recyclable, hazardous and biomedical waste separate, enabling composting, recycling and safe treatment instead of mixed landfill dumping." },
          ],
          quiz: [
            {
              id: "q181-9",
              question: "Which one of the following is a secondary air pollutant?",
              options: ["Carbon monoxide", "Sulphur dioxide", "Photochemical smog (ozone)", "Lead particles"],
              correctIndex: 2,
              explanation: "Photochemical smog and ozone are formed in the atmosphere by reactions involving sunlight, NOₓ and hydrocarbons, so they are secondary pollutants.",
            },
            {
              id: "q181-10",
              question: "The most preferred option in the waste management hierarchy is:",
              options: ["Landfilling", "Incineration", "Reduce", "Recycling"],
              correctIndex: 2,
              explanation: "Reducing waste generation at source is the most preferred option; disposal in landfills is the least preferred.",
            },
          ],
        },
        {
          id: "bevae181-t6",
          title: "Climate Change, Global Issues & Natural Calamities",
          content: `The greenhouse effect is the natural warming of the Earth's surface by greenhouse gases (CO₂, methane, nitrous oxide, water vapour, ozone, CFCs) that trap outgoing infrared radiation. Without it, Earth would be about 33°C colder. Human activities since the Industrial Revolution (burning fossil fuels, deforestation, industrial agriculture, cement production) have increased GHG concentrations, causing the enhanced greenhouse effect, global warming and climate change — long-term shifts in temperature, precipitation, wind and sea level. Impacts: melting glaciers and polar ice, rising sea levels threatening coastal cities, more frequent heatwaves, droughts, floods and cyclones, changing crop yields, ocean acidification and biodiversity loss. Response: mitigation (renewable energy, energy efficiency, afforestation, carbon pricing) and adaptation (climate-resilient agriculture, early warning systems, coastal protection).

Global environmental issues: ozone layer depletion (CFCs, halons, HCFCs; Montreal Protocol 1987 and its amendments), acid rain, transboundary pollution, loss of biodiversity, desertification, hazardous waste trade, ocean plastic pollution, e-waste. International conventions: UNFCCC (1992) and Paris Agreement (2015 — limit warming well below 2°C, pursue 1.5°C), Kyoto Protocol (1997), Convention on Biological Diversity (1992), Ramsar Convention on Wetlands (1971), CITES (1973), Basel Convention on hazardous waste (1989), Stockholm Convention on persistent organic pollutants (2001), Montreal Protocol (1987). India's NDCs: reduce emissions intensity of GDP, increase non-fossil energy capacity, create carbon sink through forests, sustainable lifestyles (LiFE), Net Zero by 2070.

Agenda 21: a comprehensive action plan adopted at the 1992 Rio Earth Summit (UNCED) for sustainable development, poverty alleviation, health, housing, clean water, energy and environmental protection, to be implemented locally (Local Agenda 21).

Environmental justice: fair treatment and meaningful involvement of all people regardless of race, colour, national origin or income in environmental laws, policies and decisions; unequal distribution of environmental burdens (landfills, polluting industries near poor/minority communities) is environmental injustice. Inequities can be economic, geographic, social or procedural.

Natural calamities (disasters): sudden events causing widespread damage — floods, droughts, cyclones, earthquakes, tsunamis, landslides, avalanches, volcanic eruptions, forest fires and epidemics. Disasters = hazard × vulnerability × exposure; a hazard becomes a disaster when it hits a vulnerable population. Types: geological (earthquake, volcano, landslide), hydrological (flood, drought, cyclone/storm surge), biological (epidemic, pest attack) and man-made (industrial accidents, fires, oil spills, nuclear accidents). Management: preparedness, early warning, evacuation, disaster-resistant construction, relief, rehabilitation, insurance and community participation; in India, NDMA (2005 Act), NDRF and State Disaster Management Authorities coordinate.`,
          mnemonic: "Greenhouse gases = CO₂, CH₄, N₂O, CFCs, water vapour; Climate response = Mitigation + Adaptation.",
          example: "Cyclone early-warning systems and cyclone shelters in Odisha have sharply reduced deaths during cyclones, showing how preparedness reduces disaster risk even when hazards are unavoidable.",
          keyFormulas: [
            "Disaster Risk = Hazard × Vulnerability × Exposure ÷ Capacity",
            "Paris Agreement (2015): keep global warming well below 2°C, pursue 1.5°C above pre-industrial levels",
          ],
          flashcards: [
            { front: "What is the difference between mitigation and adaptation?", back: "Mitigation reduces greenhouse gas emissions to slow climate change; adaptation adjusts systems and communities to cope with unavoidable climate impacts." },
            { front: "What is Agenda 21?", back: "A comprehensive global action plan for sustainable development adopted at the 1992 Rio Earth Summit, to be implemented at local, national and global levels." },
          ],
          quiz: [
            {
              id: "q181-11",
              question: "Which international agreement aims to limit global warming to well below 2°C and pursue 1.5°C?",
              options: ["Montreal Protocol", "Kyoto Protocol", "Paris Agreement", "Basel Convention"],
              correctIndex: 2,
              explanation: "The 2015 Paris Agreement under the UNFCCC sets the long-term temperature goal of well below 2°C, pursuing efforts towards 1.5°C.",
            },
            {
              id: "q181-12",
              question: "The main cause of ozone layer depletion is:",
              options: ["Carbon dioxide", "Chlorofluorocarbons (CFCs)", "Methane", "Sulphur dioxide"],
              correctIndex: 1,
              explanation: "CFCs and halons release chlorine/bromine atoms in the stratosphere that break down ozone molecules; the Montreal Protocol phases them out.",
            },
          ],
        },
      ],
    },
    {
      id: "bevae181-ch4",
      number: 4,
      title: "Environmental Protection, Communities & Ethics",
      summary: "Environmental legislation, water harvesting, human communities, environmental ethics and justice.",
      topics: [
        {
          id: "bevae181-t7",
          title: "Environmental Legislation & Water Harvesting",
          content: `Environmental law in India:
- Environment (Protection) Act, 1986: umbrella law enacted after the Bhopal gas tragedy; empowers the Central Government to set standards, restrict industries, conduct environmental impact assessment and coordinate enforcement; CPCB and SPCBs.
- Water (Prevention and Control of Pollution) Act, 1974 and Air (Prevention and Control of Pollution) Act, 1981: pollution control boards, consent to establish/operate, standards.
- Forest (Conservation) Act, 1980: restricts non-forest use of forest land; compensatory afforestation.
- Wildlife (Protection) Act, 1972: schedules, protected areas, trade in wildlife; amendments strengthen penalties.
- Biological Diversity Act, 2002: NBA, SBBs, BMCs; access and benefit sharing.
- Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006: community forest rights.
- National Green Tribunal (NGT) Act, 2010: specialized forum for environmental disputes; principles of sustainable development, precautionary principle and polluter pays.
- Others: Coastal Regulation Zone notifications, EIA Notification 2006, Plastic Waste, E-Waste, Biomedical Waste, Solid Waste Management Rules, 2016; Energy Conservation Act, 2001; Van (Sanrakshan Evam Samvardhan) Adhiniyam, 2023 (renamed Forest Conservation Act).

Issues in enforcement: weak penalties and low conviction rates, inadequate monitoring staff and laboratories, political interference, corruption, delays in courts/NGT, lack of awareness among citizens, poor compliance by small industries, inadequate waste infrastructure, conflicting development priorities, and dilution of environmental clearances. Solutions: stronger penalties, real-time monitoring (online CEMS), public participation, environmental education, green courts, transparency in clearances, and community-based monitoring.

Water harvesting is the collection and storage of rainwater/runoff for direct use or groundwater recharge. Traditional methods: khadin, johad, tanka, baori, kund, ahar-pyne, zing, bamboo drip irrigation, check dams, percolation tanks. Modern methods: rooftop rainwater harvesting, recharge wells/pits, stormwater harvesting, watershed development. Benefits: raises groundwater table, mitigates drought and urban flooding, reduces soil erosion, supplements irrigation and drinking water. For drought-prone regions, water harvesting is effective because it captures scarce monsoon rainfall locally, reduces dependence on distant rivers/tankers and recharges aquifers for dry months; it must be combined with efficient irrigation (drip/mulching), crop choice and watershed management.`,
          mnemonic: "Key Acts: Water 1974, Air 1981, Forest 1980, Environment 1986, Wildlife 1972, Biodiversity 2002, NGT 2010.",
          example: "In Rajasthan, johads and tankas traditionally stored rainwater for drinking and farming; modern rooftop harvesting with recharge pits does the same in cities, raising groundwater levels.",
          keyFormulas: [
            "NGT principles: Sustainable Development + Precautionary Principle + Polluter Pays",
            "Rainwater harvesting potential ≈ Catchment area × Rainfall × Runoff coefficient",
          ],
          flashcards: [
            { front: "Which Act is India's umbrella environmental law?", back: "The Environment (Protection) Act, 1986, enacted after the Bhopal gas tragedy." },
            { front: "Name two traditional water harvesting structures.", back: "Johad (Rajasthan), tanka (Rajasthan), khadin, baori, ahar-pyne (Bihar), kund, check dams — any two." },
          ],
          quiz: [
            {
              id: "q181-13",
              question: "The National Green Tribunal (NGT) was established under an Act of:",
              options: ["2002", "2006", "2010", "2016"],
              correctIndex: 2,
              explanation: "The NGT Act, 2010 created a specialised tribunal for environmental cases and applies the polluter pays, precautionary and sustainable development principles.",
            },
            {
              id: "q181-14",
              question: "Which of the following is the umbrella legislation for environmental protection in India?",
              options: ["Environment (Protection) Act, 1986", "Wildlife (Protection) Act, 1972", "Forest (Conservation) Act, 1980", "Water Act, 1974"],
              correctIndex: 0,
              explanation: "The Environment (Protection) Act, 1986 provides the overarching framework for standard-setting, EIA and enforcement across environmental media.",
            },
          ],
        },
        {
          id: "bevae181-t8",
          title: "Human Communities, Environmental Ethics & Justice",
          content: `Human communities and environment: rural and tribal communities depend directly on forests, land and water for livelihoods, food, fuel and medicine. Large development projects (dams, mines, roads, industries) displace communities, fragment habitats and alter local climates. Traditional ecological knowledge (TEK), sacred groves, community forests and joint forest management (JFM) show how local communities conserve resources. Urbanisation and consumerism increase waste, energy demand and pollution. Gender dimensions: women and girls are disproportionately affected by water scarcity, indoor air pollution from biomass cooking and climate shocks.

Environmental ethics studies the moral relationship of humans with the natural world. Approaches:
- Anthropocentrism: human beings are the centre of value; nature has instrumental value for humans.
- Biocentrism: all living beings have intrinsic value, not just humans.
- Ecocentrism: the whole ecosystem/biosphere has value; humans are part of nature.
- Stewardship: humans have a strong sense of responsibility to care for nature as trustees.
- Deep ecology (Arne Naess): nature has intrinsic value independent of human use; need for radical change in human consciousness and consumption.
- Animal rights/welfare and intergenerational equity (future generations' right to a healthy environment).

Environmental justice: fair distribution of environmental benefits and burdens, and meaningful participation of affected communities in decisions. Types of inequity: economic inequity (communities near waste sites get fewer benefits than those generating waste), geographical inequity (pollution dumped in poorer regions), social inequity (caste, class, race, gender) and procedural inequity (lack of voice in decision-making). Principles: polluter pays, precautionary principle, intergenerational equity, public trust doctrine, right to a clean environment (Article 21 — right to life, as interpreted by courts).

Citizen action: 3Rs (Reduce, Reuse, Recycle), saving water and electricity, using public transport, avoiding single-use plastics, tree plantation, composting, eco-clubs, awareness campaigns, RTI and public hearings. Eco-feminism links the oppression of women and nature; sustainable lifestyles (LiFE — Lifestyle for Environment) emphasise mindful consumption.`,
          mnemonic: "Ethics: Anthropo (human-centred) → Bio (life-centred) → Eco (ecosystem-centred); Stewardship = care as trustees.",
          example: "A village near a landfill suffers foul air, contaminated groundwater and health problems while the city that generates the waste enjoys the goods. This is environmental injustice — economic and geographic inequity.",
          keyFormulas: [
            "Environmental Justice = Fair distribution + Meaningful participation + Recognition",
            "Intergenerational Equity = Present generation's needs without harming future generations",
          ],
          flashcards: [
            { front: "Differentiate biocentrism and ecocentrism.", back: "Biocentrism gives intrinsic value to all living beings; ecocentrism values the entire ecosystem/biosphere, including abiotic components and ecological processes." },
            { front: "What is procedural inequity in environmental justice?", back: "When affected communities are excluded from or have unequal voice in environmental decision-making processes." },
          ],
          quiz: [
            {
              id: "q181-15",
              question: "The view that all living beings have intrinsic value is called:",
              options: ["Anthropocentrism", "Biocentrism", "Technocentrism", "Consumerism"],
              correctIndex: 1,
              explanation: "Biocentrism extends moral consideration to all living organisms, not only humans.",
            },
            {
              id: "q181-16",
              question: "Communities living near waste disposal sites receiving fewer benefits than communities generating the waste is an example of:",
              options: ["Economic inequity", "Procedural equity", "Intergenerational equity", "Sustainability"],
              correctIndex: 0,
              explanation: "The costs and benefits of waste are distributed unequally: nearby communities bear the environmental burden while receiving fewer economic benefits, which is economic inequity.",
            },
          ],
        },
      ],
    },
  ],
};
