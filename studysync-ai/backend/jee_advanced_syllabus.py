"""Structured IIT-JEE Advanced 2026 syllabus, grouped by the official subjects."""

JEE_ADVANCED_SOURCE = "https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf"


def _chapter(name, *subtopics, study_hours=8):
    return {"name": name, "subtopics": list(subtopics), "studyHours": study_hours}


JEE_ADVANCED_SUBJECT_CONTENT = [
    {
        "id": "physics",
        "name": "Physics",
        "units": [
            {
                "name": "General and Experimental Physics",
                "chapters": [
                    _chapter(
                        "Units, Dimensions and Measurement",
                        "SI units and dimensional formulae",
                        "Dimensional analysis and consistency of equations",
                        "Significant figures, least count and measurement errors",
                    ),
                    _chapter(
                        "Experimental Skills",
                        "Vernier callipers and screw gauge",
                        "Simple pendulum and measurement of g",
                        "Young's modulus and surface tension experiments",
                        "Calorimetry, focal length and resonance-column experiments",
                        "Ohm's law, meter bridge and post-office box",
                    ),
                ],
            },
            {
                "name": "Mechanics",
                "chapters": [
                    _chapter(
                        "Kinematics",
                        "Motion in one and two dimensions",
                        "Cartesian vectors and relative velocity",
                        "Projectile motion and uniform circular motion",
                    ),
                    _chapter(
                        "Laws of Motion, Work, Energy and Power",
                        "Newton's laws and inertial frames",
                        "Static and kinetic friction",
                        "Work-energy theorem, kinetic and potential energy",
                        "Power and conservation of mechanical energy",
                    ),
                    _chapter(
                        "Centre of Mass, Momentum and Collisions",
                        "Centre of mass and motion of a system of particles",
                        "Impulse and conservation of linear momentum",
                        "Elastic and inelastic collisions",
                    ),
                    _chapter(
                        "Rotational Motion and Rigid Bodies",
                        "Moment of inertia and parallel/perpendicular axes",
                        "Torque and angular momentum",
                        "Fixed-axis rotation and conservation of angular momentum",
                        "Rolling without slipping and rotational equilibrium",
                        "Collisions of point masses with rigid bodies",
                    ),
                    _chapter(
                        "Gravitation",
                        "Gravitational field, potential and acceleration due to gravity",
                        "Kepler's laws and planetary motion",
                        "Circular satellite orbits and geostationary satellites",
                        "Escape velocity",
                    ),
                    _chapter(
                        "Properties of Matter and Fluid Mechanics",
                        "Elasticity, Young's modulus, rigidity and bulk modulus",
                        "Pressure, Pascal's law and buoyancy",
                        "Surface tension, capillarity and viscosity",
                        "Stokes' law and terminal velocity",
                        "Streamline flow, continuity and Bernoulli's theorem",
                    ),
                    _chapter(
                        "Simple Harmonic Motion and Oscillations",
                        "Linear and angular simple harmonic motion",
                        "Hooke's law and restoring forces",
                        "Forced and damped oscillations and resonance",
                    ),
                    _chapter(
                        "Waves and Sound",
                        "Plane waves and superposition",
                        "Progressive and stationary waves",
                        "Vibrations of strings and air columns",
                        "Beats, resonance and speed of sound in gases",
                        "Doppler effect in sound",
                    ),
                ],
            },
            {
                "name": "Thermal Physics",
                "chapters": [
                    _chapter(
                        "Thermal Expansion and Calorimetry",
                        "Thermal expansion of solids, liquids and gases",
                        "Calorimetry, specific heat and latent heat",
                        "One-dimensional heat conduction",
                        "Convection, radiation and Newton's law of cooling",
                    ),
                    _chapter(
                        "Kinetic Theory and Thermodynamics",
                        "Ideal gas laws and specific heats",
                        "Isothermal and adiabatic processes",
                        "First law and equivalence of heat and work",
                        "Second law and reversible/irreversible processes",
                        "Carnot engine and efficiency",
                    ),
                    _chapter(
                        "Radiation",
                        "Blackbody absorptive and emissive powers",
                        "Kirchhoff's law",
                        "Wien's displacement law and Stefan's law",
                    ),
                ],
            },
            {
                "name": "Electricity and Magnetism",
                "chapters": [
                    _chapter(
                        "Electrostatics",
                        "Coulomb's law and electric field",
                        "Electric potential and potential energy",
                        "Electric dipoles and field lines",
                        "Electric flux and Gauss's law applications",
                    ),
                    _chapter(
                        "Capacitance",
                        "Parallel-plate capacitors with and without dielectrics",
                        "Capacitors in series and parallel",
                        "Energy stored in a capacitor",
                    ),
                    _chapter(
                        "Current Electricity and Circuits",
                        "Electric current and Ohm's law",
                        "Series and parallel combinations of resistances and cells",
                        "Kirchhoff's laws and circuit applications",
                        "Heating effect of current",
                    ),
                    _chapter(
                        "Magnetic Effects of Current",
                        "Biot-Savart law and Ampere's law",
                        "Magnetic field due to wires, coils and solenoids",
                        "Force on moving charges and current-carrying wires",
                        "Magnetic moment and torque on a current loop",
                        "Moving-coil galvanometer and instrument conversion",
                    ),
                    _chapter(
                        "Electromagnetic Induction and Alternating Current",
                        "Faraday's law and Lenz's law",
                        "Self and mutual inductance",
                        "RC, LR, LC and series LCR circuits",
                        "Direct-current and alternating-current sources",
                    ),
                    _chapter(
                        "Electromagnetic Waves",
                        "Electromagnetic-wave characteristics",
                        "Radio, microwave, infrared, visible, ultraviolet, X-ray and gamma-ray spectrum",
                        "Applications of the electromagnetic spectrum",
                    ),
                ],
            },
            {
                "name": "Optics",
                "chapters": [
                    _chapter(
                        "Geometrical Optics",
                        "Rectilinear propagation, reflection and refraction",
                        "Spherical mirrors and spherical refracting surfaces",
                        "Total internal reflection and optical instruments",
                        "Prism deviation and dispersion",
                        "Thin lenses, combinations and magnification",
                    ),
                    _chapter(
                        "Wave Optics",
                        "Huygens' principle",
                        "Young's double-slit interference",
                        "Single-slit diffraction",
                        "Polarization, Brewster's law and Polaroids",
                    ),
                ],
            },
            {
                "name": "Modern Physics",
                "chapters": [
                    _chapter(
                        "Atomic and Nuclear Physics",
                        "Atomic nucleus and radioactive decay law",
                        "Alpha, beta and gamma radiation",
                        "Decay constant, half-life and mean life",
                        "Binding energy, fission and fusion",
                        "Bohr model of hydrogen-like atoms and X-rays",
                    ),
                    _chapter(
                        "Dual Nature of Matter and Radiation",
                        "Photoelectric effect",
                        "de Broglie wavelength of matter waves",
                        "Characteristic and continuous X-rays and Moseley's law",
                    ),
                ],
            },
        ],
    },
    {
        "id": "chemistry",
        "name": "Chemistry",
        "units": [
            {
                "name": "Physical Chemistry",
                "chapters": [
                    _chapter(
                        "Mole Concept and Stoichiometry",
                        "Atoms, molecules and Dalton's atomic theory",
                        "Chemical formulae and balanced equations",
                        "Mole concept and stoichiometric calculations",
                        "Redox, neutralisation and displacement reactions",
                        "Mole fraction, molarity, molality and normality",
                    ),
                    _chapter(
                        "States of Matter: Gases and Liquids",
                        "Gas laws and ideal-gas equation",
                        "Non-ideality and van der Waals equation",
                        "Kinetic theory and molecular speeds",
                        "Partial pressures and diffusion",
                        "Intermolecular interactions, vapour pressure and surface tension",
                        "Viscosity of liquids",
                    ),
                    _chapter(
                        "Atomic Structure",
                        "Bohr model and hydrogen spectrum",
                        "Wave-particle duality and de Broglie hypothesis",
                        "Uncertainty principle and quantum numbers",
                        "Hydrogen-atom orbitals and probability-density plots",
                        "Aufbau principle, Pauli exclusion principle and Hund's rule",
                    ),
                    _chapter(
                        "Chemical Bonding and Molecular Structure",
                        "Covalent bonds and orbital overlap",
                        "s, p and d orbital hybridisation",
                        "Molecular orbital diagrams for homonuclear diatomic species through Ne2",
                        "VSEPR shapes and molecular polarity",
                        "Dipole moment and hydrogen bonding",
                    ),
                    _chapter(
                        "Chemical Thermodynamics",
                        "State functions and intensive/extensive properties",
                        "First law, internal energy, heat and pressure-volume work",
                        "Enthalpy, heat capacity and Hess's law",
                        "Reaction, fusion, vaporisation and lattice enthalpies",
                        "Entropy, Gibbs energy, spontaneity and equilibrium",
                    ),
                    _chapter(
                        "Chemical and Ionic Equilibrium",
                        "Law of mass action, Kp, Kc and reaction quotient",
                        "Gibbs energy and chemical equilibrium",
                        "Le Chatelier's principle",
                        "Brønsted and Lewis acids and bases",
                        "pH, buffers, salt hydrolysis, solubility product and common-ion effect",
                    ),
                    _chapter(
                        "Electrochemistry",
                        "Electrochemical cells and cell reactions",
                        "Standard electrode potentials and electrochemical series",
                        "Nernst equation, cell emf and electrochemical work",
                        "Faraday's laws and electrolytic conductance",
                        "Kohlrausch's law, batteries, fuel cells and corrosion",
                    ),
                    _chapter(
                        "Chemical Kinetics",
                        "Reaction rates, order and molecularity",
                        "Rate laws, rate constants and half-life",
                        "Integrated zero-order and first-order rate expressions",
                        "Arrhenius equation and activation energy",
                        "Homogeneous, heterogeneous and enzyme catalysis",
                    ),
                    _chapter(
                        "Solid State",
                        "Crystalline solids and seven crystal systems",
                        "Cell parameters and cubic/hexagonal close packing",
                        "Packing in fcc, bcc and hcp lattices",
                        "Nearest neighbours, ionic radii, radius ratio and point defects",
                    ),
                    _chapter(
                        "Solutions and Colligative Properties",
                        "Henry's law, Raoult's law and ideal solutions",
                        "Lowering of vapour pressure",
                        "Elevation of boiling point and depression of freezing point",
                        "Osmotic pressure and van't Hoff factor",
                    ),
                    _chapter(
                        "Surface Chemistry",
                        "Physisorption and chemisorption",
                        "Freundlich adsorption isotherm",
                        "Colloids, preparation and general properties",
                        "Emulsions, surfactants and micelles",
                    ),
                ],
            },
            {
                "name": "Inorganic Chemistry",
                "chapters": [
                    _chapter(
                        "Classification of Elements and Periodicity",
                        "Modern periodic law and periodic-table structure",
                        "Electronic configurations",
                        "Periodic trends in radii, ionisation enthalpy and electron gain enthalpy",
                        "Valence, oxidation states, electronegativity and reactivity",
                    ),
                    _chapter(
                        "Hydrogen",
                        "Position, occurrence, isotopes and preparation",
                        "Ionic, covalent and interstitial hydrides",
                        "Water and heavy water",
                        "Hydrogen peroxide: preparation, reactions and structure",
                        "Hydrogen as a fuel",
                    ),
                    _chapter(
                        "s-Block Elements",
                        "Alkali and alkaline-earth metal reactivity and reducing nature",
                        "Reactions with air, water, hydrogen, halogens and acids",
                        "Anomalous behaviour of lithium and beryllium",
                        "Oxides, hydroxides, halides and oxoacid salts",
                        "Preparation and properties of key sodium and calcium compounds",
                    ),
                    _chapter(
                        "p-Block Elements",
                        "Groups 13-18 oxidation states and reactivity trends",
                        "Group 13: boron, borax, boric acid, diborane and aluminium compounds",
                        "Group 14: carbon allotropes, oxides, silicones, silicates and zeolites",
                        "Group 15: nitrogen, phosphorus, ammonia, nitric acid and oxoacids",
                        "Group 16: oxygen, ozone, sulphur, sulphur dioxide and sulphuric acid",
                        "Group 17: halogens, hydrogen halides, interhalogens and oxoacids",
                        "Group 18: noble-gas chemistry and xenon compounds",
                        "Anomalous behaviour of boron, carbon, nitrogen, oxygen and fluorine",
                    ),
                    _chapter(
                        "d- and f-Block Elements",
                        "Transition-metal oxidation states and stability",
                        "Standard electrode potentials, alloys and interstitial compounds",
                        "Catalytic properties and applications",
                        "Oxoanions of chromium and manganese",
                        "Lanthanoid and actinoid contraction and oxidation states",
                    ),
                    _chapter(
                        "Coordination Compounds",
                        "Werner's theory, nomenclature and isomerism",
                        "Hybridisation and geometries of mononuclear complexes",
                        "Valence-bond and crystal-field theories",
                        "Spectrochemical series, colour and spin-only magnetic properties",
                        "Stability, applications and metal carbonyls",
                    ),
                    _chapter(
                        "Isolation of Metals and Metallurgy",
                        "Ores and concentration methods",
                        "Thermodynamic extraction principles for iron, copper and zinc",
                        "Electrochemical extraction of aluminium",
                        "Cyanide process for silver and gold and refining",
                    ),
                    _chapter(
                        "Principles of Qualitative Analysis",
                        "Group analysis of specified cations",
                        "Identification of nitrate and halides except fluoride",
                        "Identification of carbonate, bicarbonate, sulphate and sulphide",
                    ),
                    _chapter(
                        "Environmental Chemistry",
                        "Atmospheric, water and soil pollution",
                        "Industrial waste and pollution control",
                        "Green chemistry",
                    ),
                ],
            },
            {
                "name": "Organic Chemistry",
                "chapters": [
                    _chapter(
                        "Basic Principles of Organic Chemistry",
                        "Carbon hybridisation, sigma/pi bonds and molecular shapes",
                        "Structural, geometrical and stereoisomerism",
                        "Aromaticity, IUPAC nomenclature and hydrogen bonding",
                        "Inductive, resonance and hyperconjugative effects",
                        "Acidity, basicity and reactive intermediates",
                        "Empirical and molecular formulae by combustion analysis",
                    ),
                    _chapter(
                        "Alkanes",
                        "Homologous series and physical-property trends",
                        "Newman projections and ethane/butane conformations",
                        "Preparation and combustion",
                        "Halogenation, allylic/benzylic halogenation and oxidation",
                    ),
                    _chapter(
                        "Alkenes and Alkynes",
                        "Preparation by elimination and physical properties",
                        "Electrophilic addition and peroxide effect",
                        "Oxidation with KMnO4 and ozonolysis",
                        "Reduction and metal acetylides",
                        "Cyclic polymerisation of alkynes",
                    ),
                    _chapter(
                        "Benzene and Aromatic Substitution",
                        "Benzene structure and aromaticity",
                        "Halogenation, nitration and sulphonation",
                        "Friedel-Crafts alkylation and acylation",
                        "Directing effects of substituents",
                    ),
                    _chapter(
                        "Phenols",
                        "Physical properties and preparation",
                        "Electrophilic substitution",
                        "Reimer-Tiemann and Kolbe reactions",
                        "Esterification, etherification, aspirin synthesis and redox reactions",
                    ),
                    _chapter(
                        "Alkyl Halides",
                        "Preparation and nucleophilic substitution",
                        "Stereochemical aspects of substitution",
                        "Carbocation rearrangements and Grignard reactions",
                    ),
                    _chapter(
                        "Alcohols",
                        "Physical properties and preparation",
                        "Esterification, dehydration and ether formation",
                        "Reactions with sodium, phosphorus halides and thionyl chloride",
                        "Conversion to aldehydes, ketones and carboxylic acids",
                    ),
                    _chapter(
                        "Ethers",
                        "Williamson ether synthesis",
                        "C-O bond cleavage reactions",
                    ),
                    _chapter(
                        "Aldehydes and Ketones",
                        "Preparation from acid chlorides, nitriles and esters",
                        "Oxidation, reduction and oxime/hydrazone formation",
                        "Aldol condensation, Cannizzaro and haloform reactions",
                        "Nucleophilic addition of RMgX, NaHSO3, HCN, alcohols and amines",
                    ),
                    _chapter(
                        "Carboxylic Acids",
                        "Physical properties and acidity",
                        "Preparation from nitriles, Grignard reagents, esters and amides",
                        "Benzoic acid preparation from alkylbenzenes",
                        "Reduction, halogenation and formation of derivatives",
                    ),
                    _chapter(
                        "Amines and Diazonium Salts",
                        "Preparation from nitro compounds, nitriles and amides",
                        "Hofmann bromamide degradation and Gabriel synthesis",
                        "Nitrous acid reactions, alkylation and acylation",
                        "Carbylamine and Hinsberg tests",
                        "Diazonium salts, azo coupling and Sandmeyer reactions",
                    ),
                    _chapter(
                        "Haloarenes",
                        "Fittig and Wurtz-Fittig reactions",
                        "Nucleophilic aromatic substitution",
                        "Substituent effects in haloarenes",
                    ),
                    _chapter(
                        "Biomolecules",
                        "Carbohydrates: glucose, sucrose, hydrolysis and anomers",
                        "Amino acids, peptide linkage and protein structures",
                        "Chemical composition and structure of DNA and RNA",
                    ),
                    _chapter(
                        "Polymers",
                        "Addition and condensation polymerisation",
                        "Homopolymers and copolymers",
                        "Natural rubber, cellulose, nylon, Teflon, Bakelite and PVC",
                        "Biodegradable polymers and applications",
                    ),
                    _chapter(
                        "Chemistry in Everyday Life",
                        "Drug-target interaction and therapeutic action",
                        "Antacids, antihistamines, tranquilizers, analgesics and antimicrobials",
                        "Artificial sweeteners",
                        "Soaps, detergents and cleansing action",
                    ),
                    _chapter(
                        "Practical Organic Chemistry",
                        "Detection of nitrogen, sulphur and halogens",
                        "Identification of alcohol and phenol groups",
                        "Identification of aldehyde, ketone, carboxyl, amino and nitro groups",
                    ),
                ],
            },
                ],
            },
            {
                "id": "mathematics",
                "name": "Mathematics",
                "units": [
                    {
                        "name": "Foundations and Algebra",
                        "chapters": [
                            _chapter(
                                "Sets, Relations and Functions",
                                "Set representations and set algebra",
                                "De Morgan's laws and practical set problems",
                                "Cartesian products, ordered pairs and equivalence relations",
                                "Domains, codomains, ranges and invertibility",
                                "Even/odd, one-to-one, onto and composite functions",
                                "Polynomial, trigonometric, exponential, logarithmic and greatest-integer functions",
                            ),
                            _chapter(
                                "Complex Numbers and Quadratic Equations",
                                "Complex-number algebra and conjugates",
                                "Modulus, principal argument and polar representation",
                                "Triangle inequality and cube roots of unity",
                                "Quadratic roots, coefficients and symmetric functions",
                            ),
                            _chapter(
                                "Sequences and Series",
                                "Arithmetic and geometric progressions",
                                "Arithmetic and geometric means",
                                "Finite and infinite geometric series",
                                "Sums of natural numbers, squares and cubes",
                            ),
                            _chapter(
                                "Logarithms, Permutations, Combinations and Binomial Theorem",
                                "Logarithmic laws",
                                "Permutations and combinations",
                                "Binomial theorem for positive integral index",
                                "Properties of binomial coefficients",
                            ),
                            _chapter(
                                "Matrices and Determinants",
                                "Matrix equality and operations",
                                "Transpose and elementary row/column transformations",
                                "Determinants up to order three",
                                "Adjoint, inverse and special matrices",
                                "Simultaneous linear equations in two or three variables",
                            ),
                            _chapter(
                                "Probability and Statistics",
                                "Sample spaces, events and probability rules",
                                "Conditional probability, independence and total probability",
                                "Bayes' theorem and counting-based probability",
                                "Mean, median, mode, mean deviation and variance",
                                "Random variables, expectation and variance",
                            ),
                            _chapter(
                                "Trigonometry",
                                "Trigonometric functions, graphs and periodicity",
                                "Addition, subtraction, multiple and submultiple angle formulae",
                                "General solutions of trigonometric equations",
                                "Inverse trigonometric functions and principal values",
                            ),
                        ],
                    },
                    {
                        "name": "Coordinate Geometry",
                        "chapters": [
                            _chapter(
                                "Straight Lines and Triangle Centres",
                                "Cartesian coordinates, distance and section formulae",
                                "Straight-line equations and angle between lines",
                                "Point-to-line distance and line bisectors",
                                "Concurrency and centres of a triangle",
                            ),
                            _chapter(
                                "Circles",
                                "Circle equations and parametric form",
                                "Tangents, normals and chords",
                                "Intersections of lines and circles",
                                "Circle through common intersection points",
                            ),
                            _chapter(
                                "Conic Sections and Locus",
                                "Parabola, ellipse and hyperbola in standard form",
                                "Foci, directrices, eccentricity and parametric equations",
                                "Tangents and normals to conics",
                                "Locus problems",
                            ),
                            _chapter(
                                "Three-Dimensional Geometry",
                                "Distance, direction ratios and direction cosines",
                                "Lines in space and skew lines",
                                "Shortest distance between two lines",
                                "Planes, point-to-plane distance and angles",
                                "Coplanar lines",
                            ),
                        ],
                    },
                    {
                        "name": "Calculus",
                        "chapters": [
                            _chapter(
                                "Limits and Continuity",
                                "Limits of functions at real numbers",
                                "Limit laws and continuity",
                                "Composite functions and intermediate value property",
                                "L'Hospital's rule",
                            ),
                            _chapter(
                                "Differential Calculus and Applications",
                                "Derivative rules and chain rule",
                                "Derivatives of standard algebraic, trigonometric, exponential and logarithmic functions",
                                "Implicit differentiation and higher derivatives",
                                "Tangents, normals and monotonicity",
                                "Maxima, minima, Rolle's theorem and Lagrange's mean value theorem",
                            ),
                            _chapter(
                                "Integral Calculus and Area",
                                "Standard indefinite integrals",
                                "Definite integrals as limits of sums",
                                "Properties and fundamental theorem of integral calculus",
                                "Substitution, parts and partial fractions",
                                "Areas bounded by simple curves",
                            ),
                            _chapter(
                                "Differential Equations",
                                "Formation of ordinary differential equations",
                                "Separable first-order equations",
                                "Homogeneous first-order equations",
                                "Linear first-order differential equations",
                            ),
                        ],
                    },
                    {
                        "name": "Vectors",
                        "chapters": [
                            _chapter(
                                "Vectors and Three-Dimensional Algebra",
                                "Vector addition and scalar multiplication",
                                "Dot and cross products",
                                "Scalar and vector triple products",
                                "Geometric interpretations and applications",
                            ),
                        ],
                    },
                ],
            },
]


def build_jee_advanced_syllabus():
    subjects = []
    topics = []
    for subject in JEE_ADVANCED_SUBJECT_CONTENT:
        subject_topics = []
        sequence = 0
        for unit in subject["units"]:
            for chapter in unit["chapters"]:
                sequence += 1
                topic = {
                    "id": f"jee-{subject['id']}-{sequence:02}",
                    "name": chapter["name"],
                    "subjectId": subject["id"],
                    "subject": subject["name"],
                    "unit": unit["name"],
                    "sequence": sequence,
                    "status": "not-started",
                    "masteryScore": 0,
                    "studyHours": chapter["studyHours"],
                    "subtopics": chapter["subtopics"],
                }
                subject_topics.append(topic)
                topics.append(topic)
        subjects.append({
            "id": subject["id"],
            "name": subject["name"],
            "units": subject["units"],
            "chapters": subject_topics,
        })

    return {
        "id": "syl_jee_adv",
        "subjectName": "IIT-JEE Advanced 2026",
        "code": "JEE-ADV-2026",
        "category": "Competitive (Engineering)",
        "semester": "Class 11-12 & Droppers",
        "credits": 0,
        "totalWeightage": "Official subject-wise syllabus",
        "syllabusVersion": "JEE (Advanced) 2026",
        "syllabusSource": JEE_ADVANCED_SOURCE,
        "subjects": subjects,
        "topics": topics,
    }


JEE_ADVANCED_SYLLABUS = build_jee_advanced_syllabus()
