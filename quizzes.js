// ============================================================
//  Mister's Exam Website — quiz library
// ============================================================
//  HOW TO ADD A NEW QUIZ (for mister and pika):
//  Copy one whole quiz object below, paste it after the last
//  quiz, change the id, title, subject, grade, category, unit and questions.
//  Category is one of: Exam, Exercise, Review, Entrance, MCQ Practice.
//  Grade is one of: 9, 10, 11, 12, Entrance.
//  That is all — the website picks it up automatically.
//
//  A multiple-choice question looks like this:
//    {
//      type: "mcq",
//      text: "Your question?",
//      options: ["Option A", "Option B", "Option C", "Option D"],
//      correct: "B",               // the correct letter
//      explanation: "Why B is right, and why the others are wrong."
//    }
//
//  A short-answer question looks like this:
//    {
//      type: "short",
//      text: "Your question?",
//      modelAnswer: "The answer a good student would give."
//    }
// ============================================================

const QUIZZES = [
  {
    id: 1,
    title: "Cells",
    subject: "Biology",
    grade: "9",
    category: "Review",
    tags: ["Review", "MCQ Practice", "Short answer"],
    source: "default",
    unit: "Grade 9 Unit 3",
    questions: [
      {
        type: "mcq",
        text: "Which structure controls what enters and leaves the cell?",
        options: ["Cell wall", "Cell membrane", "Cytoplasm", "Nucleus"],
        correct: "B",
        explanation: "The cell membrane is partially permeable — it controls what enters and leaves. The cell wall (plants only) gives support and shape but does not control entry."
      },
      {
        type: "mcq",
        text: "A plant cell is placed in a very concentrated salt solution. What happens?",
        options: ["It swells and bursts", "Nothing happens", "Water leaves and the cell shrinks", "It makes more chloroplasts"],
        correct: "C",
        explanation: "The salt solution is hypertonic, so water leaves the cell by osmosis and the cell shrinks (plasmolysis). The cell wall stops it bursting or collapsing completely."
      },
      {
        type: "mcq",
        text: "Which organelle releases energy from food?",
        options: ["Ribosome", "Golgi apparatus", "Mitochondrion", "Vacuole"],
        correct: "C",
        explanation: "Mitochondria carry out respiration, releasing energy from food. Ribosomes make proteins; the Golgi packages and transports."
      },
      {
        type: "mcq",
        text: "Osmosis is best defined as:",
        options: ["Movement of any substance from high to low concentration", "Movement of water through a partially permeable membrane, from a dilute solution to a concentrated solution", "Movement of substances using energy", "Movement of water from a concentrated solution to a dilute solution"],
        correct: "B",
        explanation: "Osmosis is water only, through a partially permeable membrane, dilute to concentrated. A is diffusion; C is active transport; D is backwards."
      },
      {
        type: "mcq",
        text: "Which of these is found in an animal cell but not in a typical plant cell?",
        options: ["Nucleus", "Cell membrane", "Centriole", "Mitochondrion"],
        correct: "C",
        explanation: "In the textbook, centrioles (and lysosomes) are animal-cell structures. Nucleus, membrane and mitochondria are in both."
      },
      {
        type: "mcq",
        text: "The jelly-like substance where most of the cell's chemical reactions happen is the:",
        options: ["Cytoplasm", "Cell sap", "Nucleus", "Chloroplast"],
        correct: "A",
        explanation: "Most chemical reactions happen in the cytoplasm. Cell sap is the liquid inside a plant vacuole."
      },
      {
        type: "mcq",
        text: "Red blood cells placed in pure water will:",
        options: ["Shrink", "Stay the same", "Swell and burst", "Become plant cells"],
        correct: "C",
        explanation: "Pure water is hypotonic, water enters by osmosis, and with no cell wall the red blood cell swells and bursts (haemolysis)."
      },
      {
        type: "mcq",
        text: "Which order of levels of organisation is correct, smallest to largest?",
        options: ["Organ → tissue → cell → system", "Cell → tissue → organ → system", "Tissue → cell → organ → organism", "Cell → organ → tissue → system"],
        correct: "B",
        explanation: "Cell → tissue → organ → system → organism. Similar cells form a tissue; tissues form an organ; organs form a system."
      },
      {
        type: "mcq",
        text: "Active transport is different from diffusion because active transport:",
        options: ["Needs a membrane", "Moves substances from low to high concentration, using energy", "Only moves water", "Happens only in plants"],
        correct: "B",
        explanation: "Active transport goes against the concentration gradient (low to high) and needs energy. Diffusion goes high to low with no energy."
      },
      {
        type: "mcq",
        text: "The function of the Golgi apparatus is to:",
        options: ["Make proteins", "Package and transport substances", "Store DNA", "Produce energy"],
        correct: "B",
        explanation: "The Golgi apparatus packages and transports substances. Ribosomes make proteins; the nucleus stores DNA; mitochondria produce energy."
      },
      {
        type: "mcq",
        text: "A cell with the same water concentration inside and outside is in a ___ solution.",
        options: ["Hypotonic", "Hypertonic", "Isotonic", "Concentrated"],
        correct: "C",
        explanation: "Isotonic means equal concentration, so no net movement of water. Hypotonic is more dilute outside; hypertonic is more concentrated outside."
      },
      {
        type: "mcq",
        text: "Which structure is present in ALL cells, including bacteria?",
        options: ["Nucleus", "Cell membrane", "Chloroplast", "Mitochondrion"],
        correct: "B",
        explanation: "Every cell has a cell membrane (also cytoplasm, DNA and ribosomes). Bacteria have no nucleus, chloroplasts or mitochondria."
      },
      {
        type: "short",
        text: "Name two structures found in plant cells but not in animal cells, and give the function of each.",
        modelAnswer: "Cell wall — support and shape. Chloroplast — photosynthesis. Large permanent vacuole — stores cell sap and keeps the cell firm (turgid). Any two."
      },
      {
        type: "short",
        text: "Explain why a wilted plant becomes firm again after it is watered.",
        modelAnswer: "Water enters the plant cells by osmosis. The vacuole fills, pushes the cytoplasm against the cell wall, and the cells become turgid (firm), so the plant stands up again."
      },
      {
        type: "short",
        text: "A student looks at onion cells and cheek cells under a microscope. Give two differences she would see.",
        modelAnswer: "Onion cells have a cell wall and a regular rectangular shape; cheek cells have no cell wall and an irregular shape. Onion cells have a large permanent vacuole; cheek cells do not. (Onion bulb cells have no chloroplasts.)"
      }
    ]
  },
  {
    id: 2,
    title: "Solutions",
    subject: "Chemistry",
    grade: "10",
    category: "Exercise",
    tags: ["Exercise", "MCQ Practice"],
    source: "default",
    unit: "Grade 10 Unit 2",
    questions: [
      {
        type: "mcq",
        text: "Which of these is a colloid?",
        options: ["Salt dissolved in water", "Milk", "Sand in water", "Sugar dissolved in tea"],
        correct: "B",
        explanation: "Milk is a colloid (an emulsion). Salt and sugar dissolved in water are true solutions, and sand in water is a suspension."
      },
      {
        type: "mcq",
        text: "The Tyndall effect is used to distinguish:",
        options: ["Acids from bases", "Colloids from true solutions", "Solids from liquids", "Elements from compounds"],
        correct: "B",
        explanation: "A beam of light is visible passing through a colloid because the particles scatter it, but it passes unseen through a true solution. That is how you tell them apart."
      },
      {
        type: "mcq",
        text: "\"Like dissolves like\" means:",
        options: ["Hot solvents dissolve more", "Polar substances dissolve in polar solvents", "All salts dissolve in water", "Similar colours mix well"],
        correct: "B",
        explanation: "Polar substances dissolve in polar solvents (like water), and non-polar substances dissolve in non-polar solvents. Oil does not dissolve in water because oil is non-polar and water is polar."
      },
      {
        type: "mcq",
        text: "Which of these salts is INSOLUBLE in water?",
        options: ["Sodium chloride", "Potassium nitrate", "Silver chloride", "Ammonium sulfate"],
        correct: "C",
        explanation: "Silver chloride is insoluble — it forms the white precipitate. Sodium, potassium and ammonium salts are soluble, and all nitrates are soluble."
      },
      {
        type: "mcq",
        text: "Which change increases the RATE of dissolving but does not change how much can dissolve?",
        options: ["Heating the solvent", "Stirring", "Adding more solvent", "Increasing pressure"],
        correct: "B",
        explanation: "Stirring only makes dissolving faster; it does not change how much can dissolve. Heating usually changes the solubility itself, and more solvent means more can dissolve in total."
      },
      {
        type: "mcq",
        text: "A solution that contains more dissolved solute than a saturated solution at the same temperature is:",
        options: ["Unsaturated", "Dilute", "Supersaturated", "Concentrated"],
        correct: "C",
        explanation: "A supersaturated solution holds more solute than a saturated one at the same temperature. It is unstable — a small disturbance makes the extra solute crystallise out."
      },
      {
        type: "mcq",
        text: "For most solid solutes, solubility in water generally:",
        options: ["Decreases as temperature rises", "Increases as temperature rises", "Never changes", "Depends only on pressure"],
        correct: "B",
        explanation: "For most solids, hotter water dissolves more. Gases are the opposite — they escape when heated."
      },
      {
        type: "mcq",
        text: "For a gas dissolved in a liquid, solubility:",
        options: ["Increases with temperature", "Decreases with pressure", "Increases with pressure and decreases with temperature", "Is never affected by temperature"],
        correct: "C",
        explanation: "More pressure pushes more gas into the liquid (Henry's law), but heating drives gas out — that is why a warm soda goes flat faster."
      },
      {
        type: "mcq",
        text: "Henry's law states that the solubility of a gas is:",
        options: ["Inversely proportional to pressure", "Directly proportional to the partial pressure of the gas", "Independent of pressure", "Equal to the temperature"],
        correct: "B",
        explanation: "Henry's law: C equals k times P — double the pressure of the gas and double the amount that dissolves."
      },
      {
        type: "mcq",
        text: "Molarity is defined as:",
        options: ["Moles of solute per kilogram of solvent", "Moles of solute per litre of solution", "Grams of solute per litre of solution", "Moles of solute per mole of solution"],
        correct: "B",
        explanation: "Molarity is moles per litre of SOLUTION. Moles per kilogram of solvent is molality, and moles per mole of solution is mole fraction — the exam loves mixing these three."
      },
      {
        type: "mcq",
        text: "Which concentration unit does NOT change when temperature changes?",
        options: ["Molarity", "Molality", "Percent by volume", "Normality"],
        correct: "B",
        explanation: "Molality uses mass of solvent, and mass does not change with temperature. Molarity and normality use volume, and volume expands when heated."
      },
      {
        type: "mcq",
        text: "When you dilute a solution by adding water, what stays the same?",
        options: ["The concentration", "The volume", "The number of moles of solute", "The temperature"],
        correct: "C",
        explanation: "Adding water changes the volume and the concentration, but the amount of solute stays exactly the same — that is why M one V one equals M two V two works."
      },
      {
        type: "mcq",
        text: "In the reaction AgNO3 + NaCl → AgCl + NaNO3, the spectator ions are:",
        options: ["Ag+ and Cl-", "Na+ and NO3-", "Ag+ and NO3-", "Na+ and Cl-"],
        correct: "B",
        explanation: "Sodium and nitrate ions stay dissolved and unchanged on both sides — they only watch, so they are spectators. The real reaction is silver ion plus chloride ion forming solid silver chloride."
      },
      {
        type: "mcq",
        text: "Dissolving ammonium nitrate in water makes the solution cold. This process is:",
        options: ["Exothermic", "Endothermic", "Neutralisation", "Combustion"],
        correct: "B",
        explanation: "The dissolving absorbs heat from the water, so the solution gets cold — this is how instant cold packs work. Exothermic would release heat and get warm."
      },
      {
        type: "mcq",
        text: "Which statement about a saturated solution is correct?",
        options: ["No more solute can dissolve at that temperature, and undissolved solute is in equilibrium with dissolved solute", "It contains no solute", "It can never contain undissolved solid", "Heating always makes it unsaturated for every substance"],
        correct: "A",
        explanation: "In a saturated solution, dissolving and crystallising happen at equal rates — a dynamic equilibrium. Heating does not always help: gases dissolve LESS when heated."
      }
    ]
  }
];









// ===== Collected entrance questions (generated) =====
QUIZZES.push(... [
 {
  "id": 100,
  "title": "Maths Entrance Questions",
  "subject": "Maths",
  "grade": "Entrance",
  "category": "Entrance",
  "tags": [
   "Entrance"
  ],
  "source": "default",
  "unit": "Entrance — Maths (collected past questions)",
  "questions": [
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In the set of natural numbers, which one of the following defines a composite number?",
    "options": [
     "A number that has only two distinct factors",
     "A number that is divisible by numbers from 2 to 9",
     "A number that has two or more different factors",
     "A number that has three or more different divisors"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). A prime has exactly two divisors; a composite has more, so three or more. C also lets primes in; A defines prime.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is true about rationalizing the denominator?",
    "options": [
     "Only denominators can be multiplied by an irrational number",
     "Only numerators can be rationalized when there is a radical",
     "It is a method of changing the denominator into a rational number",
     "It is a technique of multiplying a given number by an irrational expression"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Rationalizing rewrites a fraction so the denominator is rational, multiplying top and bottom by the same expression.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When dividing 142 by 13 and expressed using the division algorithm, which is correct?",
    "options": [
     "142 = 10(13) + 12",
     "142 = 11(13) - 1",
     "142 = 11(13) + 1",
     "142 = 10(14) + 2"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). 142 = 130 + 12 with 0 ≤ 12 < 13. B is arithmetically true but -1 is not a legal remainder.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The solution set of the system 2x - y = 5 and 3y + 15 = 6x is:",
    "options": [
     "The empty set",
     "{(t, 2t - 15): t in R}",
     "{(t, 2t - 5): t in R}",
     "{(0,-5), (1,-3), (2,-2), ...}"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Both equations give y = 2x - 5, the same line, so infinitely many solutions (t, 2t-5).",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following refers to the definition of similar plane figures?",
    "options": [
     "Figures whose corresponding angles have the same ratio",
     "Figures where one is an enlargement of the other",
     "Figures whose ratios of corresponding sides are different",
     "Figures that have different shapes but same size"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Similar figures have the same shape: equal corresponding angles and sides in one ratio, i.e. one is an enlargement of the other.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In a right triangle where angle A is 30° and side opposite it is 11 cm, what is the hypotenuse?",
    "options": [
     "22 cm",
     "22√3 cm",
     "11√3 cm",
     "33 cm"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). sin 30° = 11/hypotenuse = 1/2, so hypotenuse = 22 cm.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 9 Maths Unit 5 Introduction to Trigonometry"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A circle has diameter 16 cm and a chord 6 cm from the center. What is the chord length?",
    "options": [
     "2√7 cm",
     "8 cm",
     "4√7 cm",
     "16 cm"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Radius 8; half-chord = √(64-36)=√28=2√7, so chord = 4√7 cm. A is only half.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the approximate surface area of the base of a regular pentagonal prism of radius 6 cm?",
    "options": [
     "54 sq. cm",
     "85.5 sq. cm",
     "27 sq. cm",
     "27.5 sq. cm"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Pentagon area = (5/2)R²sin72° = 90(0.9511) ≈ 85.6 cm².",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If each observation is multiplied by 0.5, what is the new mean?",
    "options": [
     "1/2",
     "(1/2) x̄",
     "2 x̄",
     "x̄ - 0.5"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Scaling every observation by 0.5 scales the mean by 0.5. D would be subtracting 0.5.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A regular triangular pyramid labeled 1, 2, and 3 is thrown twice. What is the probability that the sum of the numbers facing down is less than 5?",
    "options": [
     "1/3",
     "2/3",
     "4/9",
     "5/9"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). 9 ordered pairs; 6 have sum below 5, so P=6/9=2/3.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given vectors u with initial point (-1, 0) and terminal point (2, 3), and v with initial point (5, -2) and terminal point (2, 3), what is v - u?",
    "options": [
     "(-6, 3)",
     "(2, -6)",
     "(0, -2)",
     "(-6, 2)"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). u=(3,3), v=(-3,5), so v-u=(-6,2).",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is the definition of a polynomial function?",
    "options": [
     "f(x)=a_n x^n+...+a_0, where n is non-negative integer, a_n ≠ 0 and a_i in R",
     "f(x)=a_n x^n+...+a_0, where n is positive integer, a_n ≠ 0 and a_i in R",
     "f(x)=a_n x^n+...+a_0, where n is an integer, a_n ≠ 0 and a_i in R",
     "f(x)=a_n x^n+...+a_0, where n is a rational number, a_n ≠ 0 and a_i in R"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Exponents must be non-negative integers; n=0 gives constant polynomials, so B is too narrow.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the solution set of log4(x + 1) - 2 log4 x = 0.5?",
    "options": [
     "{1, -1/2}",
     "{1/2, -1}",
     "{1/2}",
     "None"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Solving gives x=1 or x=-1/2; domain x>0 leaves x=1, which is not printed, so D (None of the listed sets). Source explanation agrees the true set {1} is not an option.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the characteristic of log(20 + 1/5)?",
    "options": [
     "-1",
     "1",
     "2.02",
     "0.2"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). 20.2 is between 10 and 100, so log is between 1 and 2; characteristic (integer part) is 1.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements about trigonometric values is true?",
    "options": [
     "sin 270° = 0",
     "cos(-180°) = -1",
     "tan(-90°) = 0",
     "tan(540°) = -1"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). cos is even and cos180°=-1. sin270°=-1, tan(-90°) undefined, tan540°=tan180°=0.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 10 Maths Unit 4 Trigonometric Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For 0° ≤ θ ≤ 90°, which relationship describes the co-function of θ?",
    "options": [
     "cosθ = sec(90° - θ)",
     "cscθ = sin(180° - θ)",
     "cotθ = tan(90° - θ)",
     "secθ = sin(180° - θ)"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Co-functions pair across complementary angles: cotθ = tan(90°-θ). B and D use supplementary angles.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 10 Maths Unit 4 Trigonometric Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For 0° ≤ θ ≤ 90°, which of the following identities is correct?",
    "options": [
     "csc²(90° - θ) = 1 + tan²θ",
     "sec²θ + tan²θ = 1",
     "cot²(90° - θ) = 1 + csc²θ",
     "cot²θ + csc²θ = 1"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). csc(90°-θ)=secθ and sec²θ=1+tan²θ. The other Pythagorean identities need minus signs.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 10 Maths Unit 4 Trigonometric Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let ABCD be a rhombus and E be the midpoint of diagonal AC. Which of the following is NOT true?",
    "options": [
     "Triangle ABC is isosceles",
     "AC is perpendicular to BD",
     "Triangle BEC is a right triangle",
     "Angle DAB is acute"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Rhombus diagonals are perpendicular bisectors and AB=BC, but angle DAB can be 90° or obtuse.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A regular hexagonal park has radius 12 m. What length of fencing material is needed?",
    "options": [
     "72√3 m",
     "72 m",
     "36√3 m",
     "36 m"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Hexagon side equals radius, perimeter = 6×12 = 72 m.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given a right circular cylinder has radius 5 cm and lateral surface area 150π cm². What is its volume?",
    "options": [
     "375π cm³",
     "350π cm³",
     "315.5π cm³",
     "200π cm³"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). 2πrh=150π gives h=15; V=πr²h=375π cm³.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A spherical container has diameter 3 m. What is the volume of water it holds?",
    "options": [
     "(27/4)π m³",
     "(27/2)π m³",
     "(9/2)π m³",
     "(9/4)π m³"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). r=1.5, V=(4/3)πr³=(9/2)π m³. Using diameter as radius gives a value 8 times too big.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The domain and range of f(x) = 1 + |2x - 4| are:",
    "options": [
     "[2, ∞) and [1, ∞)",
     "R and [2, ∞)",
     "[2, ∞) and R",
     "R and [1, ∞)"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Absolute value accepts all reals and is ≥0, so f(x)≥1 with 1 attained at x=2.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the inverse of f(x) = √(x - 3)?",
    "options": [
     "f⁻¹(x) = x² + 3, x ≥ 0",
     "f⁻¹(x) = x² + 3, x ≥ 3",
     "f⁻¹(x) = √(x + 3)",
     "f⁻¹(x) = 1/√(x - 3)"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Swap and solve: y=x²+3; domain of inverse = range of f = [0,∞). B keeps f's domain restriction.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Five English books (3 identical) and 3 different Mathematics books are arranged in a row. If one specific Math book is first, how many arrangements are possible?",
    "options": [
     "240",
     "840",
     "5040",
     "6720"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Fix the named book; arrange remaining 7 with 3 identical: 7!/3! = 840.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let A be a 3×3 matrix and k a real number. Which statement is true?",
    "options": [
     "det(kA) = 3det(A)",
     "det(-Aᵀ) = det(A)",
     "Interchanging rows does not change determinant",
     "Multiplying one column by k multiplies determinant by k"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). det(kA)=k³det(A) for 3×3; row swap changes sign; det(-Aᵀ)=-det(A). Only D holds.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given the sequence −2, 0, 4, 10, … what can be the fifth term?",
    "options": [
     "14",
     "16",
     "18",
     "20"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Differences 2,4,6 increase by 2, next difference 8, fifth term 18.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following gives the definition of integration for a function?",
    "options": [
     "Reversing differentiation",
     "Derivative at a point",
     "Rate of change",
     "Derivative on an interval"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Integration finds an antiderivative, reversing differentiation; B–D describe differentiation.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the mean deviation about the mean of the data: 15, 12, 10, 13, 9, 12, 11, 15, 14, 9?",
    "options": [
     "1.4",
     "1.5",
     "1.8",
     "2.0"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Mean=12; absolute deviations sum to 18; 18/10=1.8.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given grouped data x: 8–12, 13–17, 18–22, 23–27, 28–32 with frequencies f: 3, 4, 5, 6, 2. Which of the following is the standard deviation of the data?",
    "options": [
     "6",
     "6.5",
     "√37",
     "√37.5"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Midpoints 10..30, mean 20, weighted squared deviations sum 750, variance 750/20=37.5.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given two sets of data A and B with ranges 15 and 15 respectively, coefficient of range (CR) of A is 0.2 and CR of B is 0.21. Then which of the following is true?",
    "options": [
     "The dispersion of A is slightly greater than that of B.",
     "The dispersion of B is slightly greater than of A.",
     "Data A has the same dispersion as B even if CR varies.",
     "No enough information to compare dispersion roughly."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Equal absolute range, but B has larger relative coefficient 0.21 > 0.2, so B is relatively more dispersed.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In a population where there is a categorical difference, items are selected randomly in each category. Which sampling method selects items randomly within categories?",
    "options": [
     "Simple random",
     "Systematic",
     "Stratified",
     "Cluster"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Random sampling inside every category (stratum) is stratified; cluster picks whole groups only.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "An agent planned to transport fertilizers in barrels and sacks using cars A and B. Each car A can transport 30 barrels and 50 sacks charging Birr 8,000 for a trip, and each car B can transport 45 barrels and 80 sacks charging Birr 12,000. If there are at least 400 barrels and at most 1,500 sacks to be transported, which of the following is a constraint set of the linear programming problem to minimize cost z = 8,000x + 12,000y?",
    "options": [
     "6x + 9y ≥ 80; 5x + 8y ≤ 150; x ≥ 0, y ≥ 0",
     "6x + 9y ≤ 80; 5x + 8y ≥ 150; x ≥ 0, y ≥ 0",
     "3x + 5y ≤ 40; 9x + 16y ≥ 30; x ≥ 0, y ≥ 0",
     "3x + 5y ≥ 40; 9x + 16y ≤ 30; x ≥ 0, y ≥ 0"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Barrels: 30x+45y≥400 → 6x+9y≥80. Sacks: 50x+80y≤1500 → 5x+8y≤150.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A college graduate plans to deposit Birr 2000 each year starting from the first day of the year into a saving account that pays 8% interest compounded annually. How much will he/she have just after the first day of the third year?",
    "options": [
     "4492.2",
     "6332.8",
     "6492.8",
     "7012.2"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). 2000(1.08)²+2000(1.08)+2000 = 2332.8+2160+2000 = 6492.8 Birr.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. common entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/264ab9c1/Grade-12-Mathematics_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is true about the Range and Interquartile Range of a given data?",
    "options": [
     "Both are measures of the variability of each item in the data.",
     "Both are measures of variation of the data.",
     "Both are affected by extreme values in the data.",
     "Both are considering only the middle 50% of the data."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Both measure dispersion; only range is affected by extremes, only IQR uses middle 50%.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016-natural",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following numbers is the coefficient of x⁶y⁴ in the expansion of (x + y)¹⁰?",
    "options": [
     "240",
     "1260",
     "210",
     "4860"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Coefficient = C(10,6)=210.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016-natural",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The altitude of a frustum of a regular square pyramid is 9 cm. What is the volume of the frustum if the side length of the upper base is 6 cm and the side length of the lower base is 10 cm?",
    "options": [
     "196 cm³",
     "324 cm³",
     "588 cm³",
     "108 cm³"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). V=(1/3)(9)(36+100+√3600)=3(196)=588 cm³.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016-natural",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A sector of a circle of diameter 8 cm is formed by a central angle of 45°. What is the area of the sector?",
    "options": [
     "(2π+8) cm²",
     "2π cm²",
     "π cm²",
     "8π cm²"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). r=4; area=(45/360)π(16)=2π cm².",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016-natural",
    "year": "2016 E.C.",
    "topic": "Grade 9 Maths Unit 5 Introduction to Trigonometry"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is the polynomial division theorem?",
    "options": [
     "If f is a non-constant polynomial and c is a real number, then x - c is a factor of f(x) if and only if f(c) = 0.",
     "If f(x) and d(x) are polynomials such that d(x) ≠ 0 and degree(d(x)) ≤ degree(f(x)), then there exist unique polynomials q(x) and r(x) such that f(x) = d(x)q(x)+r(x), where r(x) = 0 or degree(r(x)) < degree(d(x)).",
     "If f is a non-constant polynomial and c is a real number, then the remainder when f(x) divided by x - c is f(c).",
     "Let f be a non-constant polynomial with integer coefficients. If the rational number c/d in its lowest terms is a root of f, then c is a factor of the constant term of f and d is a factor of the leading coefficient."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). B is division algorithm; A factor theorem, C remainder theorem, D rational root theorem.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016-natural",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is a discrete variable?",
    "options": [
     "The temperature of an object.",
     "The speed of a moving object.",
     "Profit earned by a company.",
     "Number of road accidents in Ethiopia."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Number of accidents is countable; temperature, speed and profit are continuous.",
    "source": "Temari.et — Grade 12 Mathematics 2013 E.C. entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2013",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The frequency distribution table of grouped data X is: classes 10–14, 15–19, 20–24, 25–29 with frequencies 2, 3, 5, 4. Which one of the following is true about this data?",
    "options": [
     "The upper class boundary of the 3rd class is 24",
     "The class mark of the 2nd class is 17",
     "The class mid-point of the 3rd class is 22.5",
     "The lower class limit of the 4th class is 24.5"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Class mark of 15–19 is (15+19)/2=17. Others confuse limits/boundaries/midpoints.",
    "source": "Temari.et — Grade 12 Mathematics 2013 E.C. entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2013",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the range of the function f given by f(x) = |x - 1/2| + 3?",
    "options": [
     "[3, ∞)",
     "[1/2, ∞)",
     "[-1/2, ∞)",
     "[-3, ∞)"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). |x-1/2|≥0 so f(x)≥3, and 3 is attained.",
    "source": "Temari.et — Grade 12 Mathematics 2013 E.C. entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2013",
    "year": "2013 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let A and B be two sets and f be a function from A into B (f: A → B). In order to say f is an onto function which one of the following conditions should be fulfilled?",
    "options": [
     "If each element x in A is the pre-image of at least one element y in B under f, then f is onto function.",
     "If any two elements in B are the images of exactly one element of A, then f is onto function.",
     "If you can find two distinct elements in A that are the pre-image of exactly one element of B, then f cannot be onto function.",
     "If you can find an element y in B that is not an image of any one of the elements of A, then f is not onto function."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Onto means every y in B has a pre-image; D states exactly the failure condition. Note D phrases the negation, as printed.",
    "source": "Temari.et — Grade 12 Mathematics 2013 E.C. entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2013",
    "year": "2013 E.C.",
    "topic": "Grade 10 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For a given ellipse, what do you call the ratio of the distance between the two foci to the length of the major axis?",
    "options": [
     "Eccentricity",
     "Latus rectum",
     "Directrix",
     "Length of minor axis"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Eccentricity e=c/a, ratio of focal distance 2c to major axis 2a.",
    "source": "Temari.et — Grade 12 Mathematics 2013 E.C. entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2013",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one is the standard form of the equation of the parabola with vertex (-2, 3) and focus (2, 3)?",
    "options": [
     "(x + 2)² = 16(y - 3)",
     "(x + 2)² = -16(y - 3)",
     "(y - 3)² = 16(x + 2)",
     "(y - 3)² = -16(x + 2)"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). p=4, horizontal axis: (y-3)²=4p(x+2)=16(x+2).",
    "source": "Temari.et — Grade 12 Mathematics 2013 E.C. entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2013",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following function is NOT a power function?",
    "options": [
     "f(x) = x^(-3/5)",
     "f(x) = √2 x^(3/2)",
     "f(x) = πx^5",
     "f(x) = (√3)^x"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). A power function is k·x^a with x in the base; in D x is in the exponent, so it is exponential.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-natural",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let f(x) = (1 - 2x)^(1/2). Then what is the values of f'(x)?",
    "options": [
     "1/√(1 - 2x)",
     "(-1/2)√(1 - 2x)",
     "(1/2)√(1 - 2x)",
     "-1/√(1 - 2x)"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Chain rule: (1/2)(1-2x)^(-1/2)·(-2) = -1/√(1-2x).",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-natural",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statement describes the difference between scalar and vector quantities?",
    "options": [
     "Physical quantities that only have direction are scalars, while that have only magnitude are vectors.",
     "Physical quantities that only have magnitude are scalars, while that have both magnitude and direction are vectors.",
     "Physical quantities that only have magnitude are vectors, while that have both magnitude and direction are scalars.",
     "Physical quantities that only have direction are vectors, while that have both magnitude and direction are scalars."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Scalars have magnitude only; vectors have magnitude and direction.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-natural",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the following data: 1, 3, 7, 9, 11, 13, 18, 28. Then the coefficient of mean deviation about the median is equal to:",
    "options": [
     "1/4",
     "8/5",
     "5/8",
     "1/2"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Median 10; absolute deviations sum to 50, mean deviation 50/8=6.25; coefficient 6.25/10=5/8.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-natural",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is an irrational number?",
    "options": [
     "3.4000",
     "√0.04",
     "1.16222...",
     "√29"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). √29 is not a perfect-square root; the others are terminating/repeating decimals or √0.04=0.2.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-natural",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements defines favorable outcomes in a random experiment?",
    "options": [
     "The outcomes that insure the occurrence of a particular result.",
     "The outcomes containing all sample elements.",
     "The outcomes containing only one sample element.",
     "The outcomes that have equal chance of being chosen."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Favourable outcomes are those whose occurrence gives the event in question.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. natural stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-natural",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "After rationalizing the denominator of 5/(3√3 - 2√2), the denominator is equal to ______.",
    "options": [
     "35",
     "5(3√3-2√2)/19",
     "19",
     "5(3√3+2√2)/19"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Multiply top and bottom by 3√3+2√2: denominator (3√3)²-(2√2)²=27-8=19. B and D are whole-fraction values, not the denominator.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-4",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The solution set of the equation 5|2x-1| - 3|4x+5| = 2 is equal to:",
    "options": [
     "{6/11}",
     "{-11, -9, -6/11}",
     "{}",
     "{-9, -6/11}"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Checking the three sign intervals gives x=-9 and x=-6/11; both satisfy the original equation.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-4",
    "year": "2017 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In a survey of 600 students, 250 drink tea, 225 drink coffee, 75 drink both. How many drink neither?",
    "options": [
     "400",
     "550",
     "200",
     "125"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Tea or coffee: 250+225-75=400; neither: 600-400=200.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-4",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given relation R = {(x,y): y > x-2, y > -x-2, y ≤ 4}. Which is the domain and range of R respectively?",
    "options": [
     "(-6,6) and (-2,4]",
     "(-2,4] and (-6,6)",
     "[-6,6] and (-2,4)",
     "(-2,4) and (-6,6)"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Region is above the V with vertex (0,-2) and at/below y=4; at y=4, -6<x<6, and -2<y≤4.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-4",
    "year": "2017 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "ΔABC and ΔDEF are similar. Area of ΔABC = 12 m². DE is twice AB. Area of ΔDEF?",
    "options": [
     "6 m²",
     "48 m²",
     "36 m²",
     "24 m²"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Areas of similar figures scale by the square of the side ratio: 2²×12=48 m².",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-4",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Vector AB has initial A(2,-1) and terminal B(-4,7). Which is a unit vector in same direction?",
    "options": [
     "-(3/5)i + (4/5)j",
     "(3/5)i - (4/5)j",
     "-(3/50)i - (4/50)j",
     "(3/50)i + (4/50)j"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). AB=(-6,8), |AB|=10, so unit vector is (-3/5, 4/5).",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-4",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In the set of natural numbers, which one of the following defines a prime number?",
    "options": [
     "An odd number that has more than two different divisors.",
     "A number that has exactly three different factors.",
     "A number that has no positive divisors other than 1 and itself.",
     "A number that has exactly one divisor."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). A prime has exactly the two positive divisors 1 and itself.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-3",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If the GCF(a,169) = 13 and LCM(a,169) = 338, what is the value of a?",
    "options": [
     "26",
     "394",
     "52",
     "20"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). GCF×LCM=a×169, so a=13×338/169=26.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-3",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If a = 5 + 2√6 and b = 1/a, then which one of the following is the value of a² + b²?",
    "options": [
     "98 - 40√6",
     "98",
     "1",
     "40√6"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). b=5-2√6, a+b=10 and ab=1, so a²+b²=100-2=98.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-3",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "After rationalizing the denominator of the expression (3√2 + √3)/(3√2 - 2√3), what will be the simplified expression?",
    "options": [
     "(14+3√6)/2",
     "(24+8√6)/6",
     "(8+3√6)/2",
     "(8-3√6)/2"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Multiply by (3√2+2√3)/(3√2+2√3): (24+9√6)/6=(8+3√6)/2.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-3",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The solution set of the equation |7 - (x+2)| + |3x-3| = 0 is equal to:",
    "options": [
     "{-1,2}",
     "{}",
     "{-7/4, 1/2}",
     "{1/2, 7/4}"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Both terms must be zero: x=5 and x=1 at once, impossible, so the set is empty.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-3",
    "year": "2017 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let A, B and C be three sets: A = {natural numbers less than 5}, B = {x: x∈ℕ and x is a factor of 6}, C = {3,4,5,6}. Which of the following is true?",
    "options": [
     "A∩B = A",
     "A∪(B∩C) = B",
     "A∪B = B",
     "A∩(B∪C) = A"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). A={1,2,3,4}, B={1,2,3,6}, B∪C={1,2,3,4,5,6}; intersecting with A gives A.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-3",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let f(x) be a polynomial of degree at least 1, g(x) be a non-zero polynomial and c ∈ R. Which of the following states the Factor Theorem?",
    "options": [
     "f(c) = 0 if and only if x - c is a factor of f(x).",
     "For distinct real numbers a and b, if f(a)f(b) < 0, then f(x) has at least one zero between a and b.",
     "There exist polynomials q(x) and r(x) such that f(x) = g(x)q(x) + r(x).",
     "If f(x) is divided by x - c, then the remainder is f(c)."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). A is the Factor Theorem; D is the Remainder Theorem and C the division algorithm.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let A = {1,2} and B = {1,3} be sets. Then which one of the following Cartesian products is correct?",
    "options": [
     "B×A = {(1,1),(3,1),(1,2),(3,2),(2,3)}.",
     "B×B = {(1,1),(1,3),(3,3),(2,3)}.",
     "A×B = {(1,1),(1,3),(2,1),(2,3),(3,2)}.",
     "A×A = {(1,1),(2,2),(2,1),(1,2)}."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). A×A has exactly the four pairs with both entries in {1,2}; the others contain an impossible pair.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the matrix [[2, -3, 1], [0, -1, π], [3, 1, 4]]. What is the cofactor of entry π?",
    "options": [
     "7",
     "-11",
     "-11π",
     "-7π"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). π is at row 2, column 3: cofactor = -det[[2,-3],[3,1]] = -(2+9) = -11.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When converting the recurring decimal 0.25̅ (0.252525...) into a fraction using convergent geometric series, then what are the first term and the common ratio respectively?",
    "options": [
     "0.25 and 0.01",
     "25 and 0.01",
     "0.25 and 0.1",
     "2.5 and 0.1"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). 0.2525... = 0.25 + 0.0025 + ..., first term 0.25, ratio 0.01.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What are the maximum and minimum values respectively of z = 3x + y subject to constraints 3x + 2y ≤ 20, 2x - y ≥ 4, x ≥ 0, y ≥ 0?",
    "options": [
     "20 and 6",
     "40 and 6",
     "16 and 6",
     "18 and 8"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Feasible vertices (2,0), (20/3,0), (4,4) give z=6, 20, 16; maximum 20, minimum 6.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the domain of the function f(x) = √(3 - x²)?",
    "options": [
     "[√3, ∞)",
     "[−√3, √3]",
     "[-3, 3]",
     "(-∞, √3] ∪ [√3, ∞)"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Need 3-x²≥0, i.e. x²≤3, so -√3≤x≤√3.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If x < 0, then, the simplest form of f(x) = (4x + 10|x|)/(2x) is equal to:",
    "options": [
     "3",
     "7",
     "-3",
     "-7"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). For x<0, |x|=-x, so (4x-10x)/(2x)=-3.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 2 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following intervals is the solution set of the inequality |2 - x| < 8?",
    "options": [
     "(-10,6)",
     "(-6,10)",
     "(-8,8)",
     "(-6,12)"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). -8<2-x<8 gives -10<-x<6, and reversing signs gives -6<x<10.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 2 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is false about the relation R = {(x,y) | x,y ∈ R, y ≤ -x² + 4 and y ≥ 2x - 4}?",
    "options": [
     "Domain of R is [-4,2]",
     "Range of R is [-12,4]",
     "p(2,1) is a point on the graph of R⁻¹",
     "Range of R⁻¹ [-4,4]"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Curves meet at x=-4 and x=2, so domain is [-4,2] and range of R⁻¹ equals that domain, not [-4,4]; D is false as printed.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 2 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is equal to f(x) = √((x - 1)²), for every x ∈ R?",
    "options": [
     "g(x) = x + 1",
     "g(x) = x - 1",
     "g(x) = |x - 1|",
     "g(x) = |x| + 1"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). √(u²)=|u| for every real u, so f(x)=|x-1|.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 2 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The domain and range of the function f(x) = 2x^(2/3) are respectively",
    "options": [
     "R and R",
     "[0,∞) and R",
     "R and [0,∞)",
     "[0,∞) and [0,∞)"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). x^(2/3)=(∛x)² is defined for all reals and is never negative.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 2 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following defines prime number?",
    "options": [
     "It is a natural number that has an odd number of factors",
     "It is an odd natural number that has only two factors",
     "It is a natural number that has exactly two distinct factors",
     "It is a natural number where one of its factors is 3"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Exactly two distinct factors, 1 and itself; B wrongly excludes the even prime 2.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-1",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The GCF of two numbers is 9 and their LCM is 54. If one of the numbers is 18. What is the other number?",
    "options": [
     "36",
     "54",
     "27",
     "72"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Other number = 9×54/18 = 27.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-1",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If x = 0.424424442... and y = 0.242242224... then the fraction form of x + y is equal to",
    "options": [
     "6/10",
     "3/4",
     "2/3",
     "4/5"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Digits pair to 6 at every place, so x+y=0.666...=2/3.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-1",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For any real numbers a, b and c. Which one of the following is true?",
    "options": [
     "If a < b then a² < b²",
     "If a < b then ac < bc",
     "If a² < b² then b < a",
     "If a < b and b < c then c > a"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). D is transitivity of order; A and B fail for negative numbers.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-1",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The simplified form of (6√20 - 3√45) / (3√75) is equal to",
    "options": [
     "√15/15",
     "√5",
     "5",
     "1/5"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Numerator 12√5-9√5=3√5, denominator 15√3; ratio = √15/15.",
    "source": "Temari.et — Grade 12 Mathematics 2017 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2017-version-1",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the data: 11, 13, 15, 17, 19, 21. Which one of the following is the mean deviation from the mean?",
    "options": [
     "4",
     "3.5",
     "4.5",
     "3"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Mean 16; absolute deviations 5,3,1,1,3,5 sum to 18; 18/6=3.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the greatest integer function defined by f(x) = [x - 1]. Which of the following sets is the domain of f?",
    "options": [
     "The set of rational numbers.",
     "The set of integers.",
     "The set of real numbers.",
     "The set of natural numbers."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). The greatest-integer function is defined for every real input.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018",
    "year": "2018 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following relations is a function?",
    "options": [
     "R = {(x,y): x,y ∈ R and y² = x}",
     "R = {(x,y): x,y ∈ R and |y| = x}",
     "R = {(x,y): x,y ∈ R and y = x²}",
     "R = {(x,y): x,y ∈ R and y⁴ = x}"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Only y=x² gives exactly one y for each x; the others give two y-values for positive x.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018",
    "year": "2018 E.C.",
    "topic": "Grade 10 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is a source of cash loan?",
    "options": [
     "Non-government organization to alleviate public problems.",
     "Investors involved in home construction for a community.",
     "Group of investors committed to drilling out underground water.",
     "A money line group investing in health improvement sectors."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). As keyed by the source: NGOs providing micro-credit/cash loans to alleviate public problems.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the average rate of change of y = f(x) with respect to x on the interval [a,b]?",
    "options": [
     "(f(b)+f(a))/2",
     "(b-a)/(f(b)-f(a))",
     "(f(b)-f(a))/2",
     "(f(b)-f(a))/(b-a)"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Average rate of change is change in f divided by change in x.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the area (in square unit) of the region bounded by y=0 and the graph of f(x)=4-x² on the interval [-2,2]?",
    "options": [
     "2/3",
     "22/3",
     "8",
     "32/3"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). ∫ from -2 to 2 of (4-x²) dx = 32/3.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 2 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let f be defined on [a, b]. Then which of the following is NOT true?",
    "options": [
     "∫ₐᵇ f(x)dx = ∫ₐᶜ f(x)dx - ∫ᶜᵇ f(x)dx for any c in (a,b)",
     "∫ᶜᶜ f(x)dx = 0 for any c in (a,b)",
     "∫ₐᵇ f(x)dx = -∫ᵇₐ f(x)dx",
     "∫ₐᵇ k f(x)dx = k ∫ₐᵇ f(x)dx for any constant k"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Splitting an interval adds the parts: ∫ₐᵇ = ∫ₐᶜ + ∫ᶜᵇ, so the minus sign in A is wrong.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 2 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The sides of an equilateral triangle are increasing at the rate of 2 cm/sec. The rate at which the area increases when side is 10 cm is:",
    "options": [
     "10 cm²/sec",
     "√3 cm²/sec",
     "10√3 cm²/sec",
     "10/3 cm²/sec"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). A=(√3/4)s², dA/dt=(√3/2)s·ds/dt=(√3/2)(10)(2)=10√3 cm²/sec.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 2 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A balloon which always remains spherical is being inflated by pumping in 10 cm³ of gas per second. What is the rate at which the radius is increasing when the radius is 15 cm?",
    "options": [
     "1/(30π) cm/sec",
     "1/(90π) cm/sec",
     "1/π cm/sec",
     "1/(9π) cm/sec"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). dV/dt=4πr² dr/dt, so 10=4π(225)dr/dt and dr/dt=1/(90π) cm/sec.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 2 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose Target Population N = 54000 vouchers and sample size n = 6000; following the systematic sampling approach if 4th unit is selected as the first unit in the sample then the next unit selected in the sample would be:",
    "options": [
     "8th",
     "10th",
     "12th",
     "13th"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Interval k=54000/6000=9; next unit is 4+9=13th.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 2 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statement defines an arithmetic progression?",
    "options": [
     "It is a sequence in which the ratio between consecutive terms is a positive constant.",
     "It is a sequence in which the difference between consecutive terms is a non-zero constant.",
     "It is a sequence in which the difference between consecutive terms is a constant.",
     "It is a sequence in which the ratio between consecutive terms is a non-zero constant."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Common difference is constant and may be zero, so B is too narrow.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-3",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The simplified form of the expression (√32 + √48) / (√8 + √12) is equal to:",
    "options": [
     "√2",
     "4",
     "1",
     "2"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Numerator 4(√2+√3), denominator 2(√2+√3); ratio 2.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-3",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following pairs of numbers are irrational numbers between 11 and 13?",
    "options": [
     "√120 and √168",
     "3+√81 and 2√37",
     "2+√112 and 3√17",
     "√125 and √175"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 2+√112≈12.58 and 3√17≈12.37, both irrational and between 11 and 13; each other pair has a member outside or rational.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-3",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If a polynomial function f(x)=x³+ax²+bx+3 is divided by x+2 the remainder is 15 and x-1 is a factor of f(x), then what are the values of a and b respectively?",
    "options": [
     "-6,2",
     "6,2",
     "2,6",
     "2,-6"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). f(1)=0 gives a+b=-4; f(-2)=15 gives 2a-b=10; solving, a=2, b=-6.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-3",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following ordered pairs gives the coordinates of the point that divides a line segment with endpoints A(-1,5) and B(5,2) in the ratio 1:2?",
    "options": [
     "(3,3)",
     "(-3,-3)",
     "(-4,-1)",
     "(1,4)"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Section formula: ((5+2(-1))/3, (2+2(5))/3) = (1,4).",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-3",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given sets A = {x: x²-12x+20=0} and B = {x: x²+5x-14=0}, then relative complement of A with respect to B (B\\A) is:",
    "options": [
     "{-7}",
     "{10}",
     "{-7,10}",
     "{-10,7}"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). A={2,10}, B={-7,2}; elements of B not in A: {-7}.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 3 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-3",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statement is true about the set of integers?",
    "options": [
     "Integers only include positive numbers and Zero.",
     "Every integer is rational number",
     "The set of integers included irrational numbers",
     "Every integer is also a whole number"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Every integer z equals z/1, a rational number; negative integers are not whole numbers.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-4",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following number is an irrational number?",
    "options": [
     "π",
     "-7",
     "0.222...",
     "√25"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). π is irrational; -7, 0.222...=2/9 and √25=5 are rational.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-4",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A gardener wants to build a square flower bed with an area of 45 square feet. Between which two whole numbers on a tape measure will side length fall?",
    "options": [
     "8 and 9",
     "5 and 6",
     "6 and 7",
     "7 and 8"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Side √45; 6²=36<45<49=7², so between 6 and 7.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-4",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following square roots represent a rational number?",
    "options": [
     "√0.25",
     "√10",
     "√0.1",
     "√2"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). √0.25=0.5, rational; the others are irrational.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-4",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student solves a system of linear equations in two variables and finds x = 4. Then he concludes that the solution to the system is 4. Which evaluation is correct?",
    "options": [
     "The conclusion is correct only if the system has no solution",
     "The conclusion is correct because x is independent variable",
     "The conclusion is correct if the student used substitution method.",
     "The conclusion is incorrect because the solution must be in ordered pair form."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). A two-variable system's solution is an ordered pair (x,y), not x alone.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-4",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the solution set for |x² - 5| = 4?",
    "options": [
     "{-3,-1,1,3}",
     "{-3,-2,1,3}",
     "{-1,1}",
     "{-1,1}"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). x²-5=4 gives x=±3; x²-5=-4 gives x=±1. Note options C and D are printed identically in the source (both incorrect).",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 4 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-4",
    "year": "2018 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which term of the following arithmetic sequence -6, 1, 8, 15, ... is 414?",
    "options": [
     "31",
     "62",
     "61",
     "32"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 414=-6+(n-1)7 gives n-1=60, n=61.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 5 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-5",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following Geometric sequence is divergent?",
    "options": [
     "a_n = (-1)^(2n+1)(3/7)^n",
     "a_n = (-3/5)^(2n+1)",
     "a_n = (1/10)(5/2)^n",
     "a_n = 2/5^n"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Only C has ratio magnitude 5/2>1, so its terms grow without bound.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 5 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-5",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "An auditorium has 30 seats in first row, 34 in second, 38 in third. If pattern continues, total seating capacity with 20 rows?",
    "options": [
     "106",
     "3880",
     "580",
     "1360"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Arithmetic series: S20=10[2(30)+19(4)]=1360.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 5 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-5",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A manufacturer wants to design an open box with square base and surface area 75 square units. What height gives maximum volume?",
    "options": [
     "5 units",
     "2.5 units",
     "7.5 units",
     "15 units"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). With base side x, V=(75x-x³)/4, maximum at x=5; then h=(75-25)/20=2.5.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 5 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-5",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is area of region enclosed between f(x)=x²-4 over [1,5]?",
    "options": [
     "5/3",
     "65/3",
     "16/3",
     "86/3"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Area = ∫₁²(4-x²)dx + ∫₂⁵(x²-4)dx = 5/3 + 27 = 86/3 (area between curve and x-axis, as keyed).",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 5 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-5",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is true about the relation between the set of integers (Z), positive rational numbers (Q⁺) and rational numbers (Q)?",
    "options": [
     "Z ⊆ Q⁺",
     "Z ∩ Q⁺ = Q⁺",
     "Q⁺ ∪ Z ⊆ Q",
     "Z = Q⁺"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Both Z and Q⁺ are subsets of Q, so their union is too.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 6 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-6",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is true?",
    "options": [
     "the set of irrational numbers are closed under multiplication",
     "the sum of two irrational numbers is always irrational",
     "the product of two irrational numbers is rational",
     "the set of rational numbers is closed under addition and multiplication"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Rationals are closed under addition and multiplication; √2·√2=2 and √2+(-√2)=0 disprove A and B, √2·√3=√6 disproves C.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 6 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-6",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If the system { x + by = 10, ax + 2y = 20 } has infinite solutions, then values of a and b respectively?",
    "options": [
     "2 and 1",
     "-1 and 2",
     "1 and 2",
     "1 and 1"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Equations must be proportional: 1/a=b/2=10/20=1/2, so a=2, b=1.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 6 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-6",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The sum of two numbers is 75, two-third of larger number is 10 more than the smaller. What are the numbers?",
    "options": [
     "30 and 45",
     "35 and 40",
     "24 and 51",
     "25 and 50"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Larger L, smaller 75-L: (2/3)L=85-L gives L=51, smaller 24.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 6 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-6",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the solution set of 1 - 2|x+2| = 6?",
    "options": [
     "{}",
     "{1/2,9/2}",
     "{5,9}",
     "{-4}"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). It would need |x+2|=-5/2, impossible.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 6 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-6",
    "year": "2018 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The solution set of |5 - 3x| + 9 > 17 is:",
    "options": [
     "(-∞, -1] ∪ [13/3, ∞)",
     "(-∞, 13/3) ∪ (-1, ∞)",
     "(-1, ∞)",
     "(-∞, -1) ∪ (13/3, ∞)"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). |5-3x|>8 gives 5-3x>8 (x<-1) or 5-3x<-8 (x>13/3), endpoints excluded.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 6 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-6",
    "year": "2018 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the solution set of √(5^(x²)) = 25^x?",
    "options": [
     "∅",
     "{0}",
     "{√2}",
     "{0,4}"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Left side is 5^(x²/2), right side 5^(2x); x²/2=2x gives x=0 or x=4.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-social",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In an experiment of rolling a die, what is the probability of getting 1 or 5?",
    "options": [
     "1/6",
     "1/3",
     "2/3",
     "1/4"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 2 favourable outcomes out of 6: 2/6=1/3.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-social",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following pairs of lines are perpendicular to each other?",
    "options": [
     "l₁: y=2x-1 and l₂: y=(1/2)x+1",
     "l₁: y=1 and l₂: y=-2",
     "l₁: y=3x+1 and l₂: y=-3x+4",
     "l₁: x=3 and l₂: y=1"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Vertical line x=3 meets horizontal line y=1 at right angle; slope products in A and C are 1 and -9, not -1.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-social",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose that a person has 4 jackets and 5 trousers. In how many different ways can the person dress?",
    "options": [
     "20",
     "16",
     "9",
     "25"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Counting principle: 4×5=20.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-social",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the following grouped data as shown in the table below. Which one of the following is the variance of the above data? Value Frequency 1-5 4, 6-10 5, 11-15 6, 16-20 5",
    "options": [
     "60",
     "29.5",
     "59",
     "28.5"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Midpoints 3,8,13,18, mean 11; weighted squared deviations sum to 570; variance 570/20=28.5.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-social",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements defines a prime number?",
    "options": [
     "It is a natural number that is a product of two distinct numbers.",
     "It is a natural number that has more than two factors.",
     "It is a natural number that is a factor of all numbers.",
     "It is a natural number that has exactly two distinct factors."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Exactly two distinct factors: 1 and itself.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-social",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the simplified form of √98 - √18?",
    "options": [
     "√80",
     "3√2",
     "√32",
     "it is impossible to subtract"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 7√2-3√2=4√2=√32.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-1",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "After rationalizing the expression 3/(3√3 - 2√2), the denominator is equal to",
    "options": [
     "19",
     "57",
     "3(3√3 - 2√2)/19",
     "3(3√3 + 2√2)/19"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Denominator becomes (3√3)²-(2√2)²=27-8=19; D is the whole rationalized fraction.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-1",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The solution set of the system {3x - y = 5, 3y + 15 = 9x} is",
    "options": [
     "{(0,-5),(1,-2),(2,-1),...}",
     "R",
     "∅",
     "{(t,3t-5): t∈R}"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Both equations give y=3x-5, the same line, so all points (t,3t-5).",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-1",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The solution set of |2x+1| = x-7 is",
    "options": [
     "{-8,-2}",
     "{-8,2}",
     "{8,2}",
     "{}"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Candidates x=-8 and x=2 both make x-7 negative, so neither works; empty set.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-1",
    "year": "2018 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose N is the set of natural numbers and A = {1,2,{3}}, then which of the following is true?",
    "options": [
     "{3} ⊆ A",
     "N ∪ A = N",
     "A\\{3} = A",
     "A ⊆ N"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 3 itself is not an element of A (the element is {3}), so removing 3 changes nothing.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-1",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let U be universal set and A, B ⊆ U, such that n(U)=16, n(A)=7, n(B)=9 and n(A∪B)=13, then which one is n(A' ∪ B')?",
    "options": [
     "3",
     "13",
     "14",
     "16"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). n(A∩B)=7+9-13=3; A'∪B'=(A∩B)', so 16-3=13.",
    "source": "Temari.et — Grade 12 Mathematics 2018 E.C. version 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2018-version-1",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If f(x) = √(x + 2)/(x + 2) and g(x) = 1/x - 2 then what is the value of f(g(x)) for all x > 0?",
    "options": [
     "√x - 2",
     "√x + 2",
     "√x",
     "1/√x"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). g(x)+2=1/x, so f(g(x))=√(1/x)/(1/x)=√x for x>0.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. both streams (version 1) entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015",
    "year": "2015 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is Not the property of f(x) = x^(2/5)?",
    "options": [
     "f(xy) = f(x)f(y)",
     "decreasing on (-∞,0]",
     "the range is real number",
     "the graph is symmetric with respect to the y-axis"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). x^(2/5)=(fifth root of x)² is never negative; range is [0,∞), not all reals. The other three hold.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. both streams (version 1) entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015",
    "year": "2015 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following function is one to one correspondence function from A = [0,1] to B = [2,3]?",
    "options": [
     "f(x)=x+2",
     "f(x)=2x+2",
     "f(x)=x+3",
     "f(x)=2x+1"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). f(x)=x+2 maps [0,1] bijectively onto [2,3].",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. both streams (version 1) entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose f(x) = Q(x)/(x(x² - 1)) where Q(x) is a quadratic function. Which one of the following is necessarily true about the graph f?",
    "options": [
     "x=0, x=1 and x=-1 are vertical asymptote of the graph f",
     "The graph of f does not intersect with its horizontal asymptote.",
     "The vertical asymptote of the graph of f is only x=-1, if Q(x)=x²-x",
     "The vertical asymptote of the graph of f is only x=1, if Q(x)=2x²"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). If Q(x)=x(x-1), factors x and x-1 cancel (holes), leaving only asymptote x=-1. In D, f=2x/(x²-1) has asymptotes x=±1.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. both streams (version 1) entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given line 4y = 3x + 24 and another line ℓ parallel to this line at a distance of 4 units from it. A possible equation for ℓ is",
    "options": [
     "y = (3/4)x",
     "y = (3/4)x + 1",
     "y = (3/4)x + 6",
     "y = (3/4)x - 6"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Lines 3x-4y+24=0 and 3x-4y+C=0 are 4 apart when |C-24|=20; C=4 gives y=(3/4)x+1.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. both streams (version 1) entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose an eccentricity of the hyperbola x²/a² - y²/b² = 1 is reciprocal to that of the eccentricity of the ellipse x² + 4y² = 4 if the hyperbola passes through a focus of the ellipse, what is the equation of the hyperbola?",
    "options": [
     "x² - 2y² = 2",
     "x² - 3y² = 3",
     "x² - y² = 1",
     "2x² - y² = 2"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Ellipse x²/4+y²=1 has e=√3/2, foci (±√3,0); hyperbola through a focus has a²=3, e=2/√3, c=2, b²=1, so x²/3-y²=1.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. both streams (version 1) entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A 20m high building casts a shadow of 4m, at the same time a 35m tree casts a shadow of x m. What is the value of x?",
    "options": [
     "8m",
     "11m",
     "7m",
     "15m"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Similar triangles: 20/4=35/x, so x=7 m.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-natural",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A car started moving 9km to the East then moved 4 km to the North and then 12km towards West to reach its destination. How far the car it travelled from its starting point?",
    "options": [
     "25km",
     "12km",
     "4km",
     "5km"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Net displacement (-3,4) km, distance 5 km (distance from start, as keyed).",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-natural",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When the polynomial P(x) = 3x⁶ + 5x⁴ - 7x³ + 2kx² + 3 is divided by (x + 1), the remainder is 4. What is the value of k?",
    "options": [
     "-5",
     "-7",
     "3",
     "6"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). P(-1)=3+5+7+2k+3=18+2k=4, so k=-7.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-natural",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statement is true about f(x) = x² - 6x + 10?",
    "options": [
     "f(x) ≥ 2 for all x in the domain of f.",
     "The line x = 1 is the axis of symmetry of the graph of f.",
     "The graph of f opens downward.",
     "The vertex of the graph of f is (3, 1)."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). f(x)=(x-3)²+1, vertex (3,1), minimum value 1.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-natural",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the area of a regular hexagon inscribed in a circle of radius 6cm?",
    "options": [
     "48√3 cm²",
     "54√3 cm²",
     "48 cm²",
     "36√3 cm²"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Six equilateral triangles of side 6: 6×(√3/4)(36)=54√3 cm².",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-natural",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following defines a prime number?",
    "options": [
     "It is a number that has more than two positive factors.",
     "It is a number whose only factor is 1.",
     "It is a number that has only two positive factors.",
     "It is a number whose only factor is itself."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Exactly two positive factors, 1 and itself.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-natural",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student took 5 Model Exams and scored 85, 88, 90 and 92 in four subjects namely English, Geography, Economics and History exams respectively. She did not know her score in Mathematics exam but she knew that her mean score in all five exams is 90. What is her score in Mathematics?",
    "options": [
     "95",
     "89",
     "90",
     "93"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Total needed 5×90=450; known sum 355; mathematics 95.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-social",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For a parallelogram ABCD the length of side AB is equal to the length of the side of a square with area 64 cm². If the length of side BC of parallelogram ABCD is 3 cm and m(∠ABC) = 120°, what is the area of ABCD?",
    "options": [
     "24√3 cm²",
     "64 cm²",
     "4√3 cm²",
     "12√3 cm²"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). AB=8 cm; area=AB·BC·sin120°=8·3·(√3/2)=12√3 cm².",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-social",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If a regular polygon circumscribes a circle and the sides of the polygon touches the circle at exactly seven points, what is the maximum number of lines of symmetry of the polygon?",
    "options": [
     "Eight",
     "Seven",
     "Six",
     "Five"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Seven tangent sides means a regular heptagon, with 7 lines of symmetry.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-social",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is true about a function f defined by f(x) = √(1/(5x-7))?",
    "options": [
     "Domain of f is {x ∈ R | x ≥ 7}.",
     "Range of f is {f(x) ∈ R | f(x) ≥ 1}.",
     "Range of f is {f(x) ∈ R | f(x) > 0}.",
     "Domain of f is {x ∈ R | x ≥ 7/5}."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Need 5x-7>0 (x>7/5, endpoint excluded, so D is false); values are all positive numbers.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-social",
    "year": "2015 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let M = {∅, {1/2}}. Which one of the following is the power set of M?",
    "options": [
     "{∅, {{1/2}}, ∅, {{1/2}}}",
     "{∅, {∅}, {1/2}, {∅, {1/2}}}",
     "{∅, {{1/2}}, {1/2}}",
     "{∅, {∅}, {{1/2}}, {∅, {1/2}}}"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Subsets of M: ∅, {∅}, {{1/2}} and M itself.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-social",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is the solution set of the equation (343^(3x-2))^(1/4) = (1/49)^(x-1)?",
    "options": [
     "{5/11}",
     "{7/34}",
     "{7/17}",
     "{14/17}"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). As powers of 7: 3(3x-2)/4=-2(x-1), so 9x-6=-8x+8 and x=14/17.",
    "source": "Temari.et — Grade 12 Mathematics 2015 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2015-social",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the locus all points in the plane in which the sum of the distances from two fixed points is constant?",
    "options": [
     "Hyperbola",
     "Parabola",
     "Ellipse",
     "Circle"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Constant sum of distances to two foci defines an ellipse.",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The radian measure of an angle of 120° is equal to:",
    "options": [
     "2π/3",
     "4π/3",
     "π/2",
     "π/4"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). 120×π/180=2π/3 radians.",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014",
    "year": "2014 E.C.",
    "topic": "Grade 10 Maths Unit 4 Trigonometric Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the surface area of a sphere with radius 6 cm?",
    "options": [
     "24π cm²",
     "36π cm²",
     "48π cm²",
     "144π cm²"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). 4πr²=4π(36)=144π cm².",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the measure of an exterior angle of a 10 sided regular polygon?",
    "options": [
     "72°",
     "144°",
     "180°",
     "36°"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Exterior angles sum to 360°; each is 360/10=36°.",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If the volume of a right circular cone is 64π cm³ and the diameter of its base is 8 cm, what is the height of the cone?",
    "options": [
     "4cm",
     "12cm",
     "8cm",
     "3cm"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). r=4; 64π=(1/3)π(16)h gives h=12 cm.",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What are the quotient and remainder respectively, when 75 is divided by 20?",
    "options": [
     "3 and 15",
     "4 and 5",
     "15 and 3",
     "2 and 19"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). 75=3×20+15 with 0≤15<20.",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the polynomial function f(x) = ax⁴ - b, where a and b are real numbers. Which one of the following is true about f?",
    "options": [
     "The graph of f opens upward for any b > 0",
     "The graph of f opens upward for any a > 0",
     "The graph of f opens downward for any b ≤ 0",
     "The graph of f opens downward for any a ≤ 0"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Leading coefficient a decides direction; a>0 opens upward. D fails at a=0 (horizontal line).",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014-social",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A closed right circular cone has a base radius 2 cm and slant height 3√2 cm. What is the total surface area of the cone?",
    "options": [
     "2π(1+3√2) cm²",
     "2π(2+3√2) cm²",
     "6π/√4 cm²",
     "2π/√4 cm²"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Total area πr(r+l)=2π(2+3√2) cm².",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014-social",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The lower and upper bases of the frustum of a regular pyramid are equilateral triangles of side 3 cm long and 2 cm long respectively. If its slant height is 4 cm, then what is the lateral surface area of the frustum?",
    "options": [
     "30 cm²",
     "48 cm²",
     "72 cm²",
     "96 cm²"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Lateral area=(1/2)(perimeter sum)(slant height)=(1/2)(9+6)(4)=30 cm².",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014-social",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is true about the signum function, f(x) = sgn x?",
    "options": [
     "Its domain is the set of real numbers",
     "Its range is the set of real numbers",
     "Its domain is {-1, 0, 1}",
     "Its range is [0, ∞)"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). sgn is defined for all reals; its range is {-1,0,1}.",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014-social",
    "year": "2014 E.C.",
    "topic": "Grade 11 Maths Unit 1 Relations and Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is the equation of a circle with center (2, -1) and radius 3 units?",
    "options": [
     "x² + y² + 2x + 2y - 4 = 0",
     "x² + y² - 4x + 2y - 4 = 0",
     "x² + y² + 4x - 2y - 5 = 0",
     "x² + y² - 4x + 2y - 5 = 0"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). (x-2)²+(y+1)²=9 expands to x²+y²-4x+2y-4=0.",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014-social",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the ellipse given by the equation 4(x + 1)² + (y - 1)² = 16. Which one of the following is the standard form of the equation of the ellipse?",
    "options": [
     "(x + 1)²/4² + (y - 1)²/1² = 1",
     "(x + 1)²/4² + (y - 1)²/4² = 1",
     "(x + 1)²/2² + (y - 1)²/4² = 1",
     "(x + 1)²/2² + (y - 1)²/1² = 1"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Divide by 16: (x+1)²/4+(y-1)²/16=1, i.e. denominators 2² and 4².",
    "source": "Temari.et — Grade 12 Mathematics 2014 E.C. social science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2014-social",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is NOT true about argument and validity?",
    "options": [
     "An argument which is not valid is fallacy.",
     "The validity of an argument can be checked by using truth table.",
     "In a valid argument, the conclusion may be true or false whenever all the premises are true.",
     "In a valid argument if all the premises are true then the conclusion must also be true."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2014 E.C., WeLearn.et — Grade 12 Mathematics entrance exam 2014 E.C. Natural Science (official EAES paper as stated by source; sample question 4)). In a valid argument true premises force a true conclusion, so C is not true.",
    "source": "WeLearn.et — Grade 12 Mathematics entrance exam 2014 E.C. Natural Science (official EAES paper as stated by source; sample question 4)",
    "sourceUrl": "https://welearn.et/exam-prep/esslce-mathematics-2014-natural-science/",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is NOT principle of taxation?",
    "options": [
     "Exemption of taxes is made to ensure revenue to cover government cost of administration.",
     "Taxation should seek to be neutral and equitable between forms of business activities.",
     "Compliance costs to business and administration costs for governments should be minimized as far as possible.",
     "Tax rules should be clear and simple to understand so that taxpayers know where they stand."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2012 E.C., WeLearn.et — Grade 12 Mathematics entrance exam 2012 E.C. Social Science (past paper as stated by source; sample question 1)). Neutrality/equity, efficiency and certainty/simplicity are principles of taxation; exempting taxes to ensure revenue is not.",
    "source": "WeLearn.et — Grade 12 Mathematics entrance exam 2012 E.C. Social Science (past paper as stated by source; sample question 1)",
    "sourceUrl": "https://welearn.et/exam-prep/esslce-mathematics-2012-social-science/",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let p and q be propositions. Which one of the following propositions is equivalent to the proposition ¬p ∨ (p ∧ q)?",
    "options": [
     "¬p ∨ ¬q",
     "p ⇒ q",
     "¬p ∧ q",
     "¬p ⇒ q"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). ¬p∨(p∧q) ≡ (¬p∨p)∧(¬p∨q) ≡ ¬p∨q ≡ p⇒q.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is NOT true about the function f(x) = tan⁻¹x?",
    "options": [
     "The line x = -π/2 is a vertical asymptote to the graph of f.",
     "The graph of f is the image of the graph of y = tan x after it is reflected with respect to the line y = x.",
     "The graph of f intersects the x-axis at (0, 0).",
     "The line y = π/2 is a horizontal asymptote to the graph of f."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). tan⁻¹x is defined on all reals with horizontal asymptotes y=±π/2 and no vertical asymptote.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016",
    "year": "2016 E.C.",
    "topic": "Grade 10 Maths Unit 4 Trigonometric Functions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is true?",
    "options": [
     "If x and y are integers and x divides y, then y divides x.",
     "If x is an even integer and y is an odd integer, then x² + y² is odd.",
     "If x and y are even integers, then x + y is an odd integer.",
     "If x and y are positive integers, then x/y is a positive integer."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Even square plus odd square is odd; the others have easy counterexamples.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let p, q, and r be propositions. If p is True, q is False, and r is False, which one of the following propositions has truth value True?",
    "options": [
     "(p ∧ ¬q) ⇔ (p ∨ r)",
     "(q ∧ r) ⇔ (p ∧ ¬r)",
     "p ⇒ (q ∨ r)",
     "(p ∨ q) ⇒ r"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). p∧¬q is True and p∨r is True, so their biconditional is True; B, C, D are False.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is the equation of the tangent line to the graph of f(x) = 2x³ - 4x² + 5x + 3 at the point (0, 3)?",
    "options": [
     "3x + 5y - 3 = 0",
     "3x - 5y - 3 = 0",
     "5x - y + 3 = 0",
     "5x + y + 3 = 0"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). f'(0)=5, tangent y-3=5x, i.e. 5x-y+3=0.",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Let v = AB and w = CD be vectors in the plane, where A(1, -1), B(2, -2), C(-1, 3), and D(4, -3). Which one of the following is equal to v - w?",
    "options": [
     "5i - 6j",
     "i - 15j",
     "-4i + 5j",
     "4i - 5j"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). v=(1,-1), w=(5,-6), so v-w=(-4,5).",
    "source": "Temari.et — Grade 12 Mathematics 2016 E.C. natural science stream entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-mathematics-2016",
    "year": "2016 E.C.",
    "topic": "General"
   }
  ]
 },
 {
  "id": 101,
  "title": "Physics Entrance Questions",
  "subject": "Physics",
  "grade": "Entrance",
  "category": "Entrance",
  "tags": [
   "Entrance"
  ],
  "source": "default",
  "unit": "Entrance — Physics (collected past questions)",
  "questions": [
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A good scientific theory is one which is",
    "options": [
     "simple (less complex), has a wide scope, and is accurate and consistent.",
     "simple (less complex), specific in scope, and is accurate and consistent.",
     "more complex, has a wide scope, is accurate and consistent.",
     "more complex, specific in scope, consistent but not accurate."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Good theory: simple, wide scope, accurate and consistent.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 9 Physics Unit 1 Physics and Human Society"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The number of significant digits in a quantity m = 7.10 × 10³⁰ kg is",
    "options": [
     "3",
     "2",
     "32",
     "33"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Digits in coefficient 7.10 are significant: three.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 11 Physics Unit 1 Physics and Human Society"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given A = ai + bj + 2k and B = 4i + 2j - 4k. What must be the value of 'a' and 'b', respectively, for the two vectors to be parallel?",
    "options": [
     "-2 and -1",
     "2 and 1",
     "-1 and -2",
     "1 and 2"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). a/4=b/2=2/(-4)=-1/2, so a=-2, b=-1.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For what value of 'a' are the two vectors A = ai + 2j + 5k and B = (1/2)i + 6j + 2k orthogonal to each other?",
    "options": [
     "1",
     "-44",
     "-1",
     "4"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Dot product a/2+12+10=0 gives a=-44.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the area of a parallelogram formed by vectors A = 2i - j + k and B = 3i + 2j - 3k?",
    "options": [
     "√111",
     "√121",
     "√131",
     "√141"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). A×B=i+9j+7k, magnitude √(1+81+49)=√131.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the magnitude of A·(A×B) if θ is the angle between vector A and vector B?",
    "options": [
     "BA sinθ",
     "BA² sinθ",
     "B²A sinθ",
     "zero"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). A×B is perpendicular to A, so dot product is zero.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following vector properties is WRONG?",
    "options": [
     "Scalar product is commutative.",
     "Vector addition is associative.",
     "Both scalar and vector products are distributive over addition & subtraction.",
     "The magnitudes of A×B and B×A are different."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). A×B and B×A have equal magnitude, opposite direction, so D is false.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A, B and C are three points, in that order, on a straight line road with AB=40 km and BC=90 km. A woman travels from A to B at 10 km/h and then from B to C at 15 km/h. What is the average speed of the woman for the journey from A to C?",
    "options": [
     "25 km/h",
     "13 km/h",
     "5 km/h",
     "6 km/h"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Distance 130 km, time 4+6=10 h, average 13 km/h. Not mean of speeds.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 9 Physics Unit 3 Motion in a Straight Line"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A stone is thrown upward with a speed of 20 m/s from a point at a height h meters above the horizontal ground level. If the stone hits the ground 5 seconds later, what is the height h? (g = 10 m/s²)",
    "options": [
     "zero",
     "100 m",
     "25 m",
     "20 m"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). 0=h+20(5)-5(25)=h-25, so h=25 m.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 10 Physics Unit 2 Uniformly Accelerated Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A truck traveling with constant speed of 20 m/s along a straight line passes a motorcycle. Just as the truck passes, the motorcycle accelerates from rest at 2 m/s² to overtake the truck. How fast is the motorcycle traveling while it overtakes the truck?",
    "options": [
     "2 m/s",
     "20 m/s",
     "30 m/s",
     "40 m/s"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). 20t=t² gives t=20 s; v=at=40 m/s.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 10 Physics Unit 2 Uniformly Accelerated Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is CORRECT about two dimensional motions?",
    "options": [
     "The acceleration in a uniformly circular motion is constant.",
     "In a projectile motion the vertical and horizontal parts of its motion are independent of each other.",
     "The maximum range of projectiles can be achieved at an angle of 90°.",
     "The velocity of a vertical circular motion is maximum at the top of the vertical circle."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Horizontal and vertical projectile motions are independent. Circular acceleration changes direction; max range at 45°.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 12 Physics Unit 2 Two-Dimensional Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A man of mass 80 kg stands on a balance inside an elevator. If the balance reads 900 N, the elevator is (g = 10 m/s²)",
    "options": [
     "ascending with constant velocity.",
     "descending with constant velocity.",
     "ascending with constant acceleration.",
     "descending with constant acceleration."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Weight 800 N, normal 900 N, net force upward, so accelerating upward.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A 32 kg big fish moving with 10 m/s to the east swallows a small 4 kg fish moving with a speed of 5 m/s to the west. The velocity of the big fish after impact is",
    "options": [
     "8.3 m/s, east",
     "10 m/s, east",
     "10 m/s, west",
     "8.3 m/s, west"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Momentum: (320-20)/36≈8.3 m/s east.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A 10 kg object moving with a velocity of (6i) m/s explodes into two equal fragments. One flies off with a velocity (2i - j) m/s. What is the velocity of the other fragment?",
    "options": [
     "(3i + 5j) m/s",
     "(-3i - 5j) m/s",
     "(10i + j) m/s",
     "(6i - 5j) m/s"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). 60=5(2i-j)+5v2 gives v2=10i+j m/s.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What should be the coefficient of static friction at the pavement of a flat road for a car moving with a maximum speed of 15 m/s in a circle of radius 45 m to make turns safely? (g = 10 m/s²)",
    "options": [
     "0.2",
     "0.3",
     "0.4",
     "0.5"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). μs g ≥ v²/R =225/45=5, so μs≥0.5.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 12 Physics Unit 2 Two-Dimensional Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The dimension of energy is",
    "options": [
     "ML²T⁻²",
     "MLT⁻²",
     "ML²T⁻³",
     "MLT⁻³"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Work = force × distance: MLT⁻² × L = ML²T⁻².",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 11 Physics Unit 1 Physics and Human Society"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A force of F = (2i + 4k) N is exerted on a block to move it with a velocity of V = (6j + 8k) m/s. What is the power exerted on the block?",
    "options": [
     "12 W",
     "32 W",
     "24 W",
     "16 W"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). P=F·V=0+0+32=32 W.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A block of mass 2.5 kg is attached to a spring with spring constant 40 N/m. If it is pulled down a displacement of 30 cm and released, what would its speed be as it passes the equilibrium position?",
    "options": [
     "1.6 m/s",
     "1.2 m/s",
     "1.4 m/s",
     "1 m/s"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). vmax=A√(k/m)=0.3×4=1.2 m/s.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the moment of inertia of a thin rod of mass M and length L about an axis perpendicular to the rod at a distance of L/4 from one end? (I_cm = 1/12 ML²)",
    "options": [
     "(7/48)ML²",
     "(7/12)ML²",
     "(5/12)ML²",
     "(1/3)ML²"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Parallel axis: ML²/12+M(L/4)²=7ML²/48.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The angular displacement described by a particle is given as θ(t) = 10 + 20t - 4t² where θ in radian and t in seconds. What is the value of t when the particle becomes momentarily at rest?",
    "options": [
     "5 s",
     "2.5 s",
     "2 s",
     "1 s"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). ω=20-8t=0 gives t=2.5 s.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A solid cylindrical grinding stone (I = ½MR²) has a radius of 0.4 m and mass of 40 kg. A constant unbalanced torque acting on it changes its angular speed to 40 rad/s from rest in 20 seconds. What is the magnitude of the desired net torque?",
    "options": [
     "6.4 Nm",
     "16 Nm",
     "3.2 Nm",
     "8 Nm"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). I=3.2 kg·m², α=2 rad/s², torque=6.4 Nm.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A ring (I = MR²) is released and rolled down an inclined plane which is 10 m above the horizontal ground. What is the linear velocity of the ring at the bottom of the incline? (g = 10 m/s²)",
    "options": [
     "2√10 m/s",
     "√10 m/s",
     "100 m/s",
     "10 m/s"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Mgh=½Mv²+½Mv²=Mv², v=√(gh)=10 m/s.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Real gases behave like an ideal gas at",
    "options": [
     "Low temperature and high pressure.",
     "High temperature and low pressure.",
     "Low temperature and low pressure.",
     "High temperature and high pressure."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). High T and low P make molecular volume and forces negligible.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A Carnot engine working between 27°C and 327°C has a work output of 800 J per cycle. The amount of heat energy supplied to the engine from the source in each cycle is",
    "options": [
     "800 J",
     "1600 J",
     "3200 J",
     "6400 J"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Efficiency=1-300/600=0.5; QH=800/0.5=1600 J.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If one mole of an ideal gas doubles its volume as it undergoes an isothermal expansion, its pressure is",
    "options": [
     "quadrupled",
     "doubled",
     "halved",
     "quartered"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). At constant T, PV constant; doubling V halves P.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The rms speed of an ideal gas at a temperature of 120 K is V. What would the rms speed be if its temperature becomes 480 K?",
    "options": [
     "V/4",
     "V/2",
     "4V",
     "2V"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). vrms ∝ √T; T ×4 gives speed ×2.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A hollow metal sphere of radius 10 cm is charged to a potential of 100 V. What is the potential at the center of the sphere?",
    "options": [
     "Zero",
     "50 V",
     "200 V",
     "100 V"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Inside hollow conductor potential is constant, equal to surface 100 V.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A body is said to be in neutral equilibrium if",
    "options": [
     "its center of gravity is above the axis of rotation.",
     "its center of gravity is below the axis of rotation.",
     "its center of gravity coincides (meet at a point) with the axis of rotation.",
     "its center of gravity produces net torque about the axis of rotation."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). CG on axis: displacement does not change CG height, no restoring torque.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A body is said to be charged positively if it has",
    "options": [
     "excess of protons.",
     "deficiency of protons.",
     "excess of electrons.",
     "deficiency of electrons."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Positive charge comes from losing electrons; protons stay in nucleus.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A 10⁻⁶ F capacitor is charged with a 10 V battery. What is the energy of the capacitor?",
    "options": [
     "50 μJ",
     "100 μJ",
     "150 μJ",
     "200 μJ"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). U=½CV²=½(10⁻⁶)(100)=50 μJ.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The intensity level (loudness level) changes from L₁ = 60 dB to L₂ = 90 dB. What is the ratio of intensities I₂/I₁?",
    "options": [
     "3",
     "30",
     "300",
     "1000"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). ΔL=30 dB=10log(I2/I1), ratio=10³=1000.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A 0.5 kg object attached to a spring undergoes SHM with amplitude of 8 cm and period of 0.2π s. What is the maximum force acting on the object?",
    "options": [
     "80 N",
     "50 N",
     "8 N",
     "4 N"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). ω=2π/(0.2π)=10; Fmax=mω²A=0.5×100×0.08=4 N.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When light travels from one medium to another which is separated by a sharp boundary the characteristic that does not change is",
    "options": [
     "velocity",
     "wavelength",
     "frequency",
     "amplitude"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Frequency is set by source; speed and wavelength change.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Monochromatic green light of wavelength 5×10⁻⁷ m illuminates two slits 1 mm apart. If the screen and the slits are 2 m apart, the separation between two successive bright fringes is",
    "options": [
     "0.25 mm",
     "0.1 mm",
     "1 mm",
     "0.01 mm"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Δy=λL/d=(5×10⁻⁷×2)/10⁻³=10⁻³ m=1 mm.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A tube closed at one end containing air produces a fundamental frequency of 512 Hz. If the same length of tube is open at both ends, the fundamental frequency that can be produced is",
    "options": [
     "1024 Hz",
     "512 Hz",
     "256 Hz",
     "125 Hz"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Closed f=v/4L, open f=v/2L, double: 1024 Hz.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A uniform spring of force constant K is cut into two equal pieces. What is the force constant of each piece?",
    "options": [
     "2K",
     "3K/2",
     "K",
     "K/2"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). k ∝ 1/L; half length doubles k.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A progressive wave is represented by the equation Y(t,x) = (0.2) sin(6.28t - 12.56x), where x and y are in meter and t in seconds. The velocity of the wave is",
    "options": [
     "2 m/s",
     "1.5 m/s",
     "1 m/s",
     "0.5 m/s"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). v=ω/k=6.28/12.56=0.5 m/s.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which pair of quantities are expressed in the same units?",
    "options": [
     "Stress and strain",
     "Young's modulus and stress",
     "Young's modulus and strain",
     "Shear modulus and strain"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Moduli and stress are in pascals; strain is dimensionless.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A 0.5 m long guitar string of cross-sectional area 10⁻⁶ m² has Young's modulus of Y = 2×10⁹ N/m². By how much length do you stretch the string to obtain a tension of 20 N?",
    "options": [
     "2 mm",
     "3 mm",
     "4 mm",
     "5 mm"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). ΔL=FL/(AY)=10/2000=0.005 m=5 mm.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In a hydraulic brake system a force of 20 N is applied to piston 1 which has a cross-sectional area of 4 cm². What is the force on piston 2 if its cross-sectional area is 60 cm²?",
    "options": [
     "200 N",
     "300 N",
     "400 N",
     "500 N"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Pascal: F2=20×60/4=300 N.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Bernoulli's principle is based on",
    "options": [
     "conservation of momentum",
     "conservation of mass",
     "conservation of energy",
     "mass-energy equivalence"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Bernoulli is energy conservation for flowing fluid.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The speed of water flowing through a horizontal pipe is 10 m/s at a point where the cross-sectional area of the pipe is 0.1 cm². If there is a point in the pipe where its cross-sectional area is 1 cm², what is the pressure difference between these points? (density of water 1000 kg/m³)",
    "options": [
     "4.95×10⁴ Pa",
     "5.95×10⁴ Pa",
     "6.95×10⁴ Pa",
     "7.95×10⁴ Pa"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Continuity v2=1 m/s; ΔP=½ρ(100-1)=4.95×10⁴ Pa.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The transfer of heat by the direct movement of molecules is called",
    "options": [
     "conduction",
     "convection",
     "radiation",
     "induction"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Bulk movement of fluid molecules is convection.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A window has a glass surface of 2000 cm² and thickness of 4 mm. The temperature inside and outside the glass are 21°C and -3°C, respectively. What is the rate of heat flow through the window? (K = 0.2 W/m°C)",
    "options": [
     "480 W",
     "48 W",
     "84 W",
     "240 W"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). H=KAΔT/d=0.2×0.2×24/0.004=240 W.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A piece of iron (specific heat = 450 J/kg°C) is dropped from a height of 900 m above the ground. Assuming all the energy is converted to heat the iron, what will be the rise in temperature of the iron in degree centigrade? (g = 10 m/s²)",
    "options": [
     "zero",
     "8",
     "20",
     "24"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). ΔT=gh/c=9000/450=20°C.",
    "source": "Temari.et — Grade 12 Physics 2015 E.C. entrance exam version 1 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/c0b0fc64/Grade-12-Physics_2015-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In the following choices, given that the symbols N, m, J, kg, stand for Newton, meter, Joule, and kilogram, respectively, then which one is the correct SI unit of torque?",
    "options": [
     "N",
     "kg m²",
     "N m = J",
     "N m ≠ J"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Torque unit is N·m; joule reserved for energy/work by convention, so N·m ≠ J as unit name.",
    "source": "Temari.et — Grade 12 Physics 2016 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-physics-2016-round-1",
    "year": "2016 E.C.",
    "topic": "Grade 11 Physics Unit 1 Physics and Human Society"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following waves is an example of longitudinal waves in material medium?",
    "options": [
     "Water wave at depth",
     "P-waves in earthquake",
     "Wave in a string",
     "S-waves in earthquake"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). P-waves are longitudinal compressional; S-waves and string waves transverse.",
    "source": "Temari.et — Grade 12 Physics 2016 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-physics-2016-round-1",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is correct about the difference between orbital and escape velocities of a satellite orbiting the Earth?",
    "options": [
     "Orbital velocity depends on the radius of the Earth, whereas escape velocity depends on the radius of the satellite's orbit.",
     "Escape velocity depends on the radius of the Earth, whereas orbital velocity depends on the radius of the satellite's orbit.",
     "Orbital velocity is inversely proportional to the radius of the Earth, whereas escape velocity is directly proportional to the radius of the Earth.",
     "Orbital velocity depends on the mass of the earth, whereas escape velocity depends on the mass of the satellite."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). vesc=√(2GM/RE); vorb=√(GM/r_orbit). Printed 'scape' corrected to escape.",
    "source": "Temari.et — Grade 12 Physics 2016 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-physics-2016-round-1",
    "year": "2016 E.C.",
    "topic": "Grade 12 Physics Unit 2 Two-Dimensional Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is correct about actions of A.C. and D.C. generators?",
    "options": [
     "The voltage output of D.C. generators varies periodically whereas the voltage output of A.C generator is constant.",
     "The current outputs of both generator A.C. and D.C. generator have constant values.",
     "The voltage induced by A.C. generator reverses its direction periodically whereas by the D.C. generators has a constant value.",
     "The current outputs of both A.C. and D.C. generators reverse their directions periodically."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). AC reverses periodically; DC output keeps same direction via commutator.",
    "source": "Temari.et — Grade 12 Physics 2016 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-physics-2016-round-1",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "An electric motor exerts a constant 10 N·m torque on a grindstone, which has a moment of inertia of 5.0 kg·m² about its axis. The system starts from rest and turns. What is the work done by the motor in 4.0 s?",
    "options": [
     "160 J",
     "40 J",
     "2 J",
     "320 J"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). α=2 rad/s², θ=½αt²=16 rad, W=τθ=160 J.",
    "source": "Temari.et — Grade 12 Physics 2016 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-physics-2016-round-1",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Three charges Q1 = 5 x 10⁻¹⁰ C, Q2 = 2 x 10⁻¹⁰ C and Q3 = 3 x 10⁻¹⁰ C, are placed on the x axis at points x = 0, x = 2 cm and x = 4 cm, respectively. What is the magnitude of electrostatic force exerted on Q2 by the other two charges? (k = 9 x 10⁹)",
    "options": [
     "3.6 x 10⁻⁶ N",
     "9 x 10⁻⁷ N",
     "9 N",
     "9 x 10⁻¹⁵ N"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Forces 2.25×10⁻⁶ N right and 1.35×10⁻⁶ N left; net 9×10⁻⁷ N.",
    "source": "Temari.et — Grade 12 Physics 2016 E.C. round 1 entrance exam (real past paper as stated by source)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-physics-2016-round-1",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A train moving in the east direction accelerates from rest to 36 km/h in 20 s. What is the average acceleration during that time interval?",
    "options": [
     "1.8 m/s² east",
     "0.5 m/s² east",
     "18 m/s² east",
     "5 m/s² east"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 36 km/h = 10 m/s; a = 10/20 = 0.5 m/s² east.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Physics Unit 3 Motion in a Straight Line"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The motion of an object at constant speed in straight line is known as ________?",
    "options": [
     "Uniformly accelerated motion",
     "Uniform motion",
     "Accelerated motion",
     "Decelerated motion"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Constant velocity in a straight line is uniform motion.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Physics Unit 3 Motion in a Straight Line"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What does the slope of velocity–time graph indicates?",
    "options": [
     "Displacement",
     "Acceleration",
     "Speed",
     "Velocity"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Slope = Δv/Δt = acceleration. Area gives displacement.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Physics Unit 3 Motion in a Straight Line"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If a machine does 200 J of work in 10 seconds, what is its power output?",
    "options": [
     "20 W",
     "50 W",
     "100 W",
     "200 W"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). P = W/t = 200/10 = 20 W.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The work-energy theorem states that:",
    "options": [
     "Work done on an object equals its change in momentum",
     "Work done on an object equals its change in kinetic energy",
     "Work done on an object equals its change in potential energy",
     "None of the above"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Net work = ΔKE.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "An astronaut weighs 600 N on Earth. What would be their weight on a planet where gravity is 1/4 that of Earth's?",
    "options": [
     "150 N",
     "300 N",
     "600 N",
     "1200 N"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Weight ∝ g, so 600/4 = 150 N.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When an object rolls down an incline, what type of energy conversion occurs?",
    "options": [
     "Kinetic to potential energy",
     "Potential to kinetic energy",
     "Mechanical to electrical",
     "Electrical to mechanical"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Height falls, speed rises: PE → KE.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A train is traveling on a straight track at a constant speed. In 80 seconds it covers a distance of 2400 meters. What is the speed of the train?",
    "options": [
     "30 m/s",
     "40 m/s",
     "60 m/s",
     "100 m/s"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). v = 2400/80 = 30 m/s.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Physics Unit 3 Motion in a Straight Line"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Pool balls remain at rest until an unbalanced force is applied to them. After they are in motion, they stay in motion until another force opposes their motion relative to an inertial frame with constant velocity. Which laws of motion describes this statement?",
    "options": [
     "Newton's third law",
     "Newton's second law",
     "Newton's laws of universal gravitation",
     "Newton's first law"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Inertia: rest/uniform motion persists without net force — first law.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A kind of friction that exists between two surfaces in contact when one body tends to slide over the other without moving.",
    "options": [
     "Limiting friction",
     "Kinetic friction",
     "Static friction",
     "Dynamic friction"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Friction before sliding starts is static friction.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following objects does not have gravitational potential energy?",
    "options": [
     "A bottle on the surface of a table",
     "A ball on the level ground",
     "A stone on the roof of a house",
     "A fruit on a branch of a tree"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Relative to the ground, h = 0 so PE = mgh = 0.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one contains the set of vectors?",
    "options": [
     "Velocity, force and acceleration",
     "Speed, velocity and time",
     "Distance, displacement and speed",
     "Mass, time and speed"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Velocity, force and acceleration all have magnitude and direction.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Vector resolution is the process of:",
    "options": [
     "Adding multiple vectors together",
     "Finding the components of a vector along specified axes",
     "Multiplying a vector by a scalar",
     "Subtracting vectors"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Resolution splits a vector into components along chosen axes.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A force of 10 N acts at an angle of 30° to the horizontal. Find the horizontal component of this force.",
    "options": [
     "5 N",
     "7.07 N",
     "8.7 N",
     "14.14 N"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Fx = 10 cos30° ≈ 8.7 N.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The instantaneous velocity of an object at any point in time can be determined from the position-time graph by calculating the:",
    "options": [
     "Area under the curve",
     "Slope of the tangent at that point",
     "Y-intercept",
     "X-intercept"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Instantaneous velocity is the tangent slope on an x–t graph.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Physics Unit 3 Motion in a Straight Line"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A ball is thrown upwards with an initial velocity of 15 m/s. How high will it go? (Assume g = 10 m/s²)",
    "options": [
     "12 Meters",
     "11.25 meters",
     "225 meters",
     "14.18 meters"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). h = u²/2g = 225/20 = 11.25 m.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Physics Unit 2 Uniformly Accelerated Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A copper wire and a steel wire of the same diameter and length are connected end to end and a force is applied, which stretches their combined length by 1 cm. The two wires will have",
    "options": [
     "Different stresses and strains",
     "The same strain but different stresses",
     "The same stress and strain",
     "The same stress but different strains"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Same force and area give same stress; different Young's moduli give different strains.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The area of cross section of a steel wire (Y = 2.0 × 10¹¹ N/m²) is 0.1 cm². What force is required to double its length?",
    "options": [
     "2 × 10² N",
     "2 × 10⁶ N",
     "2 × 10⁴ N",
     "2 × 10⁹ N"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Strain = 1; F = YA = 2.0×10¹¹ × 1×10⁻⁵ = 2×10⁶ N.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is not correct about Properties of electric field lines?",
    "options": [
     "The field lines never intersect or cross each other",
     "The field lines are perpendicular to the surface of the charge",
     "The magnitude of charge and the number of field lines are proportional to each other",
     "Field lines originate at negative charge and terminate at a positive charge"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Field lines originate on positive charge and terminate on negative charge, so D is false.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The potential difference between the terminals of an electric heater is 60 V when it draws a current of 4 A from the source. What current will the heater draw if the potential difference is increased to 120 V?",
    "options": [
     "4 A",
     "3 A",
     "6 A",
     "8 A"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). R = 60/4 = 15 Ω; I = 120/15 = 8 A.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following modern technologies is a direct application of physics in the field of medicine?",
    "options": [
     "The production of organic fertilizers",
     "The classification of plant species",
     "The study of ancient languages",
     "The development of Magnetic Resonance Imaging (MRI)"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). MRI uses magnetic fields and radio waves — medical physics.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Physics Unit 1 Physics and Human Society"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the primary overall objective of the Ethiopian Physical Society (EPS)?",
    "options": [
     "To sell physics textbooks and laboratory equipment to high schools",
     "To replace the Ministry of Education in designing the national curriculum",
     "To promote physics education, research, and its applications across Ethiopia",
     "To ensure that every student in Ethiopia becomes a professional physicist"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). EPS promotes physics education, research and applications in Ethiopia.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Physics Unit 1 Physics and Human Society"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the correct order of steps often used in the 'Making of Physics Knowledge'?",
    "options": [
     "Conclusion → Hypothesis → Observation → Experiment",
     "Observation → Hypothesis → Experiment → Analysis/Conclusion",
     "Experiment → Conclusion → Theory → Observation",
     "Theory → Law → Observation → Guess"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Observe, hypothesize, experiment, then analyse and conclude.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Physics Unit 1 Physics and Human Society"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose A = 6i + 4j and B = 2i - cj are two vectors in xy-plane. What is the value of c that A + B = 8i + 2j?",
    "options": [
     "-2",
     "-3",
     "2",
     "3"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). j-components: 4 - c = 2, so c = 2.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For what value of b the vectors A = i + 2j + 3k and B = i + bj - k are orthogonal?",
    "options": [
     "1",
     "2",
     "3",
     "4"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). A·B = 1 + 2b - 3 = 0 gives b = 1.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The types of vectors lying on the same plane are",
    "options": [
     "Parallel vectors",
     "Collinear vectors",
     "Coplanar vectors",
     "Orthogonal vectors"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Vectors in one plane are coplanar.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is true for an object in uniformly accelerated motion?",
    "options": [
     "The object moves at constant speed",
     "The object's velocity changes by the same amount in each time interval",
     "The object's acceleration is zero",
     "The object moves in a straight line with zero velocity"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Constant acceleration means equal Δv in equal times.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Physics Unit 2 Uniformly Accelerated Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The coordinate of a particle in meters is given by x(t) = 18t - 3t², where the time t is in seconds. At what value t will the particle become momentarily at rest?",
    "options": [
     "6 sec",
     "4 sec",
     "3 sec",
     "0 sec"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). v = 18 - 6t = 0 gives t = 3 s.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Physics Unit 2 Uniformly Accelerated Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A stone dropped from rest at a height h takes time t to reach the ground. If it were dropped from height 9h, the time to reach the ground is:",
    "options": [
     "2t",
     "4t",
     "t",
     "3t"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). t ∝ √h, so √9 = 3 times longer.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Physics Unit 2 Uniformly Accelerated Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A string can withstand a tension of 16 N. What is the greatest speed at which a body of mass 2 kg can be whirled in a horizontal circle using a string of length 2.0 m?",
    "options": [
     "4 m/s",
     "5 m/s",
     "16 m/s",
     "25 m/s"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). T = mv²/r: 16 = 2v²/2, so v = 4 m/s.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Physics Unit 2 Two-Dimensional Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "From the following fundamental forces which one is the weakest in strength?",
    "options": [
     "The strong nuclear force",
     "The gravitational force",
     "The weak nuclear force",
     "The electromagnetic forces"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Gravity is the weakest fundamental force.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A pendulum is released from a height of 5 m above its lowest point. At what point in the swing will the pendulum have its maximum kinetic energy?",
    "options": [
     "At the highest point on either side",
     "Halfway down",
     "At the lowest point",
     "At three-quarters of the way down"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). KE is maximum where PE is minimum — the lowest point.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A particle moves in a complete circle, starting at Point X and ending at Point X. If the net work done on the particle by a specific force field during this round trip is non-zero, this force is:",
    "options": [
     "Conservative force",
     "A non-conservative force",
     "A restorative force",
     "An electrostatic force"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Conservative forces do zero net work on a closed path; non-zero work means non-conservative.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A 10.0 g bullet is fired into a stationary block of wood (m = 5.00 kg). The bullet sticks into the block, and the speed of the bullet-plus combination immediately after collision is 0.60 m/s. What was the original speed of the bullet?",
    "options": [
     "0.9 m/s",
     "0.012 m/s",
     "300.6 m/s",
     "30 m/s"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 0.010u = 5.01 × 0.60 = 3.006, so u = 300.6 m/s.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When a beam of light falls on an object from the source of light then light get reflected in all direction after striking the objects. The reflected light reach our eyes and our brain interprets finally we are able to see object around us. Which physics branch concern this action?",
    "options": [
     "Mechanics",
     "Astrophysics",
     "Acoustic",
     "Optics"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Light reflection and vision belong to optics.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Physics Unit 1 Physics and Human Society"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Civil engineering relies heavily on principles of mechanics to design structures like bridges and buildings. Understanding which concept is crucial for ensuring the stability of a bridge?",
    "options": [
     "Electromagnetism",
     "Fluid dynamics",
     "Statics and dynamics equilibrium",
     "Thermodynamics"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Bridge stability needs force and torque equilibrium (statics).",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Physics Unit 1 Physics and Human Society"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What principle does ultrasound imaging rely on to generate image?",
    "options": [
     "Refraction of sound wave",
     "Reflection of sound wave",
     "Absorption of sound wave",
     "Diffraction of sound wave"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Ultrasound images are built from reflected echoes.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "An Ethiopian defense force sends a signal to a target. The signal takes 0.01 seconds to return. What is the distance between the radar and the target in meter?",
    "options": [
     "3 × 10⁶",
     "3 × 10¹⁰",
     "1.5 × 10⁶",
     "1.5 × 10¹⁰"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). d = ct/2 = 3×10⁸ × 0.01/2 = 1.5×10⁶ m.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following pair angles have equal range?",
    "options": [
     "15° and 60°",
     "30° and 80°",
     "20° and 60°",
     "25° and 65°"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Equal range when angles sum to 90°: 25° + 65° = 90°.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Physics Unit 2 Two-Dimensional Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A 0.2 kg red ball is thrown horizontally at a speed of 4 m/s from the height of 3 m. A 0.4 kg green ball is thrown horizontally from the same height at the same time with a speed of 8 m/s. Which ball hits the ground first? (neglecting air resistance)",
    "options": [
     "The red ball hits the ground first",
     "The green ball hits the ground first",
     "Both strikes the ground at the same time",
     "Their time depends on their density"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Fall time depends only on height; horizontal speed and mass do not matter.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Physics Unit 2 Two-Dimensional Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The launching speed of a certain projectile is two times the speed it has at its maximum height. What is the elevation angle at launching?",
    "options": [
     "30°",
     "45°",
     "60°",
     "90°"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). At top speed = v cosθ = v/2, so cosθ = 1/2, θ = 60°.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Physics Unit 2 Two-Dimensional Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When a wheel of radius R rotates about a fixed axis, all points on the wheel have",
    "options": [
     "The same linear speed",
     "The same angular speed",
     "The same linear acceleration",
     "Different angular acceleration"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). A rigid wheel shares one angular speed; linear speed v = ωr varies with r.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A motor capable of producing a constant torque 100 Nm and a maximum rotation speed of 200 rad/s is connected to a flywheel with rotational inertia 0.2 kgm². How long will the flywheel take to reach the maximum speed if it starts from rest?",
    "options": [
     "0.4 sec",
     "2 sec",
     "5 sec",
     "500 sec"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). α = τ/I = 500 rad/s²; t = 200/500 = 0.4 s.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If the semi-major axis of a planet orbit is 9 times the semi-major axis of Earth orbit, what is the approximate orbital period in Earth years? Orbital period of Earth is 1 year.",
    "options": [
     "27 years",
     "54 years",
     "81 years",
     "9 years"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Kepler: T² = a³ = 729, so T = 27 years.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A satellite is orbiting above the surface of the earth at three times the radius of the earth. What will be the value of the gravitational acceleration 'g' for mass of Earth M and radius of Earth is R?",
    "options": [
     "3GM/R²",
     "GM/3R²",
     "16GM/R²",
     "GM/16R²"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). r = R + 3R = 4R; g = GM/(4R)² = GM/16R².",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What happens to the gravitational force between two objects if the distance between them is halved?",
    "options": [
     "It doubles",
     "It remains the same",
     "It increases by four times",
     "It decreased by four times"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). F ∝ 1/r², halving r multiplies F by 4.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Why gases easily compress while solids are incompressible? Because",
    "options": [
     "Atoms in solids are further apart from each other",
     "Atoms in gases are separated by a large distance",
     "The force between gas atoms are very strong",
     "The force between solid atoms are very weak"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Gas particles are far apart with large empty gaps to close.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A substance with specific gravity less than one will be",
    "options": [
     "Float in water",
     "Sink in water",
     "Dissolve in water",
     "Break water surface"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Less dense than water, so it floats.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Pressure in liquid depends on",
    "options": [
     "Shape of the container",
     "Area of the container",
     "Density of liquid and depth",
     "Volume of the container"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). P = ρgh: density and depth (g fixed).",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "At a given depth in a static fluid, the pressure acts:",
    "options": [
     "Only downward",
     "Only upward",
     "Equally in all directions",
     "Only against the walls of the container"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Static fluid pressure acts equally in all directions.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Pascal's principle states that pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid. This principle is the basis for:",
    "options": [
     "Airplanes",
     "Hydraulic lifts",
     "Steam engines",
     "Thermometers"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Hydraulic lifts use Pascal's principle.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A small piston of a hydraulic lift has an area of 0.002 m². A car weighing 20000 N sits on a rack mounted on the large piston. The large piston has an area of 0.8 m². How large force must be applied to the small piston to support the car?",
    "options": [
     "5 N",
     "50 N",
     "1.6 × 10⁴ N",
     "8 × 10⁶ N"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). F1 = F2·A1/A2 = 20000 × 0.002/0.8 = 50 N.",
    "source": "Temari.et — Grade 12 Physics 2018 E.C. entrance exam version 2 answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/24a5e490/Grade-12-Physics_2018-EC-Version-2_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Block A of mass m₁ = 8.0 kg is travelling initially at u₁ = 6.0 m/s in the positive x-direction. It collides with block B of mass m₂ = 12.0 kg, which is moving in the same direction with velocity u₂ = 3.0 m/s. If immediately after the collision, the velocity of block A is v₁ = 4.0 m/s in the positive x-direction, find the velocity of block B (v₂) immediately after the collision.",
    "options": [
     "4.33 m/s to the negative x-axis",
     "3.71 m/s to the negative x-axis",
     "3.71 m/s to the positive x-axis",
     "4.33 m/s to the positive x-axis"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Momentum: 84 = 32 + 12v₂, so v₂ = 4.33 m/s positive.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A force that is exerted on a simple machine in order to produce input work is called",
    "options": [
     "friction.",
     "load.",
     "effort.",
     "normal."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). The applied input force is the effort.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is correct about transverse and longitudinal waves?",
    "options": [
     "The directions of wave motion and vibration of the particles are parallel for transverse waves and perpendicular for longitudinal waves.",
     "Waves on a string are longitudinal whereas sound waves are transverse.",
     "The directions of wave motion and vibration of particles are parallel for longitudinal waves but perpendicular for transverse waves.",
     "A longitudinal wave comprises a series of crests and troughs, whereas a transverse wave comprises a series of compressions and rarefactions."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Longitudinal: vibration ∥ travel; transverse: vibration ⊥ travel.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "An object that is partially or fully submerged in a fluid experiences an upward force from the fluid. The apparent weight of the object is the weight of the",
    "options": [
     "fluid it displaces.",
     "object in air minus the buoyant force.",
     "object in air.",
     "fluid it displaces minus the buoyant force."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Apparent weight = weight in air − buoyant force.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A force is used to push a box of mass m along the slope of an inclined plane with constant velocity. If the coefficient of friction between the box and the inclined plane be μ, the actual mechanical advantage (AMA) of the inclined plane is",
    "options": [
     "1/(cos θ + μ sin θ)",
     "1/(sin θ + μ cos θ)",
     "cos θ + μ sin θ",
     "sin θ + μ cos θ"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Effort = mg(sinθ + μcosθ); AMA = load/effort = 1/(sinθ + μcosθ).",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A wheel and axle of radii 40 cm and 8 cm, respectively, is used to lift a bucket of 6 kg of water from a well by applying an effort of 20 N on the wheel. The percentage efficiency of this simple machine is",
    "options": [
     "60%",
     "66.7%",
     "30%",
     "80%"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). VR = 5, AMA = 60/20 = 3, efficiency = 3/5 = 60% (g = 10 m/s²).",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The magnetic field created by a long straight current carrying wire",
    "options": [
     "is directed in the same direction as the current.",
     "forms circular pattern around the wire.",
     "is directly proportional to the distance from the wire.",
     "is inversely proportional to the current in the wire."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Field lines are circles around the wire; B = μ₀I/2πr.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What will happen on a pure semiconductor when it is doped by group III element?",
    "options": [
     "It becomes P-type semiconductor.",
     "It gets extra free electrons.",
     "It becomes intrinsic semiconductor.",
     "It becomes N-type semiconductor."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Group III dopants create holes — P-type.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "We usually use plastic materials to cover metallic wires that carry electricity to protect living things from danger. Which of the following statement correctly describes the nature of the plastic to use for this purpose?",
    "options": [
     "Since every electron in plastic is slightly bound to the parent atom, it becomes poor conductor.",
     "Since every electron in plastic is tightly bound to the parent atom, it becomes poor conductor.",
     "Since it has free electrons, it facilitates the easy flow of electric current in the metallic wires",
     "Since it has no free electrons, it directs the electrons in the wire to flow in the same direction."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Insulator electrons are tightly bound, so plastic is a poor conductor.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is correct about the current-voltage (I–V) characteristics of a typical semiconductor diode?",
    "options": [
     "The region of the I-V curve that rises very rapidly after the voltage exceeds the cut-in voltage is the forward bias region.",
     "The region of the I-V curve that increases very rapidly after the bias voltage exceeds the breakdown voltage is in the forward bias region.",
     "The current due to the minority charge carriers is represented in the forward bias region of the I-V curve.",
     "The current due to the majority charge carriers is represented in the reverse bias region of the I-V curve."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Forward current rises steeply past cut-in voltage; breakdown is reverse bias.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Vector quantities are represented by______",
    "options": [
     "direction only.",
     "magnitude and direction.",
     "dimensionless values.",
     "magnitude only."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). A vector needs magnitude and direction.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "According to Newton's first law, an object that is in motion continues its state of motion with",
    "options": [
     "constant velocity if the resultant force exerted on it is not zero.",
     "a decreasing speed if the resultant force exerted on it is zero.",
     "constant velocity if the resultant force exerted on it is zero.",
     "an increasing speed if the resultant force exerted on it is not zero."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Zero resultant force means constant velocity.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following correctly describes the difference between distance and displacement?",
    "options": [
     "Distance depends on the initial and final points, while displacement depends on the path followed by a moving body.",
     "Distance can be described both in magnitude and direction, while displacement is described only by magnitude.",
     "Distance has either positive or negative values, while displacement has only positive value.",
     "Distance is always greater than or equal to the magnitude of displacement, while the magnitude of the displacement is always less than or equal to distance."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Path length ≥ straight-line displacement magnitude.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 9 Physics Unit 3 Motion in a Straight Line"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements is correct about a uniformly accelerated motion?",
    "options": [
     "The acceleration is constant.",
     "The velocity is constant.",
     "The displacement increases at a uniform rate.",
     "The speed is constant but the direction is changing."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Uniform acceleration = constant acceleration.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Physics Unit 2 Uniformly Accelerated Motion"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Two displacement vectors have magnitudes 4 m and 3 m. Which one of the following is NOT the possible value of the magnitude of their resultant vector?",
    "options": [
     "7 m",
     "1 m",
     "12 m",
     "5 m"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Resultant must lie between 1 m and 7 m; 12 m is impossible.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A train is moving along a straight line with a constant acceleration of 5 m/s² when it passes by a traffic light point. From there on, if the time taken by the train to reach a velocity of 30 m/s is 4 seconds, then what is the distance of the train from the traffic point after 8 seconds?",
    "options": [
     "160 m",
     "80 m",
     "320 m",
     "240 m"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). u = 30 − 5×4 = 10 m/s; s = 10×8 + ½×5×64 = 240 m.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 11 Physics Unit 3 Motion in One and Two Dimensions"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is a necessary condition for an object to be in linear equilibrium?",
    "options": [
     "The linear acceleration of the object is non-zero constant.",
     "The linear speed of the object is constant.",
     "The linear acceleration of the object is zero.",
     "The net force acting on the object is non-zero constant."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Linear equilibrium: net force zero, so acceleration zero.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When an object tends to slide over the surface of another object, tiny bumps at the surface of the two objects knocking and locking together. This causes",
    "options": [
     "frictional force.",
     "normal force.",
     "electrostatic force.",
     "gravitational force."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Surface bumps locking together cause friction.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose a ball is thrown vertically upward and after reaching a maximum height, it returns back to its initial position. Which of the following statement is correct about energy changes and work done on the ball?",
    "options": [
     "On its way down, change in its potential energy is positive.",
     "On its way down, work done by gravity is positive.",
     "On its way up, change in its kinetic energy is positive.",
     "On its way up, work done by gravity is positive."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Going down, gravity and displacement are both downward, so work is positive.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The mechanical energy of an oscillating object at any point through its path is equal to",
    "options": [
     "the difference between its kinetic and potential energies.",
     "the sum of its potential and internal energies.",
     "the sum of its kinetic and internal energies.",
     "the sum of its kinetic and potential energies."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Mechanical energy = KE + PE.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A tennis ball of mass 0.10 kg traveling horizontally at 40.0 m/s is struck back by a racket. If the ball returns back with a speed of 30.0 m/s in the opposite direction, what is the magnitude of the impulse delivered to the ball by the racket?",
    "options": [
     "1.0 kg m/s",
     "7.0 kg m/s",
     "4.0 kg m/s",
     "3.0 kg m/s"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Impulse = mΔv = 0.10 × 70 = 7.0 kg·m/s.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The flow rate of a fluid is defined as",
    "options": [
     "the volume of the fluid crossing an area per unit time taken.",
     "the speed with which the fluid flowing through a pipe.",
     "the mass of the fluid crossing an area per unit time taken.",
     "the rate of change of the speed with which fluid flowing through a pipe."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Volume flow rate Q = V/t = Av.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "At normal condition, solids are almost incompressible compared to liquids and gases. The reason is that",
    "options": [
     "their atoms are free to slide about and interact with neighbors.",
     "their atoms are relatively fixed distance apart and held together.",
     "their atoms vibrate and free to move.",
     "there is much space and little force between atoms."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Solid atoms are held at nearly fixed spacing with little empty space.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Physics Unit 3 Fluid Mechanics"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements is correct about magnets?",
    "options": [
     "The north pole of one magnet repels the south pole of another magnet.",
     "Like electric charges, magnetic poles exist in a single isolated form.",
     "Unlike permanent magnets, electromagnets are magnets without poles.",
     "If you cut a bar magnet into two, each piece has both north and south poles."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Poles always come in pairs; each cut piece has N and S.",
    "source": "Temari.et — Grade 12 Physics 2017 E.C. entrance exam answer key (real past paper as stated by source)",
    "sourceUrl": "https://content.temari.et/past-papers/b1cae828/Grade-12-Physics_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   }
  ]
 },
 {
  "id": 102,
  "title": "Chemistry Entrance Questions",
  "subject": "Chemistry",
  "grade": "Entrance",
  "category": "Entrance",
  "tags": [
   "Entrance"
  ],
  "source": "default",
  "unit": "Entrance — Chemistry (collected past questions)",
  "questions": [
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is correct about the postulates of Thomson's experiment?",
    "options": [
     "Cathode rays are made of positively charged particles, later called electrons.",
     "Electrons are NOT present in all atoms of all elements.",
     "Electrons have a very large mass compared to the atom.",
     "Cathode rays travel in straight lines and can be deflected by electric and magnetic fields"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Cathode rays cast shadows (straight lines) and bend in electric/magnetic fields; the particles are negatively charged electrons, present in all atoms and very light.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2017 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 9 Chemistry Unit 3 Structure of the Atom"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Imagine you are a scientist in the 19th century and want to improve Dalton's Atomic Theory. Which of the following new experiments would best refine his ideas?",
    "options": [
     "Designing a cathode ray tube experiment to identify subatomic particles.",
     "Proposing that all atoms are made of fire, water, air, and earth",
     "Conducting an experiment to prove that atoms cannot form compounds.",
     "Showing that atoms of the same element have completely different masses."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Cathode rays revealed electrons inside the atom, correcting Dalton's indivisible atom. The other options are false or do not probe atomic structure.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2017 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 9 Chemistry Unit 3 Structure of the Atom"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The atomic mass of element A is 91 atomic mass unit. The only naturally occurring isotopes of element A are A-90 and A-94. The percent abundance in naturally occurring sample of element A are",
    "options": [
     "31% A-90 and 69% A-94",
     "75% A-90 and 25% A-94",
     "69% A-94 and 31% A-90",
     "20% A-94 and 80% A-90"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). 90x + 94(1-x) = 91 gives x = 0.75, so 75% A-90 and 25% A-94. The average 91 is closer to 90, so the light isotope dominates.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2017 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements best explains the relationship between electrons' energy levels and the emission spectra of atoms?",
    "options": [
     "Electrons absorb energy on jumping from lower to higher energy level",
     "Electron emit energy on revolving around the nucleus",
     "Electron absorb energy on revolving around the nucleus",
     "The emission spectra are unrelated to electron transitions but depend on atomic size."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Electrons absorb energy jumping up and emit photons falling back; fixed level gaps give line spectra. Stable orbits do not radiate.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2017 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following sets of quantum numbers could be those of the distinguishing (last) electron of Cr at s-orbital?",
    "options": [
     "n = 3, l = 0, m_l = 0, m_s = +1/2",
     "n = 3, l = 2, m_l = -1, m_s = +1/2",
     "n = 4, l = 1, m_l = 3, m_s = -1/2",
     "n = 4, l = 0, m_l = 0, m_s = -1/2"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Cr is [Ar] 3d5 4s1; the s electron is 4s, so n=4, l=0, m_l=0. Option C is impossible because m_l cannot exceed l.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2017 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A radio station broadcasts at a frequency of 100 MHz. What is the wavelength of the radio waves? (Speed of light, c = 3.00 x 10^8 m/s)",
    "options": [
     "3.0 x 10^-3 m",
     "3.0 m",
     "3.0 x 10^6 m",
     "3.0 x 10^-3 m"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). 100 MHz = 1.00 x 10^8 Hz; wavelength = c/f = 3.00 x 10^8 / 1.00 x 10^8 = 3.0 m. Note options A and D are printed identically in the source.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2017 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2017-version-2",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A mineral absorbs purple light of frequency 7.11 x 10^14 Hz. What is the wavelength (in nm) of the absorbed light? (c = 3.00 x 10^8 m/s)",
    "options": [
     "314.5 nm",
     "421.9 nm",
     "237.5 nm",
     "184.4 nm"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Wavelength = c/f = 3.00 x 10^8 / 7.11 x 10^14 = 4.219 x 10^-7 m = 421.9 nm.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Why do atoms absorb energy when their electrons undergo transitions from a lower energy to a higher energy level? This is because",
    "options": [
     "The electrons of the atoms absorb energy when they go from higher to lower energy.",
     "The electrons of the atoms do not have allowable energy levels.",
     "The electrons of the atoms move from one orbit of higher radius to another one having lower radius.",
     "The electrons of the atoms move from one orbit of lower radius to another one having larger radius."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Higher levels are farther from the nucleus and higher in energy, so moving out requires absorbing energy; falling inward releases it.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What are the quantum numbers for the 5s orbital?",
    "options": [
     "n=5, l=0, m_l=0, m_s=+/-1/2",
     "n=5, l=2, m_l=-2, m_s=+/-1/2",
     "n=5, l=1, m_l=-2, m_s=+/-1/2",
     "n=5, l=0, m_l=-1, m_s=+/-1/2"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). For any s orbital l=0 and m_l=0; here n=5. l=1 is p and l=2 is d.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is CORRECT about the set of quantum numbers assigned to the two electrons of the helium atom?",
    "options": [
     "The magnetic quantum numbers of both electrons are different.",
     "The second electron occupies the same orbital as the first with the opposite spin quantum number.",
     "The second electron occupies the same orbital as the first with the same spin quantum number.",
     "Both electrons have the same four quantum numbers."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Both He electrons are in 1s (same n, l, m_l) but must have opposite spins by the Pauli exclusion principle.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Scandium (Sc) has the electron configuration [Ar] 4s2 3d1. To which group of elements does it belong to?",
    "options": [
     "Transition elements",
     "Representative elements",
     "Nonmetals",
     "Inner transition elements"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Sc has an incompletely filled d subshell, so it is a transition element, not a representative (s/p-block) element.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following CORRECTLY shows the relative charges of an electron, proton and neutron, respectively?",
    "options": [
     "0, -1, +1",
     "0, +1, -1",
     "-1, 0, +1",
     "-1, +1, 0"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Electron -1, proton +1, neutron 0.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 9 Chemistry Unit 3 Structure of the Atom"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which statement below CORRECTLY describes the Bohr's model of an atom?",
    "options": [
     "Electrons and neutrons are found in the nucleus.",
     "Protons and electrons are found in the nucleus.",
     "Electrons move in circular orbits around the nucleus.",
     "Protons move in circular orbits around the nucleus."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). In Bohr's model electrons occupy fixed circular orbits around the nucleus; protons and neutrons are in the nucleus.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 9 Chemistry Unit 3 Structure of the Atom"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which statement below CORRECTLY describes periodicity? Periodicity is",
    "options": [
     "a row in the Periodic Table which contains elements with same number of shells.",
     "a regular repetition of chemical and physical properties in the Periodic Table.",
     "a column in the Periodic Table which contains elements with similar chemical properties.",
     "a measure of electronegativity which runs from least electronegative to most electronegative elements."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Periodicity is the regular repetition of properties across periods. A row is a period and a column is a group.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 9 Chemistry Unit 4 Periodic Classification of Elements"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the bond formed between two or more atoms by sharing of electrons?",
    "options": [
     "Valence bond",
     "Covalent bond",
     "Metallic bond",
     "Ionic bond"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Sharing electron pairs is covalent bonding; ionic bonding is electron transfer and metallic bonding is a sea of delocalised electrons.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 9 Chemistry Unit 5 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which statement below CORRECTLY describes dipole-dipole forces? It is the force that exists",
    "options": [
     "between polar and non-polar molecules.",
     "between non-polar molecules.",
     "between polar molecules.",
     "in all"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Dipole-dipole attractions act between polar molecules; non-polar molecules have only dispersion forces.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Comparing the forces between molecules of similar molar masses, which one of the following produces the weakest force?",
    "options": [
     "Van der Waals forces.",
     "Ionic forces.",
     "Hydrogen bonding.",
     "Covalent bonds"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Weak van der Waals/dispersion forces are far weaker than hydrogen bonding, ionic forces or covalent bonds.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What property of an ionic compound can be investigated by heating it in a crucible?",
    "options": [
     "Crystallization point",
     "Malleability",
     "Solubility",
     "Melting point"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Heating in a crucible tests melting behaviour; solubility needs a solvent and malleability needs hammering.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 9 Chemistry Unit 5 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which reaction scheme below illustrates the formation of a cation?",
    "options": [
     "Mg2+ + 2e- -> Mg",
     "S + 2e- -> S2-",
     "2Cl- -> Cl2 + 2e-",
     "Na -> Na+ + e-"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). A cation forms when a neutral atom loses electrons, as Na -> Na+ + e-. Gaining electrons forms an anion.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 9 Chemistry Unit 5 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following organic compounds has the highest boiling point?",
    "options": [
     "Ethene",
     "Ethanol",
     "Ethane",
     "Ethanal"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Ethanol hydrogen-bonds through its -OH group, giving it a much higher boiling point than the hydrocarbons or ethanal.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student carried out an experiment to determine the melting points of NaCl and CuCl2. He/she added 0.2 g of NaCl and CuCl2 into two different test tubes and heated both tubes simultaneously using a Bunsen burner. Which of the following statements is CORRECT regarding the melting point of NaCl and CuCl2?",
    "options": [
     "The melting point of NaCl is higher than that of CuCl2.",
     "The melting point of NaCl is lower than that of CuCl2.",
     "Both NaCl and CuCl2 will not melt.",
     "Both NaCl and CuCl2 will melt at the same time."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). NaCl melts at about 801 degrees C, well above CuCl2 (about 498 degrees C, with decomposition), so NaCl has the higher melting point.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 9 Chemistry Unit 5 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the cause of unusual high boiling points of HF, H2O and NH3?",
    "options": [
     "Induced dipole forces",
     "Dipole-Dipole forces",
     "Ion-dipole forces",
     "Hydrogen bonding"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). H bonded to F, O or N forms strong hydrogen bonds between molecules, raising boiling points.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The molecule of BF3 has both bonding and lone pair of electrons. Based upon these electrons, which one is the CORRECT molecular geometry of the molecule of BF3?",
    "options": [
     "Square pyramidal",
     "Square planar",
     "Trigonal bipyramidal",
     "Trigonal planar"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Boron in BF3 has three bonding pairs and no lone pair on B, so VSEPR gives trigonal planar geometry (120 degrees).",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which statement below CORRECTLY expresses hydrogen bonding? It is formed by bonding",
    "options": [
     "a hydrogen atom to an element such as oxygen.",
     "a hydrogen atom to an element such as sodium.",
     "two hydrogen atoms with unequal sharing of electrons.",
     "two hydrogen atoms with equal sharing of electrons."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Hydrogen bonding involves H attached to a highly electronegative atom such as O, N or F interacting with a lone pair on another such atom.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following properties is the property of an acidic oxide? An acidic oxide reacts with",
    "options": [
     "Water to form acids.",
     "Salts to form acids.",
     "Basic oxides to form hydroxides and water.",
     "Bases to form basic hydroxide and water."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Acidic oxides such as CO2 and SO2 react with water to form acids, and with bases to form salt and water (not hydroxide).",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "During laboratory class, a student placed clean water in a beaker and added pieces of calcium metal using tongs. After the reaction is completed, he/she tested the solution using red litmus paper. Which of the following will be observed?",
    "options": [
     "The litmus paper turns to red.",
     "The litmus paper turns to blue.",
     "The litmus paper turns to colorless.",
     "The litmus paper maintains its color."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Ca + 2H2O -> Ca(OH)2 + H2; the alkaline solution turns red litmus blue.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following compound is a Bronsted-Lowry base?",
    "options": [
     "H2S",
     "HCl",
     "NH3",
     "BF3"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). NH3 accepts a proton (forming NH4+), so it is a Bronsted-Lowry base; HCl and H2S donate protons and BF3 is a Lewis acid.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the oxidation number of manganese in KMnO4?",
    "options": [
     "+6",
     "+5",
     "+8",
     "+7"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). +1 + Mn + 4(-2) = 0, so Mn = +7.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which type of glass is made by heating a mixture of silica, sodium carbonate and limestone?",
    "options": [
     "Pyrex glass",
     "Soda-lime",
     "Borosilicate",
     "Quartz"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Silica + sodium carbonate + limestone gives soda-lime glass; Pyrex/borosilicate contains boron oxide.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following polymer is used to make ropes, clothes, hair combs and stockings?",
    "options": [
     "Bakelite",
     "Teflon",
     "Nylon",
     "Perspex"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Nylon is a polyamide fibre used for ropes, clothing and stockings; Teflon is non-stick coating and Bakelite is a thermoset.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which catalyst is used in the Ostwald process for the production of HNO3?",
    "options": [
     "CuO",
     "Fe",
     "V2O5",
     "Pt"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Ammonia oxidation in the Ostwald process uses a platinum (Pt-Rh) gauze catalyst; Fe is Haber and V2O5 is Contact process.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following factors does NOT affect the rate of a chemical reaction having solid reactants?",
    "options": [
     "Volume of reaction vessel",
     "Physical state of reactants",
     "Temperature of reaction",
     "Concentration of reactants"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Rate depends on surface area/physical state, temperature and concentration; vessel volume alone does not change the rate.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is NOT true about greenhouse effect and greenhouse gases?",
    "options": [
     "The greater the percentage of greenhouse gases in the atmosphere, the cooler the earth should be.",
     "Oxygen (O2) and nitrogen (N2) are transparent to infrared radiation.",
     "Carbon dioxide and water vapor are greenhouse gases.",
     "Greenhouse effect is the trapping of the infrared radiation by certain gases in the atmosphere"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). More greenhouse gases trap more infrared and warm the earth, so A is false; the others are correct.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In which of the following is the type of natural resource and the given example CORRECTLY paired?",
    "options": [
     "Non-Renewable Resources; water",
     "Non-Renewable Resources; animal wool",
     "Renewable resources; crops",
     "Renewable resources; copper"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Crops regrow and are renewable; copper is non-renewable, while water and wool are renewable.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In an activity during laboratory session a small amount of lead bromide (PbBr2) crystals were placed in a beaker. Two electrodes are inserted until they are in contact with the PbBr2 crystals. When the PbBr2 crystals in the beaker are gently heated, which of the following will be observed?",
    "options": [
     "Lead (II) ion is oxidized at the cathode",
     "Lead (II) ion is reduced at the anode",
     "Bromide ion is oxidized at the cathode",
     "Bromine gas is evolved at the anode"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). In molten PbBr2, Pb2+ is reduced at the cathode and Br- is oxidised to bromine gas at the anode.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements CORRECTLY describes the law of conservation of mass?",
    "options": [
     "Pure compounds always contain the elements in the same percentage by mass.",
     "A particular compound is composed of the same elements in the same parts by mass.",
     "Mass is neither created nor destroyed during a chemical reaction.",
     "The total mass of substances varies during a chemical reaction."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Conservation of mass: total mass is unchanged in a reaction. A/B describe definite proportions.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the density of methane (CH4) at a pressure of 900 torr and a temperature of 25 degrees C? (R=0.082 atm. L/mol. K, 1 atm = 760 torr)",
    "options": [
     "9.2",
     "1.25",
     "0.92",
     "0.78"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). d = PM/RT = (900/760 x 16)/(0.082 x 298) = 0.78 g/L.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "It takes 2.25 minutes for 0.02 mol of He to diffuse. How long will it take to diffuse for the same amount of methane gas, CH4? (M.wt of He = 4 g/mol, CH4 = 16 g/mol)",
    "options": [
     "6 min",
     "4.5 minutes",
     "2.25 min",
     "1.25 min"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Time is proportional to sqrt(molar mass): 2.25 x sqrt(16/4) = 2.25 x 2 = 4.5 minutes.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Aluminum reacts with oxygen to form aluminum oxide. What is the coefficient of aluminum after balancing the reaction?",
    "options": [
     "8",
     "6",
     "4",
     "2"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). 4Al + 3O2 -> 2Al2O3, so the Al coefficient is 4.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which statement distinguishes equilibrium point from end point in acid-base titration?",
    "options": [
     "End point is a point at which the indicator changes color whereas equivalence point is the point where an acid has completely reacted with a base.",
     "Equivalence point is a point at which the indicator changes color whereas end point is the point where an acid has completely reacted with a base.",
     "Equivalence point is a point at which reactants start to melt whereas end point is the point where products start to freeze.",
     "Equivalence point is a point at which reactants start to evaporate whereas end point is the point where a product starts to condense"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Equivalence point is stoichiometric completion; end point is the observed indicator colour change. (Source wording: 'equilibrium point'.)",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one is the mathematical expression for Faraday's first law of electrolysis?",
    "options": [
     "m = MIt/nF",
     "m = MPV/RT",
     "M = n/V(liter)",
     "m1/m2 = E1/E2"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Faraday's first law: mass deposited m = MIt/(nF). D is the second-law ratio form.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For the dissociation of HNO2: HNO2(aq) <=> NO2-(aq) + H+(aq). What is the percent ionization of a 0.5 M solution of HNO2? (Ka of HNO2 = 7.1 x 10^-4)",
    "options": [
     "9.1%",
     "3.8%",
     "1.8%",
     "0.2%"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). [H+] = sqrt(Ka x C) = sqrt(7.1 x 10^-4 x 0.5) = 0.0188 M; percent = 0.0188/0.5 x 100 = 3.8%.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A 0.47 M aqueous solution of a weak base has a pOH of 2. What is Kb for the weak base?",
    "options": [
     "4.4 x 10^-1",
     "1.0 x 10^-2",
     "3.14 x 10^-3",
     "2.17 x 10^-4"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). [OH-] = 10^-2 M; Kb = (0.01)^2/(0.47-0.01) = 2.17 x 10^-4.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the name given to an acid that dissociates (ionizes) only to a slight extent in aqueous solution?",
    "options": [
     "Strong acid",
     "Dilute acid",
     "Concentrated acid",
     "Weak acid"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Weak acids ionise partially; dilute/concentrated describe amount per volume, not degree of ionisation.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Solutions can be classified based upon their pH values. What is a solution whose pH value is 13?",
    "options": [
     "Acidic solution",
     "Amphoteric solution",
     "Basic solution",
     "Neutral solution"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). pH above 7 is basic (alkaline); 7 is neutral and below 7 is acidic.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is a Lewis base? It is",
    "options": [
     "Proton acceptor",
     "Proton donor",
     "Electron pair donor",
     "Electron pair acceptor"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). A Lewis base donates an electron pair; a proton acceptor is a Bronsted-Lowry base.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements CORRECTLY describes the relationship among wavelength, frequency and speed in electromagnetic radiation?",
    "options": [
     "As the wavelength decreases, the frequency increases.",
     "As the wavelength increases, the frequency increases.",
     "As the frequency increases, the speed of light decreases.",
     "As the wavelength decreases, the speed of light increases."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). c = wavelength x frequency with c constant, so wavelength and frequency are inversely related.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "2-methyl-1-butene is one of the isomers of C5H10. Which of the following is the CORRECT structural formula of this isomer?",
    "options": [
     "CH3-CH2-C(CH3)=CH2",
     "CH3-CH(CH3)-CH=CH2",
     "CH3-CH=CH-CH2-CH3",
     "CH3-C(CH3)=CH-CH3"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). 2-methyl-1-butene has the double bond starting at C1 and a methyl on C2: CH3CH2-C(CH3)=CH2. B is 3-methyl-1-butene and D is 2-methyl-2-butene.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the main constituent of natural gas?",
    "options": [
     "Butane",
     "Ethane",
     "Methane",
     "Propane"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Natural gas is mainly methane.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which law governs the fact that the ratio of the amount of hydrogen to oxygen by weight will be the same in a drop of water and a lake of water?",
    "options": [
     "Law of conservation of mass",
     "Law of relative composition",
     "Law of definite proportion",
     "Law of multiple proportions"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). A pure compound always contains elements in the same proportion by mass: law of definite proportions.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which statement below CORRECTLY describes the characteristics of chemical equilibrium?",
    "options": [
     "A reaction stops if sufficient amount of time is given.",
     "A reaction stops when it reaches equilibrium.",
     "A new substance or substances are formed when equilibrium is attained.",
     "The rates of the forward and reverse reactions are equal."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Equilibrium is dynamic: forward and reverse rates are equal, the reaction does not stop.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the name given to compounds of carbon and hydrogen containing multiple bonds?",
    "options": [
     "Aromatic hydrocarbons",
     "Aliphatic hydrocarbons",
     "Unsaturated hydrocarbons",
     "Saturated hydrocarbons"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Hydrocarbons with C=C or C triple bonds are unsaturated; saturated ones have only single bonds.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the overall reaction for electrolysis of molten NaCl?",
    "options": [
     "Na+(l) + Cl-(l) -> Na(l) + 1/2Cl2(g)",
     "Na+(l) + 1/2Cl2(g) -> Na+(l) + Cl-(l)",
     "H2(g) + 1/2O2(g) -> H2O(g)",
     "H2O(g) -> H2(g) + 1/2O2(g)"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Molten NaCl electrolyses to sodium metal at the cathode and chlorine gas at the anode.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which statement below CORRECTLY distinguishes redox and non-redox reactions?",
    "options": [
     "Reduction occurs in redox reactions and oxidation takes place in non-redox reactions.",
     "Electrons are transferred in redox reactions but not in non-redox reactions.",
     "Acid-base reactions can be considered as both redox and non-redox reactions.",
     "Oxidation number remains the same in both redox and non-redox reactions"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Redox involves electron transfer and oxidation-number change; non-redox does not.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given the reaction: C(s) + CO2(g) <=> 2CO(g). What is the equilibrium constant expression for the reaction?",
    "options": [
     "[CO]^2/[CO2]",
     "[CO]^2/[C][CO2]",
     "[C][CO2]/[CO]^2",
     "[CO2]^2/[C]"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). Pure solids are omitted from Kc, so Kc = [CO]^2/[CO2].",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which gas law describes the behavior of gases using the variables: temperature, volume, pressure and number of moles?",
    "options": [
     "Boyle's law",
     "Ideal gas law",
     "Combined gas law",
     "Avogadro's law"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Abrari past-paper bank (unofficial reconstruction)). PV = nRT (ideal gas law) uses P, V, n and T; combined gas law has no n.",
    "source": "Abrari unofficial EUEE past-paper bank, Chemistry 2017 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/chemistry-2017",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the difference between reversible and irreversible reactions?",
    "options": [
     "In reversible reactions, the reaction goes to completion.",
     "In irreversible reactions, there is a mixture of products and reactants.",
     "In reversible reactions, there is equilibrium between reactants and products.",
     "In irreversible reactions, there is equilibrium between reactants and products."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Reversible reactions reach dynamic equilibrium with reactants and products coexisting; irreversible reactions go essentially to completion.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2014 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the reactions all given below are in gaseous state. For which of the following reactions is Kp less than Kc?",
    "options": [
     "N2O4 <=> 2NO2",
     "2SO2 + O2 <=> 2SO3",
     "2H2 <=> H2 + I2",
     "N2 + O2 <=> 2NO"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Kp = Kc(RT)^delta-n; only B has delta-n = -1, so Kp < Kc. (Option C as printed in source appears garbled but delta-n = 0 either way.)",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2014 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The general formula for saturated monocarboxylic acids is",
    "options": [
     "RCOOH",
     "RCOR",
     "RCHO",
     "ROR"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Saturated monocarboxylic acids contain one -COOH group: RCOOH. RCOR is a ketone, RCHO an aldehyde, ROR an ether.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2014 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is enthalpy change? It is",
    "options": [
     "the amount of heat given out or absorbed in a reaction at constant pressure and volume",
     "the amount of heat absorbed in a reaction",
     "the amount of heat given out in a reaction",
     "the amount of heat given out or absorbed in a reaction at constant pressure"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Delta H is heat change at constant pressure.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2014 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is oxidation? Oxidation is",
    "options": [
     "the addition of electron(s) to the oxidizing agent",
     "the reduction of the oxidation state of the oxidizing agent",
     "the addition of hydrogen to a substance and the removal of oxygen from a substance",
     "the loss of electrons by a species, accompanied by an increase in oxidation number"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Oxidation is loss of electrons with increase in oxidation number; C describes reduction.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2014 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is meant by preferential discharge, if a number of ions are present in a solution? It means that the one which requires",
    "options": [
     "highest energy will be liberated first at a given electrode",
     "highest energy will be liberated last at a given electrode",
     "least energy will be liberated first at a given electrode",
     "least energy will be liberated last at a given electrode"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). The ion requiring least energy to discharge is liberated first at the electrode.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2014 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2014",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following sub atomic particle is used to determine chemical properties of elements?",
    "options": [
     "proton",
     "electron",
     "Nucleus",
     "Neutron"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Valence electrons take part in bonding and reactions, so electrons determine chemical properties.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Chemistry Unit 3 Structure of the Atom"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "An element has two isotopes with masses of 62.93 amu (69.17%) and 64.93 amu (30.83%). What is the average atomic mass?",
    "options": [
     "64.54 amu",
     "63.54 amu",
     "63.93 amu",
     "64.93 amu"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 62.93 x 0.6917 + 64.93 x 0.3083 = 63.55 amu, closest to 63.54 amu.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the effect of increasing atomic size on electronegativity down a group of periodic table?",
    "options": [
     "The electronegativity increases because the atomic energy level increases.",
     "The electronegativity increases because the atomic number increases.",
     "The electronegativity decreases because the atomic size increases.",
     "The electronegativity decreases because the atomic size decreases."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Down a group the valence shell is farther from the nucleus, so attraction for bonding electrons falls.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The periodic table contains two separate rows of inner transition elements located below the main table. These rows contain 14 elements each and belong to the 6th and 7th periods. Based on their position and electron configurations, which pair of element series correctly corresponds to 6th and 7th periods?",
    "options": [
     "Halogens, Nobel gas",
     "lanthanoids, actinoids",
     "chalcogens, halogens",
     "actinoids, halogens"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Lanthanoids are period 6 and actinoids period 7 f-block series. Options transcribed as printed (Halogens/Nobel).",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Chemistry Unit 4 Periodic Classification of Elements"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Aluminum reacts with a certain nonmetallic element, X to form a compound with the general formula AlX. Element X is a diatomic gas at room temperature. Element X must be",
    "options": [
     "sulfur",
     "fluorine",
     "Bromine",
     "Nitrogen"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Al is +3, so X must be -3 in AlX; nitrogen is diatomic N2 and forms nitride, AlN.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Ammonium ion (NH4+) is formed when ammonia (NH3) reacts with a hydrogen ion (H+). Which statement correctly analyzes the bond formed in the ammonium ion (NH4+)?",
    "options": [
     "All N-H bonds are ionic because the ion carries an overall positive charge.",
     "N-H bond is formed when nitrogen donates a lone pair of electrons to a hydrogen ion.",
     "N-H bonds are formed by transfer of electrons from hydrogen to nitrogen atom",
     "The positive charge causes all bonds in the ion to become nonpolar covalent bonds."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Nitrogen donates its lone pair to H+, a coordinate (dative) covalent bond.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student misunderstood that London dispersion forces are insignificant and can be ignored when predicting physical properties. Which of the following is the best to evaluate this claim?",
    "options": [
     "London forces exist only in gaseous molecules and not in liquids or solids.",
     "London forces are the strongest type of interaction found in all substances.",
     "London forces exist in all molecules and become significant in large atoms.",
     "London forces only occur in ionic compounds and have no effect on molecules."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Dispersion forces occur in all atoms/molecules and grow with size and polarizability.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Someone conducts an experiment by using a test tube with unknown compounds. If he/she touches the outer surface of the test tube during the reaction progress, he/she feels hot. This indicates the reaction that takes place in the test tube is ______.",
    "options": [
     "absorbed heat from the surroundings.",
     "released heat energy to the surroundings.",
     "the unknown compound evaporated to atmosphere",
     "heat is neither absorbed nor released during the reaction."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Feeling hot means heat was released to the surroundings: an exothermic reaction.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If a student uses 2 grams of copper (II) oxide and obtains 1.60 grams of copper after reduction, which of the following statements correctly describes its law of definite proportion?",
    "options": [
     "The ratio of copper to oxygen remains constant in the compound.",
     "The compound contains more amount of oxygen than before.",
     "The mass of copper depends on the volume of hydrogen gas used.",
     "The changes temperature changes the composition of the compound."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). A pure compound always contains its elements in a fixed mass ratio.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Why does the electron configuration of chromium (Cr) deviate from the expected [Ar] 4s2 3d4?",
    "options": [
     "Half-filled d-orbitals are more stable than incomplete filled.",
     "d-orbital of Chromium is more stable than s-orbital",
     "4s orbital is in the higher energy than 3d orbital.",
     "Electron fills the lower energy before higher energy."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Cr is [Ar] 4s1 3d5; the half-filled d subshell gives extra stability.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "On the gold foil experiment, most alpha particles passed straight through the foil while a few were strongly deflected. What conclusion can be drawn from this observation?",
    "options": [
     "Atoms are completely solid spheres and destructible.",
     "Most of the mass of an atom is evenly distributed.",
     "Electrons are embedded in a positive sphere of an atom.",
     "Atoms contain a small, dense, positively charged nucleus."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Most particles pass through empty space; rare large deflections show a small dense positive nucleus.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Chemistry Unit 3 Structure of the Atom"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements correctly relates wavelength, frequency, and speed of EMR in vacuum?",
    "options": [
     "Wavelength increases, frequency increases, speed decreases",
     "Wavelength decreases, frequency increases, speed constant",
     "Wavelength increases, frequency decreases, speed decreases",
     "Wavelength decreases, frequency decreases, speed constant"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). In vacuum c is constant and c = wavelength x frequency, so they vary inversely.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which combination represents all possible sets of quantum numbers for the 3d electrons?",
    "options": [
     "n=3, l=2, ml=-2,-1,0,1,2, ms=+/-1/2",
     "n=3, l=1, ml=-1,0,1, ms=+/-1/2",
     "n=3, l=2, ml=-3,-2,-1,0,1,2,3, ms=+1/2",
     "n=3, l=1, ml=-2,-1,0,1,2, ms=+/-1/2"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). For 3d, n=3 and l=2, so ml runs -2 to +2 and ms is +/-1/2.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given elements: O, Be, N, B, F: which is the correct increasing order of first ionization energy?",
    "options": [
     "Be < B < N < O < F",
     "F < B < Be < O < N",
     "N < B < O < Be < F",
     "B < Be < O < N < F"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). B is below Be (2p electron easier to remove) and O below N (paired 2p repulsion); F is highest.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Why is graphite a good conductor of electricity, while diamond (C) is not, even though both are forms of carbon allotropes?",
    "options": [
     "Graphite has delocalized electrons due to its hexagonal structure, while diamond does not",
     "Graphite is a metal having delocalized electron while diamond is a non-metal doesn't.",
     "Diamond has metallic bonding; while graphite forms ionic bond with each other.",
     "Both graphite and diamond have identical structures and conductivity randomly."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Graphite has delocalised electrons between layers; diamond's electrons are all in localised bonds.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When two chlorine atoms combine to form a chlorine molecule (Cl2), a covalent bond is formed due to the overlapping of atomic orbitals. Which orbital overlap is responsible for the formation of the bond in Cl2?",
    "options": [
     "Side-by-side overlaps of two p orbitals to forms a pi bond.",
     "End-to-end overlap of two p orbitals to forms a sigma bond.",
     "End-to-end overlaps of two s orbitals to forms a sigma bond.",
     "Side-by-side overlap of s orbital and p orbital forms a pi bond."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Each Cl has a half-filled 3p orbital; end-to-end overlap gives a sigma bond.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "You want to design a set of molecules whose central atoms all exhibit sp2 hybridization. Using the concept of molecular geometry and hybridization, which of the following groups of molecules could best satisfy this requirement?",
    "options": [
     "SO2, SO4^2-, C6H6",
     "CHCl3, C6H6, C2H4",
     "SO2, C6H6, C2H4",
     "CHCl3, SO2, C6H6"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). SO2, benzene carbons and ethene carbons each have steric number 3, sp2.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The molecule BF3 consists of a boron atom bonded to three fluorine atoms. Based on VSEPR theory what is the shape and bond angle of BF3?",
    "options": [
     "Tetrahedral 109.5 degree bond angles",
     "Trigonal planar with 120 degree bond angles",
     "Linear with 180 degree bond angles",
     "Bent with bond angles less than 120 degree"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Three bonding pairs and no lone pair on B give trigonal planar, 120 degrees.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements correctly describes Boyle's law?",
    "options": [
     "The volume of a gas is directly proportional to temperature at constant pressure.",
     "The pressure of a gas is inversely proportional to its volume at constant temperature.",
     "The pressure of a gas is directly proportional to the number of moles at constant temperature.",
     "The volume of a gas is directly proportional to pressure at constant temperature."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Boyle's law: P is inversely proportional to V at constant temperature.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following changes will generally increase the rate of a reaction?",
    "options": [
     "Decreasing temperature of the reaction.",
     "Decreasing concentration of reactants.",
     "Using powdered solids instead of large size.",
     "Removing a catalyst from the reaction."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Powdering increases surface area and collision frequency.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "How is the reaction quotient (Qc) related to equilibrium constant (Keq)?",
    "options": [
     "Qc < Kc after equilibrium",
     "Qc = Kc before equilibrium",
     "Qc = Kc at equilibrium",
     "Qc and Kc are not related"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). At equilibrium Qc equals Kc.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given the following compounds, what would be the correct decreasing order of boiling point? I. CH3CH2CH(CH3)CH2COOH II. CH3(CH2)4COOH III. CH3CH2C(CH3)2COOH",
    "options": [
     "I > III > II",
     "II > III > I",
     "III > I > II",
     "II > I > III"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). All are hexanoic acid isomers; more branching lowers surface area and boiling point: II > I > III.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In a redox reaction: MnO2 + 4HCl -> MnCl2 + Cl2 + 2H2O. Which of the following statements correctly identifies the roles of the reactants?",
    "options": [
     "MnO2 is the reducing agent because the oxidation state of Mn increases.",
     "HCl is the oxidizing agent because the oxidation state of Cl increases.",
     "MnO2 is the oxidizing agent because the oxidation state of Mn decreases",
     "HCl is the reducing agent because the oxidation state of H decreases."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Mn falls from +4 to +2, so MnO2 is reduced and is the oxidizing agent.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When 5.0 g of magnesium reacts with 20.0 g of oxygen gas according to the reaction: Mg(s) + O2(g) -> MgO(s), What is the mass of MgO that can be formed?",
    "options": [
     "8.3 g",
     "10.0 g",
     "16.7 g",
     "20.0 g"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 2Mg + O2 -> 2MgO; Mg is limiting, 5.0/24.3 = 0.206 mol MgO = 8.3 g.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A technician prepares a solution by dissolving 40 g of NaOH in enough water to make 500 mL of solution. What is the molarity (M) of this solution?",
    "options": [
     "1.0 M",
     "2.0 M",
     "0.5 M",
     "4.0 M"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 40 g NaOH = 1.0 mol in 0.500 L, so 2.0 M.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following oxides is classified as an amphoteric oxide?",
    "options": [
     "CaO",
     "SO2",
     "Al2O3",
     "CO2"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Al2O3 reacts with both acids and strong bases.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In a Galvanic cell consisting of Zinc and Copper electrodes, which of the following process occurs at the anode electrode?",
    "options": [
     "Reduction half-cell reaction takes place",
     "Copper ions are reduced to Copper metal.",
     "Electrons flow from Copper to Zinc.",
     "Zinc metal is oxidized to Zinc ions."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Zinc is the anode and is oxidised to Zn2+.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In the extraction of Iron using a blast furnace, what is the primary purpose of adding Limestone (CaCO3) to the furnace?",
    "options": [
     "Act as a reducing agent for the iron ore.",
     "Provide the heat necessary for the reaction.",
     "Remove impurities like silica (SiO2)",
     "Prevent the iron from re-oxidizing."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). CaO from limestone combines with silica to form slag.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the major limitation of the Arrhenius concept of acids and bases?",
    "options": [
     "It is limited to aqueous solutions",
     "It explains proton transfer",
     "It includes Lewis acid-base reactions",
     "It applies to non-aqueous solvents"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Arrhenius definitions require water as solvent.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A grade 12 student prepares 0.20 M aqueous solution of Acetic acid in the laboratory, according to the ionization equation given: CH3COOH(aq) <=> H+(aq) + CH3COO-(aq): Ka = 1.8 x 10^-5. Which of the following is the closest approximation of the hydrogen ion concentration? (sqrt(3.6) = 1.9)",
    "options": [
     "1.9 x 10^-3 M",
     "1.9 x 10^-8 M",
     "1.9 x 10^-5 M",
     "1.9 x 10^-4 M"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). [H+] = sqrt(Ka x C) = sqrt(1.8e-5 x 0.20) = 1.9e-3 M.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following procedures can NOT produce a buffer solution?",
    "options": [
     "Equal volume of 0.5M NaOH and 1M HCl solution are mixed.",
     "Equal volume of 0.5M NaOH and 1M CH3COOH solution are mixed.",
     "Equal volume of 1M CH3COONa and 1M CH3COOH solution are mixed.",
     "Equal volume of 1M NH3 and 0.5 M HCl solution are mixed."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Strong acid in excess over strong base leaves no weak conjugate pair, so no buffer.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A buffer solution is prepared using Acetic acid (CH3COOH) and its conjugate base Sodium acetate (CH3COONa). Under which condition will this buffer solution have maximum buffering capacity?",
    "options": [
     "pH = pKa",
     "[A-] = 10[HA]",
     "[HA] = 10[A-]",
     "pH = pOH"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Capacity is maximum when [HA] = [A-], i.e. pH = pKa.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A chemist compares electrolysis of dilute NaCl solution and concentrated NaCl solution using inert electrodes. The substance produced at anode electrode of dilute NaCl solution and concentrated NaCl solution are_____and_____respectively.",
    "options": [
     "Oxygen and chlorine.",
     "chlorine and chlorine",
     "hydrogen and chlorine",
     "Hydrogen and sodium"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Dilute: water is oxidised to O2; concentrated: Cl- is discharged as Cl2.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "An aqueous solution contains Ag+(aq) and Cu2+(aq) ions. Electrolysis is carried out using inert platinum electrodes. A constant current of 9.65 A is passed through the solution for 1000 seconds. Which metal will be deposited at the cathode and what mass will be deposited?",
    "options": [
     "Copper, 10.8 g",
     "Silver, 10.8 g",
     "Silver, 5.4 g",
     "Copper, 21.6 g"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Ag+ discharges first; charge = 9650 C = 0.10 mol electrons, depositing 0.10 mol Ag = 10.8 g.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A Galvanic cell constructed from a strip of magnesium metal dipped in a solution of magnesium sulfate and a strip of silver metal immersed in a solution of silver nitrate. Which of the following correctly represents the cell notation for this galvanic cell?",
    "options": [
     "Ag /Ag+ //Mg2+ / Mg",
     "Mg /Mg2+// Ag+ /Ag",
     "Mg /Mg2+/ Ag+ /Ag",
     "Ag / Ag+// Mg / Mg2+"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Anode (Mg) is written on the left, cathode (Ag) on the right, with // for the salt bridge.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A metal pipeline buried underground is protected from corrosion by attaching a more reactive metal such as magnesium. Why does magnesium protect the iron pipe?",
    "options": [
     "Magnesium decreases oxygen concentration around iron.",
     "Magnesium acts as a sacrificial anode and oxidizes first.",
     "Magnesium increases the potential of iron.",
     "Magnesium prevents electron movement."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). More reactive Mg oxidises preferentially as a sacrificial anode.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "At which stage of industrial manufacturing process of sulphuric acid, vanadium (V) oxide specifically required to ensure efficient industrial production?",
    "options": [
     "During the oxidation of sulfur dioxide to sulfur trioxide",
     "During the combustion of sulfur to produce sulfur dioxide",
     "During the dilution of oleum with water to form sulfuric acid",
     "During the reaction of sulfur trioxide with sulfuric acid to form oleum"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). V2O5 catalyses 2SO2 + O2 -> 2SO3 in the Contact process.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following fertilizers supplies the highest percentage of nitrogen to plants?",
    "options": [
     "Urea (CO(NH2)2)",
     "Urea Ammonium Nitrate (CO(NH2)2 + NH4NO3)",
     "Diammonium Phosphate (NH4)2HPO4",
     "Monoammonium Phosphate (NH4H2PO4)"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Urea is 28/60 = 46.7% nitrogen by mass, the highest listed.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following chemicals is commonly known as washing soda?",
    "options": [
     "NaHCO3",
     "Na2CO3.10H2O",
     "NaOH",
     "Na2SO4"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Washing soda is sodium carbonate decahydrate.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the molar mass of a polyethylene sample, [-CH2-CH2-]n, when n = 4600?",
    "options": [
     "1.288 x 10^3 g/mol",
     "1.288 x 10^5 g/mol",
     "1.196 x 10^3 g/mol",
     "1.196 x 10^4 g/mol"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Repeat unit 28 g/mol x 4600 = 128800 g/mol = 1.288 x 10^5 g/mol.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following polymer-monomer pairs is INCORRECTLY matched?",
    "options": [
     "Teflon - Propylene",
     "PVC - Chloroethene",
     "Plexiglass - methyl methacrylate",
     "Bakelite - phenol and formaldehyde"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Teflon's monomer is tetrafluoroethene, not propylene.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For the electrolysis of aqueous copper (II) sulfate solution using graphite electrode, what substances are produced at anode and cathode electrode respectively and their ratio?",
    "options": [
     "Cu and O2 are produced in a mol ratio of 2:1",
     "H2 and O2 are produced in a mol ratio of 1:1",
     "H2 and O2 are produced in a mol ratio of 2:1",
     "O2 and Cu are produced in a mol ratio of 1:2"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Anode: O2 from water; cathode: Cu. Net 2CuSO4 + 2H2O -> 2Cu + O2 + 2H2SO4, ratio O2:Cu = 1:2.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following sample routine correctly indicates the extraction of copper from its principal ore?",
    "options": [
     "Concentration of ores -> Roasting -> Reduction -> Purification",
     "Concentration of ores -> Purification -> Roasting -> Reduction",
     "Purification -> Roasting -> Reduction -> Concentration of ores",
     "Concentration of ores -> Roasting -> Purification -> Reduction"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Concentration, roasting, reduction to blister copper, then electrolytic purification.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is TRUE about a homologous series?",
    "options": [
     "A group of compounds with different functional groups",
     "A group of isomers with the same boiling point",
     "Compounds with different molecular masses but the same formula",
     "Hydrocarbons where each member differs from the next by a repeating unit -CH2"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Members share a functional group and differ by CH2.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The following reaction can be used for the synthesis of CH3CH=CHCH3 as a desired product: CH3CH2CHBrCH3 + CH3S- -> CH3CH=CHCH3 + CH3SH + Br-. What is the atom economy for the above reaction?",
    "options": [
     "80%",
     "48%",
     "56%",
     "30.4%"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Desired product 56 g/mol; reactants 137 + 47 = 184 g/mol; 56/184 x 100 = 30.4%.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 3 answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/37a73bd3/Grade-12-Chemistry_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one is a step-growth polymer?",
    "options": [
     "Polyester",
     "PTFE",
     "Polystyrene",
     "PVC"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Polyester forms by condensation of diacid and diol, a step-growth process.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "All of the following are thermoplastic polymers; except:",
    "options": [
     "Polyethylene",
     "Nylon",
     "Bakelite",
     "Dacron"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Bakelite is a cross-linked thermoset; the others soften on heating.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "All of the following are addition polymer; except:",
    "options": [
     "Dacron",
     "PVC",
     "Polypropylene",
     "PMMA"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Dacron (PET) is a condensation polyester; the others are addition polymers.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which polymer is sold under the trade name Lucite or Plexiglas?",
    "options": [
     "PTFE",
     "PET",
     "PMMA",
     "Nylon-66"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Lucite/Plexiglas is poly(methyl methacrylate), PMMA.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one is the use of Teflon?",
    "options": [
     "It is used as airplane windows.",
     "It is used for making pipes and raincoats.",
     "It is used for making parachutes and ropes.",
     "It is used for coating cooking utensils."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). PTFE's non-stick surface is used to coat cookware.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The widely used PVC is a polymerized product of ______",
    "options": [
     "CH2 = CH2",
     "CH2 = CCl2",
     "CH2Cl - CH2Cl",
     "CH2 = CHCl"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). PVC is poly(vinyl chloride), from CH2=CHCl.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2018 E.C. version 2 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2018-version-2",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The masses of different substances, liberated or deposited by the same amount of electricity, are proportional to their equivalent masses. This statement is ______.",
    "options": [
     "Faraday's first law of electrolysis",
     "the law of definite proportion",
     "Faraday's second law of electrolysis",
     "the law of multiple proportion"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Danulearn EUEE 2018 E.C. Chemistry past paper (site states past paper; answers verified independently)). That is Faraday's second law of electrolysis.",
    "source": "Danulearn EUEE 2018 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2018/",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A cell containing AlCl3 as an electrolyte is placed in series with another cell containing AgNO3 as an electrolyte. What mass of Ag is deposited when 18 g of Al is deposited at the cathode electrode? (MAg = 108 g/mol and MAl = 27 g/mol)",
    "options": [
     "36 g",
     "24 g",
     "216 g",
     "72 g"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Danulearn EUEE 2018 E.C. Chemistry past paper (site states past paper; answers verified independently)). 18 g Al = 0.667 mol, needing 2.0 mol electrons; that deposits 2.0 mol Ag = 216 g.",
    "source": "Danulearn EUEE 2018 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2018/",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Nitric acid is a colorless fuming liquid with a boiling point of 83°C. However, it turns yellow as it stays for a long time. Which of the following accounts for the observed property of nitric acid?",
    "options": [
     "NO3-",
     "NO2",
     "NO2-",
     "NO"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Danulearn EUEE 2018 E.C. Chemistry past paper (site states past paper; answers verified independently)). Decomposition gives brown/yellow NO2 dissolved in the acid.",
    "source": "Danulearn EUEE 2018 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2018/",
    "year": "2018 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the concentration of hydrogen ion in a solution of 0.1 M nicotinic acid, HC6H4NO2, at 25°C? (Ka = 1.4x10^-5)",
    "options": [
     "1.2x10^-5 M",
     "1.2x10^-3 M",
     "1.4x10^-5 M",
     "1.4x10^-6 M"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Danulearn EUEE 2018 E.C. Chemistry past paper (site states past paper; answers verified independently)). [H+] = sqrt(Ka x C) = sqrt(1.4e-5 x 0.1) = 1.2e-3 M.",
    "source": "Danulearn EUEE 2018 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2018/",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student performs an experiment to distinguish different oxides. He/she puts 100 mL KI solution into four different test tubes and acidifies each with 10 drops of dilute H2SO4 solution. A spatula full of CaO is added to the first tube, Al2O3 to the second, Na2O2 to the third, and P4O10 to the fourth. Finally, 10 mL of starch solution is added to each. In which test tube will a color change be observed? In the test tube that contains",
    "options": [
     "Test tube 2",
     "Test tube 1",
     "Test tube 3",
     "Test tube 4"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Danulearn EUEE 2018 E.C. Chemistry past paper (site states past paper; answers verified independently)). Na2O2 is an oxidising peroxide; it oxidises I- to I2, which turns starch blue-black.",
    "source": "Danulearn EUEE 2018 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2018/",
    "year": "2018 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What are the molecular formulae of an alkene and alkyne containing seven carbon atoms, respectively?",
    "options": [
     "C7H14 and C7H12",
     "C7H16 and C7H14",
     "C7H14 and C7H16",
     "C7H12 and C7H14"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Alkene CnH2n gives C7H14; alkyne CnH2n-2 gives C7H12.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the CORRECT method of preparation of alkenes in the laboratory?",
    "options": [
     "Alkylation of sodium acetylide with a primary alkyl halide.",
     "Heating of sodium salt of an organic acid with soda lime.",
     "Reaction of halogenated alkane with sodium.",
     "Dehydration of alcohols with concentrated sulfuric acid."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Acid dehydration of an alcohol removes water and forms the C=C bond.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the molecular formula and IUPAC name of a saturated monocarboxylic acid having six carbon atoms?",
    "options": [
     "C5H11COOH, heptanoic acid",
     "C6H13COOH, heptanoic acid",
     "C5H11COOH, hexanoic acid",
     "C6H13COOH, hexanoic acid"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Count the COOH carbon: C5H11COOH has six carbons in total, hexanoic acid.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "During summer, the average value for the temperature measured in a certain chemistry laboratory is 298.15 K. How many decimal places are there in the measured value?",
    "options": [
     "5",
     "3",
     "2",
     "1"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). 298.15 has two digits after the decimal point.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student collected four beakers in his/her laboratory and added some small amounts of the following: naphthalene to the first, graphite to the second, iodine to the third and alcohol to the fourth. If they added equal volume of water to each of the above beakers and shake each beaker, which of the following will be their observation?",
    "options": [
     "There will be dissolution in the first three beakers.",
     "Water will dissolve iodine rather than graphite.",
     "Water will dissolve the whole given chemicals in the four beakers.",
     "There will be dissolution of alcohol in the fourth beaker."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Only alcohol is miscible with water; naphthalene, graphite and iodine do not dissolve appreciably.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following explanations about reversible and irreversible reactions is CORRECT?",
    "options": [
     "A reaction that has only a forward reaction or a reverse reaction is known as a reversible chemical reaction.",
     "A reaction that proceeds from reactant to product and from product to reactant is known as an irreversible reaction.",
     "Chemical reactions that proceed only towards the formation of a product are known as irreversible reactions.",
     "Chemical reactions that proceed only towards the formation of a product are known as reversible reactions."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Irreversible reactions proceed in one direction only, to products.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the following three steps: Step 1 : Electrolysis of water and fractional distillation of air Step 2 : Passing hot mixture of gases through a condenser Step 3 : Introducing hydrogen and nitrogen gases in a chamber containing iron particles at a temperature of 300 - 500 °C and a pressure of 15 - 25 MPa Which of the following is the CORRECT sequence involved during the industrial production of ammonia using the Haber process?",
    "options": [
     "Step 1 -> Step 3 -> Step 2",
     "Step 2 -> Step 3 -> Step 1",
     "Step 2 -> Step 1 -> Step 3",
     "Step 1 -> Step 2 -> Step 3"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Obtain H2/N2, react over iron catalyst, then condense out ammonia.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is a physical property of nitric acid, HNO3?",
    "options": [
     "On exposure to light, it turns brown.",
     "Nitric acid is a corrosive chemical.",
     "Nitric acid has a pungent smell.",
     "It forms large number of salts."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Smell is physical; turning brown, corrosiveness and salt formation are chemical.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the CORRECT explanation about herbicides?",
    "options": [
     "Selective herbicides control specific weed species, leaving the desired crop unharmed.",
     "Organochlorine compounds are the most common herbicide substances.",
     "Herbicides are substances that are used to control unwanted insects.",
     "Herbicides are substances that are used to enhance the growth of important plants."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Selective herbicides kill specific weeds while sparing the crop.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following synthetic polymers is used to make squeeze bottles, plastic wrapping and electrical insulation?",
    "options": [
     "Polypropylene",
     "Polymethyl methacrylate",
     "Polyvinylchloride",
     "Polyethylene"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Polyethylene is used for squeeze bottles, wrapping film and insulation.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following descriptions of the property of a covalent compound is CORRECT?",
    "options": [
     "Covalent compounds have low melting and boiling points.",
     "Most covalent compounds are solids at room temperature.",
     "Most covalent compounds are soluble in water.",
     "Covalent compounds are non-volatile."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Simple molecular covalent compounds have weak intermolecular forces, so low melting/boiling points (giant covalent structures are the exception).",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 9 Chemistry Unit 5 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The hybridization of the central atom xenon (Xe) in xenon tetraflouride, XeF4, is sp3d2. Which of the following is the shape of XeF4?",
    "options": [
     "Octahedral",
     "Square planar",
     "Tetrahedral",
     "Seesaw shape"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). XeF4 has 4 bonding pairs and 2 lone pairs opposite each other: square planar. Spelling as printed.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the following reaction between nitrogen (N2) and oxygen (O2): N2(g) + O2(g) -> 2NO(g) If the rate of disappearance of N2 is 2.5 x 10^-6 M/s, what is the rate of reaction for the formation of NO?",
    "options": [
     "5.0 x 10^-6 M/s",
     "1.25 x 10^-3 M/s",
     "2.50 x 10^-3 M/s",
     "2.50 x 10^-6 M/s"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). 2 mol NO form per mol N2 used, so rate = 2 x 2.5e-6 = 5.0e-6 M/s.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is a Lewis acid?",
    "options": [
     "SO4^2-",
     "SO3^2-",
     "BF3",
     "NH3"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). BF3 has an incomplete octet and accepts an electron pair.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The shift in the position of equilibrium caused by the addition of an ion already involved in the reaction is known as _________.",
    "options": [
     "common-ion effect",
     "buffer-ion effect",
     "hydrolysis-effect",
     "titration-effect"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Adding a common ion shifts the equilibrium: the common-ion effect.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is CORRECT about equivalents of acids and bases?",
    "options": [
     "The volume of an acid or base required to reach equivalence point during acid-base titration reaction.",
     "The number of moles of an acid or base required to form a one molar aqueous acidic or basic solution.",
     "It is the amount of a substance that is required to react with one mole of hydroxide ions in redox reactions.",
     "It is the amount of a substance that is required to react with one mole of hydrogen ions in acid-base reactions."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). One equivalent supplies or reacts with one mole of H+.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A 250 mL solution is formed from 24.5 g of sulfuric acid (H2SO4). What is the normality of this solution? (Mol. wt. H2SO4 = 98 g/mol)",
    "options": [
     "4.00 N",
     "2.00 N",
     "0.250 N",
     "0.125 N"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). 24.5/98 = 0.25 mol = 0.50 equivalents in 0.250 L, so 2.00 N.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following reaction is used for the preparation of bases?",
    "options": [
     "Reaction of metal hydroxides with dilute acids.",
     "Reaction of active metal oxides with water",
     "Heating of a salt with a non-volatile acid.",
     "Heating of carbonates with dilute acids."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Active metal oxides react with water to give metal hydroxides.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following salts is used in the treatment of waste water?",
    "options": [
     "CaCO3",
     "BaSO4",
     "FeCl3",
     "KNO3"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). FeCl3 acts as a coagulant in water/wastewater treatment.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student prepared two beakers, each containing 100 mL of water. The student dissolved 10 mL of concentrated HCl in the first beaker and 10 mL of concentrated CH3COOH in the second beaker, which of the following would occur in the solution?",
    "options": [
     "In the first beaker, a large fraction of HCl dissociates into ions and in the second beaker, a small fraction of CH3COOH dissociates into ions.",
     "In the first beaker, a small fraction of HCl dissociates into ions and in the second beaker, a large fraction of CH3COOH dissociates into ions.",
     "There is no dissociation or ionization of the HCl and CH3COOH in both the first and second beakers.",
     "The amount of HCl dissociated in the first beaker and the amount of CH3COOH dissociated in the second beaker are identical."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). HCl is a strong acid, almost fully dissociated; acetic acid is weak, only slightly dissociated.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the following five-steps during the extraction of aluminum from its bauxite ore by the Hall process: I. Treating the mixture of an aqueous solution of sodium silicate and aluminate with an acid II. Heating aluminum oxide strongly in a furnace III. Heating the ore with sodium hydroxide solution IV. Conversion of aluminum oxide to soluble sodium aluminate V. Electrolysis of molten mixture of cryolite and aluminum oxide Which of the following is the CORRECT sequence of production?",
    "options": [
     "III, IV, I, II and V",
     "IV, II, I, III and V",
     "V, I, II, IV and III",
     "II, I, III, IV and V"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Dissolve ore in NaOH, form aluminate, precipitate/purify, heat to Al2O3, then electrolyse in cryolite.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following food preservation methods leaves a product without loss of aroma or flavor?",
    "options": [
     "Vacuum-packing",
     "Freeze-drying",
     "Freezing",
     "Melting"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Freeze-drying best preserves aroma and flavour.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The electronic configuration of an element in the periodic table is 1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p5. In which block does this element belong?",
    "options": [
     "f-block",
     "d-block",
     "p-block",
     "s-block"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). The last electron enters a p orbital, so it is p-block (bromine).",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is CORRECT about the formation of a covalent bond? A covalent bond is formed",
    "options": [
     "between positively and negatively charged ions.",
     "between mobile and stationary electrons.",
     "by the sharing of valence electrons.",
     "by the transfer of valence electrons."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Covalent bonds form by sharing valence electron pairs.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 9 Chemistry Unit 5 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The molecule of carbon tetrachloride (CCl4) has four polar (C-Cl) bonds. However, CCl4 is a non-polar molecule. Which of the following explains the reason for the observed property of CCl4?",
    "options": [
     "The molecule is non-polar because of the presence of four polar C-Cl bonds in the molecule.",
     "The molecule is non-polar because of the difference in electronegativity between carbon and chlorine.",
     "Even though the bond in CCl4 is polar, the net dipole moment of the molecule is different from zero.",
     "Even though the bond in CCl4 is polar, the net dipole moment of the molecule is zero."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Tetrahedral symmetry makes the four bond dipoles cancel; net dipole is zero.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is CORRECT about the phase change observed in water?",
    "options": [
     "Water starts to evaporate at the boiling point and condenses at the melting point.",
     "When a solid ice is heated, it is changed to liquid water without melting.",
     "At the boiling point temperature, water exists in three different physical states.",
     "At the melting point of ice, the temperature remains constant."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). During melting, added heat breaks the lattice at constant temperature.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given the symbols of the three subatomic particles; electrons (e-), protons (p+) and neutrons (n0), which of the following is the CORRECT comparison of the absolute masses of protons, electrons and neutrons?",
    "options": [
     "Mass of e- > mass of p+ = mass of n0",
     "Mass of e- = mass of p+ > mass of n0",
     "Mass of e- < mass of p+ < mass of n0",
     "Mass of e- > mass of p+ > mass of n0"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Electron is lightest; neutron is slightly heavier than proton.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 9 Chemistry Unit 3 Structure of the Atom"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In the modern periodic table, what is the name of the group that contains the most electronegative elements?",
    "options": [
     "Alkali",
     "Halogens",
     "Chalcogens",
     "Noble gases"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Halogens, including fluorine, are the most electronegative group.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 9 Chemistry Unit 4 Periodic Classification of Elements"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A given element has atomic number of 55 and mass number of 133. Which of the following describes CORRECTLY the property of this element?",
    "options": [
     "The non-metallic character of the element is high.",
     "The metallic character of the element is high.",
     "The element has high electron affinity.",
     "The element has high electronegativity."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Z=55 is caesium, an alkali metal with very high metallic character.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 9 Chemistry Unit 4 Periodic Classification of Elements"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "At a certain temperature the following reaction has an equilibrium constant Kc = 12.4. N2(g) + 3H2(g) <=> 2NH3(g) If [N2] = 2.0 M, [H2] = 2.0 M and [NH3] = 10.0 M, to which direction will the reaction proceed to reach equilibrium?",
    "options": [
     "The reaction will proceed to the reverse direction.",
     "The reaction is at a chemical equilibrium.",
     "The equilibrium is independent of the concentration.",
     "The reaction will proceed to the forward direction."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Q = 10^2/(2.0 x 2.0^3) = 6.25, which is less than Kc 12.4, so it proceeds forward.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Upon standing long, \"Tella\" or \"Tej\" turns sour. Which of the following is the CORRECT explanation for the observed effect?",
    "options": [
     "The reduction of alcohol to an acid.",
     "The oxidation of alcohol to an acid.",
     "Addition reaction of alcohol with an acid.",
     "Decomposition reaction of alcohol."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Ethanol is oxidised by air/bacteria to ethanoic acid, giving the sour taste.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student is interested in determining the content of a leaf from his/her environment and performed the following: Step: 1 He/she dried the leaves up in sun light Step: 2 Evaluated the work and draw conclusions Step: 3 Collected leaves from the tree around his village Step: 4 He/she boiled the leaves and collected the leaves extracted Step: 5 Analyze the content of the leaves extracted using an instrument Which of the following is the CORRECT procedure if a student developed an experimental skill?",
    "options": [
     "Steps: 3 -> 5 -> 4 -> 1 -> 2",
     "Steps: 3 -> 4 -> 1 -> 5 -> 2",
     "Steps: 3 -> 1 -> 4 -> 5 -> 2",
     "Steps: 3 -> 1 -> 5 -> 4 -> 2"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Collect, dry, extract, analyse, then conclude.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the core electron configuration of the metal ion in ferric sulfate, Fe2(SO4)3? (Atomic Number of Fe = 26)",
    "options": [
     "[Ar]4s2 3d6",
     "[Ar]4s1 3d6",
     "[Ar]3d6",
     "[Ar]3d5"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Iron is Fe3+ here; remove 4s electrons first, leaving [Ar]3d5.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is peroxide?",
    "options": [
     "ZnO",
     "FeO",
     "K2O",
     "CaO2"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). CaO2 contains the peroxide ion O2^2-.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Among the following which one is a ternary acid?",
    "options": [
     "HBr",
     "HCl",
     "H2SO4",
     "H2S"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). H2SO4 contains three elements (H, S, O); the others are binary acids.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 10 Chemistry Unit 3 Important Inorganic Compounds"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is CORRECT about molten electrolytes and aqueous electrolytes?",
    "options": [
     "The possible half reactions in molten electrolytes are more compared to aqueous electrolytes.",
     "Both molten and aqueous electrolytes involve preferential discharge of ions at each electrode.",
     "An electrolyte that conducts electricity when dissolved in a certain liquid is molten electrolyte.",
     "During the electrolysis of a molten electrolyte, the reduction of cations occurs at the cathode."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). In electrolysis cations are always reduced at the cathode.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is NOT the industrial application of electrochemistry?",
    "options": [
     "Electrolytic refining",
     "Electroplating",
     "Electromagnetism",
     "Electro synthesis"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Electromagnetism is not an electrochemical application.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student added 25 mL of AgNO3 solution to a beaker and weighed the mass of the beaker and its content as m1. He/she added 50 mL of a saturated solution of NaCl into the second beaker and weighed the mass of the beaker and its content as m2. Finally, he/she mixed the two solutions and weighed the mass of the resulting solution with the two beakers and recorded as m3. If he/she found that m1 = m2, which one of the following laws is investigated by this trial?",
    "options": [
     "Law of definite composition",
     "Law of multiple proportions",
     "Law of conservation of energy",
     "Law of conservation of mass"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Comparing mass before and after mixing tests conservation of mass.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given the following reaction: CaCO3 + HCl -> CaCl2 + CO2 + H2O (unbalanced) If 40 g of CaCO3 reacts with 30 g of HCl, which substance is the limiting and which is the excess reagent? (Atomic Mass: Ca=40 g/mol, C=12 g/mol, O=16 g/mol, H=1 g/mol and Cl=35.5 g/mol)",
    "options": [
     "HCl is limiting and CaCl2 is excess reagents.",
     "HCl is limiting and CaCO3 is excess reactants.",
     "CaCO3 is limiting and CaCl2 is excess reagents.",
     "CaCO3 is limiting and HCl is excess reactants."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). 40 g CaCO3 = 0.40 mol needs 0.80 mol HCl = 29.2 g; 30 g HCl is in excess, CaCO3 limiting.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A sample of a certain gas has a volume of 100 L at 27 °C and 750 torr. The gas is expanded to a volume of 250 L at 200 torr. What is the final temperature of the gas?",
    "options": [
     "-83 °C",
     "-73 °C",
     "-17 °C",
     "-273 °C"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). T2 = 300 x (200x250)/(750x100) = 200 K = -73 °C.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is a CORRECT explanation of the given term?",
    "options": [
     "Boiling point is the temperature at which the vapor pressure of the liquid equals the atmospheric pressure.",
     "Condensation is the process by which a liquid changes to a gas at the boiling point of the liquid.",
     "Normal boiling point is the temperature at which the liquid starts to be converted to the gaseous state.",
     "Heat of vaporization is the energy required to convert one gram of a solid to a gas at its boiling point."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Boiling occurs when vapour pressure equals external (atmospheric) pressure.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is a monomer of natural rubber?",
    "options": [
     "Ethylene terephthalate",
     "Styrene",
     "Hexamethylene diamine",
     "Isoprene"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Natural rubber is polyisoprene.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The component of the environment consisting earth's upper outer most skin, and accessible to human beings is known as _____.",
    "options": [
     "biosphere",
     "lithosphere",
     "hydrosphere",
     "atmosphere"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). The lithosphere is Earth's solid outer skin.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given the following heterogeneous reaction: CaCO3(s) <=> CaO(s) + CO2(g) What is the equilibrium constant expression for the above reaction?",
    "options": [
     "Kc = [CaO][CO2]",
     "Kc = [CaO][CO2]/[CaCO3]",
     "Kc = [CO2]",
     "Kc = [CaO]/[CaCO3]"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Pure solids are omitted from Kc; only CO2(g) remains.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements is CORRECT regarding the properties of monocarboxylic acids?",
    "options": [
     "Carboxylic acids react with active metals to form salt and hydrogen gas.",
     "The hydrolysis of carboxylic acids in water produces an ester and water.",
     "Carboxylic acids react with strong bases to form esters and water.",
     "Heating of carboxylic acid with alcohol produces salt and water."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Active metals displace hydrogen from carboxylic acids, forming a salt and H2.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A water molecule has two bond pairs and two lone pairs of electrons. Which of the following is CORRECT about these pairs of electrons?",
    "options": [
     "The repulsion between the two bonding pairs is greater than the repulsion between the two lone pairs.",
     "The repulsion between the two lone pairs is greater than the repulsion between the two bonding pairs.",
     "Bonding pair - lone pair repulsion is greater than lone pair - lone pair repulsion.",
     "Lone pair - lone pair repulsion is exactly identical with bonding pair - bonding pair repulsion."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Repulsion order: lone-lone > lone-bond > bond-bond.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following CORRECTLY describes conjugate acids and conjugate bases?",
    "options": [
     "Conjugate acid is a species formed after a removal of a proton from a base whereas conjugate base is formed after addition of proton to an acid.",
     "Conjugate base is a species formed after removal of a proton from an acid whereas conjugate acid is formed after addition of a proton to a base.",
     "Conjugate acid has one fewer hydrogen and one more minus charge than the corresponding acid.",
     "Conjugate base has one more hydrogen and one fewer minus charge than the corresponding base."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)). Acid minus H+ gives its conjugate base; base plus H+ gives its conjugate acid.",
    "source": "Gobezoch Grade 12 Chemistry National Exam 2016 E.C. (site states national exam questions; answers verified independently)",
    "sourceUrl": "https://gobezoch.com/exams/chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the product of fractional distillation of crude oil?",
    "options": [
     "Producer gas",
     "Naphthalene",
     "Water gas",
     "Kerosene"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Kerosene is a crude-oil fraction; producer/water gas are made from coke.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2016 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2016",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the CORRECT Lewis electron -dot symbol of MgO? (Atomic number: Mg = 12 and O = 8)",
    "options": [
     "Mg+ : .. O : .. 2-",
     "Mg+2 : .. O : .. -",
     "Mg+ : .. O : .. -",
     "Mg+2 : .. O : .. 2-"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Mg transfers two electrons to O, giving Mg2+ and O2- with an octet. Dot notation as printed in source.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2016 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2016",
    "year": "2016 E.C.",
    "topic": "Grade 9 Chemistry Unit 5 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The number of significant figures obtained by addition of 300.53 and 2.507 is:",
    "options": [
     "7",
     "5",
     "6",
     "4"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Sum 303.037 rounds to two decimal places, 303.04, which has 5 significant figures.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2016 E.C. Tigray (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2016-tigray",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Digits that make measurements certain plus one of uncertain values are known as _____.",
    "options": [
     "scientific notation",
     "decimal places",
     "significant figures",
     "conversion factors"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Significant figures are the certain digits plus one estimated digit.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2016 E.C. Tigray (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2016-tigray",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "\"Both the position and the momentum of an electron in atom cannot be determined at the same time\", this is the statement of the:",
    "options": [
     "Bohr's theory",
     "de-Broglie's statement",
     "Planck's theory",
     "Heisenberg's uncertainty principle"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). That is Heisenberg's uncertainty principle.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2016 E.C. Tigray (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2016-tigray",
    "year": "2016 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is CORRECT according to Hund's rule?",
    "options": [
     "The lowest energy electron configuration for degenerate orbitals is the one with the maximum number of unpaired valence electrons",
     "No two electrons in a multi-electron atom have the same set of four quantum numbers; principal, secondary, magnetic and spin",
     "The most stable atomic structures are those in which the electrons are in the lowest energy orbitals available",
     "Electrons in an atom move in a circular orbits called stationary states and have a dual nature, particle and wave"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Hund's rule: degenerate orbitals fill singly first, maximising unpaired electrons.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2016 E.C. Tigray (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2016-tigray",
    "year": "2016 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the pOH of pure water at 37°C, where Kw equals 2.5 x 10^-14 and its pH is 6.8?",
    "options": [
     "6.8",
     "7.2",
     "8.8",
     "8.2"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). In pure water [H+] = [OH-], so pOH = pH = 6.8 (pH+pOH=14 only at 25°C).",
    "source": "Temari.et Chemistry 2016 E.C. natural science entrance exam answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/af62bf62/Grade-12-Chemistry_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the scientific notation for 0.000055?",
    "options": [
     "55 x 10^(-7)",
     "5.5 x 10^(-6)",
     "5.5 x 10^(-5)",
     "5.5 x 10^(-4)"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). 0.000055 = 5.5 x 10^-5.",
    "source": "Temari.et Chemistry 2016 E.C. natural science entrance exam answer-key PDF (site states real entrance questions; Temari-generated key, not official EAES)",
    "sourceUrl": "https://content.temari.et/past-papers/af62bf62/Grade-12-Chemistry_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "From the assumption of kinetic molecular theory of gases, which of the following is CORRECT?",
    "options": [
     "The pressure of a gas is the effect of the negligible volume of the gas compared to the total volume of the gas.",
     "The average kinetic energy of gas particles is inversely proportional the absolute temperature of the gas.",
     "There are some forces of attraction or repulsion between gas particles.",
     "Under ordinary conditions, the total volume of gas molecules is much smaller than the total volume of gas."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., WeLearn Grade 12 Chemistry entrance exam 2016 E.C. Natural Science (site states official EAES-set paper; not an official EAES publication)). Kinetic theory assumes gas particle volume is negligible compared with the container volume.",
    "source": "WeLearn Grade 12 Chemistry entrance exam 2016 E.C. Natural Science (site states official EAES-set paper; not an official EAES publication)",
    "sourceUrl": "https://welearn.et/exam-prep/esslce-chemistry-2016-natural-science/",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is a colorless, flammable volatile liquid and miscible with non-polar solvents?",
    "options": [
     "Methane",
     "Methanol",
     "Ethanol",
     "Benzene"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Benzene is a colourless, volatile, flammable non-polar liquid, miscible with non-polar solvents.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following petroleum products is used as a solvent and in dry cleaning?",
    "options": [
     "Diesel oil",
     "Paraffin wax",
     "Petroleum ether",
     "kerosene"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Petroleum ether is a low-boiling solvent used in dry cleaning.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is NOT TRUE about laboratory preparation of ethylene by dehydration of ethanol?",
    "options": [
     "The collected ethylene gas in the experiment decolorizes alkaline KMnO4.",
     "Combustion of ethylene produces a non-luminous flame.",
     "Concentrated sulphuric acid is used as a dehydrating agent.",
     "The collected ethylene gas in the experiment decolorizes Br2 in CCl4."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Ethene burns with a luminous, smoky flame, not a non-luminous one. Formulae normalised from source spacing (KMnO4, CCl4).",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is an essential nutrient of plants?",
    "options": [
     "Potassium",
     "Sodium",
     "Lead",
     "Aluminum"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Potassium is a primary macronutrient for plants.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In a kinetic experiment, a student placed crystals of iodine in a closed reaction vessel, introduced a given quantity of hydrogen gas, and collected data to calculate the rate of formation of hydrogen iodide. What would be the effect obtained on the rate of the reaction, if the student takes more amount of iodine from that used in the first experiment?",
    "options": [
     "The rate of the reaction will be constant.",
     "The formation of hydrogen iodide will be decreased.",
     "It lowers the rate of the reaction.",
     "It speeds up the rate of the reaction."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Solid iodine's activity/concentration is constant, so adding more solid does not change the rate (exam's intended point).",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following CORRECTLY relates the vapor pressure of a liquid with its boiling point? Boiling point is",
    "options": [
     "the temperature at which the kinetic energy of molecules is much less than the intermolecular force.",
     "the temperature at which molecules present in the vapor phase go back to the liquid state.",
     "the temperature at which the vapor pressure becomes equal to the external pressure.",
     "the temperature at which all the three physical state co-exist."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Boiling point is where vapour pressure equals external pressure.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is an intensive physical property of matter?",
    "options": [
     "Mass",
     "Volume",
     "Length",
     "Density"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Density does not depend on amount of substance; mass, volume and length do.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015-version-1",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "All of the following have four significant figures except",
    "options": [
     "0.05040",
     "0.0012",
     "09.060",
     "1.005"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). 0.0012 has only two significant figures; leading zeros are not significant.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015-version-1",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is correct?",
    "options": [
     "1 L = 1 dm3",
     "1 L = 10 dm3",
     "10 L = 1 dm3",
     "1 L = 1 m3"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). One litre equals one cubic decimetre.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015-version-1",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the first step of the scientific method?",
    "options": [
     "Performing an experiment",
     "Forming a hypothesis",
     "Making observation",
     "Predicting the result of an experiment"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Observation comes first, then hypothesis and experiment.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015-version-1",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The equivalent temperature value in Fahrenheit scale for 50°C is",
    "options": [
     "122",
     "50",
     "100",
     "90"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). F = 50 x 9/5 + 32 = 122.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015-version-1",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is possible while doing an experiment?",
    "options": [
     "Washing hand with soap",
     "Smelling chemicals",
     "Dangling hair",
     "Chewing gum"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Temari.et past paper). Washing hands is the safe practice; the others are laboratory hazards.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2015 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2015-version-1",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider this equilibrium system: CO(g) + Fe3O4(s) <=> CO2(g) + 3FeO(s). Which of the following disturbances shift the equilibrium position to the right?",
    "options": [
     "Removing CO2(g)",
     "Removing CO(g)",
     "Removing FeO(s)",
     "Adding Fe3O4(s)"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)). Removing a gaseous product shifts equilibrium right; solids do not affect the position.",
    "source": "Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2015/",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following resulted from interaction of the atomic orbitals of bonding atoms to produce new electron distribution associated with the entire molecule?",
    "options": [
     "Hybrid orbital",
     "Molecular orbital",
     "Electron orbit",
     "Bohr orbit"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)). Combining atomic orbitals gives molecular orbitals spread over the molecule.",
    "source": "Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2015/",
    "year": "2015 E.C.",
    "topic": "Grade 11 Chemistry Unit 2 Chemical Bonding"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which type of organic substances would be produced by heating a mixture of a carboxylic acid and an alcohol in the presence of H2SO4?",
    "options": [
     "Ketones",
     "Aldehydes",
     "Esters",
     "Ethers"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)). Acid + alcohol with acid catalyst gives an ester (Fischer esterification).",
    "source": "Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2015/",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is the reducing agent in the following reaction? 8NH3(g) + 6NO2(g) -> 7N2(g) + 12H2O(l)",
    "options": [
     "NO2",
     "NH3",
     "H2O",
     "N2"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)). Nitrogen in NH3 rises from -3 to 0, so NH3 is oxidised and is the reducing agent.",
    "source": "Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2015/",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Carbon forms two stable compounds with oxygen, namely, carbon monoxide and carbon dioxide. For a fixed mass of carbon, the ratio of oxygen in carbon monoxide to oxygen in carbon dioxide is 1:2. This result is consistent with the law of",
    "options": [
     "definite proportion.",
     "conservation of mass.",
     "constant composition.",
     "multiple proportion."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)). Two compounds of the same elements with oxygen masses in a simple ratio: law of multiple proportions.",
    "source": "Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2015/",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When a system at equilibrium is disturbed by a change of variable, the system shifts the equilibrium position in a way that tends to counteract this change of variable. This is a statement for",
    "options": [
     "Pauli's exclusion principle",
     "Aufbau principle",
     "Heisenberg uncertainty principle",
     "Le Chatelier Principle"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)). That is Le Chatelier's principle.",
    "source": "Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2015/",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following gas laws states the volume of a fixed amount of gas maintained at constant pressure is directly proportional to the absolute temperature of the gas?",
    "options": [
     "Charles' law",
     "Boyle's law",
     "Avogadro's law",
     "Combined gas law"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)). Charles' law: V is directly proportional to absolute T at constant P.",
    "source": "Danulearn EUEE 2015 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2015/",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "From the magnitude of the equilibrium constant, Keq one can deduce that",
    "options": [
     "large Keq value indicates that the reaction reaches equilibrium with very little reactants remaining.",
     "Small Keq values indicate the reaction yields very higher amounts of products near equilibrium.",
     "Keq will be larger when we have higher amounts of reactants over products.",
     "Intermediate Keq value indicates that the reaction does proceed in the forward direction."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Large Keq means products dominate at equilibrium. Spacing normalised (Keq).",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2013 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2013",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The statement 'If a system at equilibrium is subjected to a stress, the system will readjust itself to reduce the effects of the stress' is known as",
    "options": [
     "Avogadro's principle.",
     "Faradays law.",
     "Le-Chatelier's principle.",
     "Boyle's law."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). That statement is Le Chatelier's principle.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2013 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2013",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The law of mass action states that",
    "options": [
     "The Keq expression is the ratio of the concentrations of reactants to the products raised to their coefficients.",
     "The rate of a reaction is directly proportional to the product of the concentration of reactants raised to the power of their respective coefficients in the balanced equation.",
     "For a reaction at equilibrium, the reaction quotient, Q is always less than the equilibrium constant, Keq.",
     "A chemical equilibrium is attained only when the reaction is started with reactants."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Textbook law-of-mass-action statement as printed; note real rate-law orders are found experimentally and need not equal coefficients.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2013 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2013",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For the reaction between gaseous NO and O2 to for NO2(g), what will be the equilibrium constant expression, 2NO(g) + O2(g) <-> 2NO2(g)",
    "options": [
     "Kp =(PNO2)/(PNO)(PO2)",
     "Kc =(NO2)2 / (NO)2(O2)",
     "Kp =(PNO2)2(PO2) / (PNO2)",
     "Kp =(PNO2)2/(NO)2(O2)"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Kc = [NO2]^2/([NO]^2[O2]). Stem wording and spacing as in source.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2013 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2013",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The conversion of nitrogen gas into useful nitrogen compounds is known as",
    "options": [
     "Photosynthesis",
     "Respiration",
     "Oxidation",
     "Fixation"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Converting N2 into usable compounds is nitrogen fixation.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2013 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2013",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "According to the Lewis definition of an acid, an acid is a substance that",
    "options": [
     "donates an OH- ion.",
     "accepts a pair of electrons.",
     "dissociates in water to yield H3O+.",
     "accepts a H+ ion."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)). A Lewis acid accepts an electron pair.",
    "source": "Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2013/",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Water is a weak electrolyte, because",
    "options": [
     "it undergoes a reversible dissociation with a very low ionic product, Kw.",
     "it acts both as Bronsted-Lowry acid and base.",
     "it has a very high ionic product, Kw.",
     "it can accept a proton from an acid and donate a proton to a base."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2013 E.C., Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)). Water ionises only very slightly, with very small Kw.",
    "source": "Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2013/",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following reactions represent the amphiprotic behavior of water?",
    "options": [
     "H3O+ + OH- -> 2H2O and H+ + OH+ -> H2O",
     "H2O + H+ <=> H3O+ and NH3 + H+ <=> NH4+",
     "HCl + H2O -> H+ + Cl- and NaOH + H2O -> Na+ + OH-",
     "HCl + H2O <=> H3O+ + Cl- and NH3 + H2O <=> NH4+ + OH-"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)). Water accepts a proton from HCl and donates one to NH3: amphiprotic.",
    "source": "Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2013/",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For an acidic solution, which of the following is correct?",
    "options": [
     "for acidic solution pH < 7 and [H+] < 1x10^-7",
     "pH < pOH and pKw - pH > 7",
     "pH = pOH and pH = 1/2 pKw = 7",
     "pH > pOH and pKw - pH < 7"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2013 E.C., Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)). Acidic: pH < pOH and pOH = pKw - pH > 7 (at 25°C). Option C spacing normalised.",
    "source": "Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2013/",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the pH of 0.25 M HF solution at 25°C? The ionization of the weak acid HF is given by HF(aq) + H2O(l) <=> H3O+(aq) + F-(aq), Ka for HF is 6.8x10^-4",
    "options": [
     "12.3",
     "1.741",
     "12.1",
     "1.89"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)). [H+] approx sqrt(6.8e-4 x 0.25) = 0.013 M, pH approx 1.89.",
    "source": "Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2013/",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The sanitizer in wide use for protection against Covid-19 is labelled 83% alcohol. How can one scientifically check the concentration? This can be done by",
    "options": [
     "collection of data.",
     "making observation.",
     "forming a hypothesis.",
     "experimentation."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)). Checking a stated concentration requires an experiment/measurement.",
    "source": "Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2013/",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The correct electronic configuration for chromium (Cr, Z=24) is",
    "options": [
     "1s2 2s2 2p6 3s2 3p6 4s1 3d5",
     "1s2 2s2 2p6 3s2 3p6 4s2 3d4",
     "1s2 2s2 2p6 3s2 3p6 3d4 4d2",
     "1s2 2s2 2p6 3s2 3p6 4s0 3d6"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2013 E.C., Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)). Cr is the half-filled-d exception: [Ar]4s1 3d5.",
    "source": "Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2013/",
    "year": "2013 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "According to Hund's rule, equal energy (degenerate) orbitals are filled with",
    "options": [
     "two electrons of parallel spins placed in the first orbital.",
     "maximum number of unpaired electrons with opposite spins.",
     "two electrons of opposite spins placed in the first orbitals.",
     "maximum number of unpaired electrons with parallel spins."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)). Degenerate orbitals fill singly with parallel spins first.",
    "source": "Danulearn EUEE 2013 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2013/",
    "year": "2013 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "According to World Health Organization (WHO), the standard for the concentration of alcohol used to prevent COVID-19 virus is 70%. How much water has to be added to prepare the standard alcohol for 1L of 96% alcohol?",
    "options": [
     "1371.4 ml",
     "371.4 L",
     "371.4 ml",
     "30 ml"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Final volume = 96x1000/70 = 1371.4 mL, so add 371.4 mL water (ideal dilution).",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2012 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2012",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In which of the following solvents would you expect the solubility of NaCl to be greatest?",
    "options": [
     "Carbon tetrachloride (CCl4)",
     "Water (H2O)",
     "Methanol (CH3OH)",
     "Methanol (CH3OH)"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Ionic NaCl dissolves best in highly polar water. Note options C and D are printed identically in the source.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2012 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2012",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following substances might stabilize a colloidal suspension of oil in water?",
    "options": [
     "Sodium stearate NaCO2(CH2)16CH3",
     "Sodium bicarbonate (NaHCO3)",
     "H2O",
     "CaCl2"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Sodium stearate is a soap/emulsifier with hydrophobic tail and hydrophilic head.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2012 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2012",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "How many moles of unknown weak acid (HA) in a 100 L solution are required to produce a solution with pH = 2? Ka of the unknown weak acid (HA) = 5x10^-3.",
    "options": [
     "3x10^-3",
     "0.3x10^-3",
     "3",
     "0.3"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). [H+]=0.01 M; Ka=[H+]^2/([HA]-0.01) gives [HA]=0.03 M, so 3 mol in 100 L.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2012 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2012",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If different processes are used to bring about the same change the enthalpy changes during these processes are the same, this is the statement of",
    "options": [
     "Hess's law",
     "Standard Enthalpy",
     "1st law thermodynamics",
     "2nd law thermodynamics"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Hess's law: enthalpy change is path-independent.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2012 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2012",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following 0.1 M solutions has the lowest pH?",
    "options": [
     "NaNO2",
     "KClO4",
     "NH4Cl",
     "NH3"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). NH4Cl hydrolyses acidic; KClO4 is neutral, NaNO2 and NH3 are basic.",
    "source": "Temari.et Grade 12 Chemistry entrance exam 2012 E.C. (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-chemistry-2012",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following physical properties of a solvent are affected by the formation of a solution?",
    "options": [
     "Vapour pressure elevation, boiling point lowering, freezing point lowering, osmotic pressure",
     "Vapour pressure lowering and boiling point lowering",
     "Vapour pressure lowering, boiling point elevation, freezing point lowering, osmotic pressure",
     "Vapour pressure lowering, boiling point lowering, freezing point lowering, osmotic pressure"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)). Colligative effects: vapour pressure and freezing point fall, boiling point rises, osmotic pressure appears.",
    "source": "Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2012/",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A solution is made by dissolving 3.75g of pure non-volatile solute in 95g of acetone. The BP of pure acetone was observed to be 55.95°C and that of the solution was 56.50°C. Which of the following is correct based on the given evidence? If the dissolved solute is electrolyte, the boiling point of the solution",
    "options": [
     "will be slightly lower than 56.50°C.",
     "will be slightly higher than 55.95°C.",
     "remains to be 56.50°C.",
     "will be slightly higher than 56.50°C."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)). An electrolyte gives more particles, so boiling-point elevation is larger.",
    "source": "Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2012/",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "For the reaction shown below, which of the following is a conjugate acid-base pair? HC2O4-(aq) + H2O(l) <=> H3O+(aq) + C2O4^2-(aq)",
    "options": [
     "HC2O4- and C2O4^2-",
     "H3O+ and HC2O4-",
     "H2O and C2O4^2-",
     "HC2O4- and H2O"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2012 E.C., Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)). HC2O4- loses H+ to become C2O4^2-: a conjugate pair.",
    "source": "Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2012/",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In the auto ionization of water",
    "options": [
     "one water molecule acts as a Lewis base and the other water molecule acts as a Lewis acid.",
     "there is no transfer of hydrogen ion from the acid or the base.",
     "an electron is transferred from one water molecule to another.",
     "a proton is transferred from one water molecule to another."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)). 2H2O <=> H3O+ + OH- is proton transfer between water molecules.",
    "source": "Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2012/",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Given the following acid-base reaction: Ag+ + NH3 <=> [Ag(NH3)2]+, the Lewis base is",
    "options": [
     "Ag+ and NH3",
     " [Ag(NH3)2]+",
     "NH3",
     "Ag+"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)). NH3 donates the electron pair, so it is the Lewis base. Equation as printed in source (stoichiometry not balanced).",
    "source": "Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2012/",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "How much energy would be released as an electron is moved from the n = 4 to the n = 3 energy level? (RH = 2.18x10^-18 J)",
    "options": [
     "2.043 x 10^-18 J",
     "3.981 x 10^-18 J",
     "1.050 x 10^-19 J",
     "1.938 x 10^-19 J"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)). Delta E = RH(1/3^2 - 1/4^2) = 2.18e-18 x 0.0486 = 1.06e-19 J, closest to option C.",
    "source": "Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2012/",
    "year": "2012 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which set of quantum numbers uniquely defines one of the electrons in an atomic orbital with n = 2 and l = 0?",
    "options": [
     "n=2, l=0, ml=1, ms=+1",
     "n=2, l=0, ml=1, ms=+1/2",
     "n=2, l=0, ml=0, ms=+1",
     "n=2, l=0, ml=0, ms=+1/2"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)). l=0 forces ml=0, and ms must be +/-1/2.",
    "source": "Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2012/",
    "year": "2012 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is Pauli Exclusion Principle? The Pauli Exclusion Principle states that",
    "options": [
     "two electrons in an atom can have the same set of the four quantum numbers.",
     "an orbital can hold a maximum of two electrons with the same quantum number ms.",
     "all electrons in an atom are in the same energy state.",
     "no two electrons in an atom can have the same set of the four quantum numbers."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)). No two electrons share all four quantum numbers.",
    "source": "Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2012/",
    "year": "2012 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the correct relationship between the given parameter and the property of an EMR?",
    "options": [
     "The higher the value of the wave length of an EMR, the greater is its energy.",
     "The lower the frequency of an EMR, the higher is its wave length.",
     "The higher the value of the wave length of an EMR, the greater is its frequency.",
     "The lower the value of the frequency of an EMR, the higher is the energy of an EMR."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2012 E.C., Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)). Wavelength and frequency are inversely related.",
    "source": "Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2012/",
    "year": "2012 E.C.",
    "topic": "Grade 11 Chemistry Unit 1 Atomic Structure and Periodic Properties"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When equal amounts of sodium chloride and lead iodide are dissolved in water, which of the following statements is true regarding the electrical conductivity of the dissolved ionic solutions?",
    "options": [
     "Both solutions will have the same electrical conductivity.",
     "The electrical conductivity depends on the type of electrodes.",
     "The sodium chloride solution will have a higher electrical conductivity.",
     "The lead iodide solution will have a higher electrical conductivity."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)). NaCl is highly soluble; PbI2 is sparingly soluble, so far fewer ions conduct.",
    "source": "Danulearn EUEE 2012 E.C. Chemistry past paper (site states past paper; answers verified independently)",
    "sourceUrl": "https://danulearn.com/euee/chemistry/2012/",
    "year": "2012 E.C.",
    "topic": "General"
   }
  ]
 },
 {
  "id": 103,
  "title": "Biology Entrance Questions",
  "subject": "Biology",
  "grade": "Entrance",
  "category": "Entrance",
  "tags": [
   "Entrance"
  ],
  "source": "default",
  "unit": "Entrance — Biology (collected past questions)",
  "questions": [
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "During culturing micro-organisms, all of the following activities are important EXCEPT",
    "options": [
     "tilting the lid of the Petri dish during inoculation.",
     "adding distilled water to a sterilized agar",
     "sterilizing the inoculating loops.",
     "transferring target micro-organisms into an agar medium."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Sterilised agar already has correct water content; adding water floods it. Tilting the lid, flaming loops and inoculating are aseptic essentials.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following diseases can be caused by more than one type of microorganisms?",
    "options": [
     "Cholera",
     "Gastroenteritis",
     "Typhoid",
     "Tuberculosis"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Gastroenteritis can be caused by various bacteria, viruses and protozoa; cholera, typhoid and TB each have one bacterial cause.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The names of which two taxa are used in binomial nomenclature?",
    "options": [
     "The two lowest units of classification",
     "The two middle units of classification",
     "The highest and the lowest unit of classification",
     "The two highest units of classification"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Binomial names use genus and species, the two lowest taxa.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 2 Characteristics and Classification of Organisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following sentences explains how crossing over brings variation?",
    "options": [
     "In meiosis I, there is splitting up of pairs of homologous chromosomes and line up.",
     "In meiosis I, there is exchange of a section of DNA between chromatids.",
     "In meiosis II, homologous chromosomes align themselves independent of other pairs.",
     "In meiosis II, chromatids from each chromosome are separated at random."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Crossing over in prophase I exchanges DNA segments between non-sister chromatids, creating new allele combinations.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 4 Cell Reproduction"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the central role of tRNA in translation?",
    "options": [
     "Carrying genetic information from DNA in the nucleus to ribosomes",
     "Recognizing the codon of mRNA and bring the correct amino acid to the ribosomes",
     "Acting as a template for converting a genetic code into amino acid sequence",
     "Assembling the amino acid into a polypeptide chain"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). tRNA anticodons match mRNA codons and deliver the correct amino acids; mRNA carries the information and the ribosome assembles the chain.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following sentences explains the traditional use of biotechnology? Production of",
    "options": [
     "insulin using transgenic bacteria",
     "dairy products at household level",
     "myco-proteins under a laboratory",
     "vinegar using industrial fermenter"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Household dairy production (yoghurt/cheese by fermentation) is traditional biotechnology; transgenic insulin is modern.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 11 Biology Unit 1 Biology and Technology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following sentences is correct about mitosis? It",
    "options": [
     "is the division of sex cells resulting in identical daughter cells.",
     "produces four different daughter cells from a single cell.",
     "is the division of somatic cells to make identical daughter cells.",
     "produces half number of chromosomes from the original cell."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Mitosis divides somatic cells into two genetically identical diploid daughters; four haploid cells is meiosis.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 4 Cell Reproduction"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following phyla is characterized by a flexible cartilaginous rod-like structure, that runs along the dorsal side of the body?",
    "options": [
     "Phylum Mollusca",
     "Phylum Chordata",
     "Phylum Arthropoda",
     "Phylum Annelida"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Chordates have a notochord (dorsal rod) at some life stage.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following groups of organisms is correctly matched with its phylum?",
    "options": [
     "Starfish-Phylum Echinodermata",
     "Fish- Phylum Arthropoda",
     "Snail - Phylum Annelida",
     "Earthworm - Phylum Mollusca"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Starfish are echinoderms; fish are chordates, snails molluscs and earthworms annelids.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following plant adaptation mechanisms helps a cactus to adapt in the desert environment?",
    "options": [
     "Spreading its seeds in wider areas",
     "Increasing number of stomata in its leaves",
     "Having broad leaves",
     "Storing water in its tissue"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Succulent water-storing tissue helps cacti survive drought; broad leaves/more stomata would increase water loss.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Industries in the medicine sector use glucose oxidase in clinistix strips for",
    "options": [
     "restoring blood supply to area of heart muscle.",
     "detecting toxic metabolites in the blood.",
     "easy diagnosis of diabetes by examining a urine sample.",
     "reducing the viscosity of mucus."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Glucose oxidase strips detect glucose in urine, used in diabetes diagnosis.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 11 Biology Unit 1 Biology and Technology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following leaf structures is correctly matched with its function?",
    "options": [
     "Palisade mesophyll - the main photosynthetic tissue of the leaf",
     "Waxy cuticle - controls the entry of carbon dioxide into the leaf",
     "Guard cells - have lots of air space and gas exchange area of the leaf",
     "Spongy mesophyll - helps to prevent water loss from the leaf"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Palisade mesophyll is packed with chloroplasts and is the main photosynthesis site; cuticle reduces water loss and guard cells control stomata.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements correctly describes the movement of materials in plants?",
    "options": [
     "Passive transport can takes place in the phloem.",
     "The transport of organic materials is due to transpiration.",
     "Water is transported in dead tissue.",
     "Active transport can take place in the xylem."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Xylem vessels are dead hollow cells carrying water; phloem translocation is active and driven by pressure flow, not transpiration.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What will happen if an agriculture extension worker injects gibberellins into a dwarf plant?",
    "options": [
     "leaves will fall.",
     "stem will grow.",
     "roots will elongate.",
     "side shoots will grow fast."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Gibberellins promote stem elongation, reversing dwarfism.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A biologist collected two types of seeds (SA and SB) and observed germination. SA emerged curved with hypocotyl carrying cotyledons above soil (epigeal); SB plumule pushed out while cotyledon stayed underground with no hook (hypogeal). Which one is correct?",
    "options": [
     "Both SA and SB are of monocots.",
     "SA is of a monocot, while SB is of a dicot.",
     "Both SA and SB are of dicots.",
     "SA is of a dicot, while SB is of a monocot."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Epigeal germination (cotyledons above ground) is typical of dicots like bean; hypogeal is typical of monocots like maize.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "When a biologist shares her research findings with other fellow biologists, she is",
    "options": [
     "making her hypothesis.",
     "reporting her result.",
     "drawing her conclusion.",
     "analyzing her data."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Sharing findings is reporting/communicating results, the final step of the scientific method.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 1 Introduction to Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Walia ibex is an endemic animal species in Ethiopia which is found in",
    "options": [
     "Nechsar National Park.",
     "Omo National Park.",
     "Bale Mountain National Park.",
     "Simien Mountain National Park."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Walia ibex is endemic to the Simien Mountains.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 2 Characteristics and Classification of Organisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following enzymes is correctly matched to the food stuffs it acts on?",
    "options": [
     "Pepsin - protein",
     "Maltase - lipids",
     "Amylase - fats",
     "Trypsin - starch"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Pepsin digests protein in the stomach; amylase acts on starch, maltase on maltose and trypsin on protein.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Your friend fails suddenly due to heart attack and needs artificial breathing. Which activity is strictly prohibited in this situation?",
    "options": [
     "Remove any obstacle from the mouth that might block the airway",
     "Open the airway by removing any obstacles from the mouth",
     "Make sure the airway is open and the head is tilted back",
     "Give mouth-to-mouth resuscitation if he is conscious"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Mouth-to-mouth must not be given to a conscious person; clearing and opening the airway are correct first-aid steps. (Source wording: 'fails' for falls.)",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following structures of the heart is correctly matched with its function?",
    "options": [
     "Right atrium - contracts and forces deoxygenated blood into the lungs",
     "Left ventricle - contracts and forces oxygenated blood around the body",
     "Right ventricle - contracts and forces blood into the left ventricles",
     "Left atrium - contracts and forces blood into the right ventricles"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Left ventricle pumps oxygenated blood to the body via the aorta; right ventricle pumps to the lungs.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose a hypothetical cell of 15% solute concentration is put in a beaker containing 90% water and 10% solute. In which way will the water move?",
    "options": [
     "From the cell to the beaker",
     "From the beaker to the cell",
     "Both into and out of the cell",
     "Both into and out of the beaker"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Source key says A; correct is B because the beaker solution (10% solute) is hypotonic to the cell (15% solute), so net water movement by osmosis is into the cell.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is correct about transport of substances across the cell membrane?",
    "options": [
     "Simple diffusion - large particles transported through channel proteins",
     "Facilitated diffusion - particles move from high water potential to lower one",
     "Passive transport - particles require energy in the form of ATP to derive the transport",
     "Active transport - particles move from low to higher concentration using carrier proteins"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Active transport moves substances against the gradient using carrier proteins and ATP; passive transport needs no ATP.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "All of the following are examples of innate behaviours EXCEPT",
    "options": [
     "training killer whales at marine parks.",
     "increasing breathing rate during exercise.",
     "producing tears when dust gets into the eyes.",
     "a fly moving its maggot into more humid environment."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Training is learned behaviour; reflexes and instinctive responses are innate.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is an example of territorial behaviour of animals?",
    "options": [
     "A male robin threatening an intruder",
     "Fixed action of zebra fish to find a mate",
     "Penguins huddling to reduce heat loss",
     "Honeybees nesting in a tree"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Threatening an intruder defends a territory; huddling is thermoregulation.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "One of the following renowned Ethiopian biologists has developed a vaccine for the rinderpest disease.",
    "options": [
     "Professor Sebsebe Demissew",
     "Professor Yalemtshay Mekonnen",
     "Professor Beyene Petros",
     "Professor Tilahun Yilma"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Tilahun Yilma developed a recombinant vaccine against rinderpest.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 12 Biology Unit 1 Applications of Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student prepared a slide of stained human cheek cells to study using a compound light microscope. Which one of the following activities should she first do?",
    "options": [
     "Adjust the iris diaphragm until the maximum brightness is coming.",
     "Set up the microscope with the lowest power objective in place.",
     "Using coarse focusing knob to rotate the nosepiece for a higher magnification lens.",
     "Looking through the eyepiece lens to move the objectives down."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Always start focusing with the lowest-power objective to find the specimen safely.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is true about plant cells? They have",
    "options": [
     "Vacuole which controls all activities of the cell.",
     "Lysosomes which contain hydrolytic enzymes.",
     "chloroplast which is filled with sap, liquids and minerals.",
     "cell wall which gives support and strengthen to the cell."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). The cellulose cell wall supports and strengthens plant cells; the nucleus controls activities and the vacuole holds cell sap.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A plant cell is placed in a solution which has lower solute concentration than its contents. After a few minutes the cell will become",
    "options": [
     "turgid.",
     "flaccid.",
     "plasmolysed.",
     "burst."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Water enters by osmosis from the hypotonic solution; the wall prevents bursting and the cell becomes turgid.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Sickle cell anemia is caused by the replacement of glutamic acid by valine at a specific position in the beta chains of hemoglobin. This change is an example of which mutation?",
    "options": [
     "Addition",
     "Substitution",
     "Inversion",
     "Deletion"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). One base is substituted, changing one codon and one amino acid (point/substitution mutation).",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Stanley Miller conducted spark-discharge experiment using gases representing the primitive atmosphere. All of the following were found in his gas mixture EXCEPT",
    "options": [
     "NH3",
     "CH4",
     "H2",
     "CO2"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Miller used CH4, NH3, H2 and water vapour; CO2 was not in his mixture.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following sentences explains the Darwin theory of evolution?",
    "options": [
     "Environment changes, creating a need for organism to change.",
     "There is a natural variation in features that are heritable.",
     "New features acquired in lifetime are passed to the offspring.",
     "There is development of new feature in order to survive."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Darwin: heritable variation exists and selection acts on it; acquired characteristics (C) is Lamarck's idea.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Comparative anatomy provides evidence of evolution because it",
    "options": [
     "looks at structural similarities of organisms.",
     "has remains of animals and plants from the remote past.",
     "has an impression of animal even if the actual parts are missing.",
     "studies the development of the embryos of vertibrates."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Homologous structures show common ancestry; fossils (B/C) and embryology (D) are separate lines of evidence.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "About 3 million years ago the Isthmus of Panama separated shrimp populations into two, which look similar but do not interbreed. Which type of isolation is described?",
    "options": [
     "Seasonal isolation",
     "Geographical isolation",
     "Behavioural isolation",
     "Temporal isolation"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). A land barrier physically separated the populations: geographical isolation.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is correct about the description of the cell theory?",
    "options": [
     "Schleiden and Schwann stated that all cells come from pre-existing cells.",
     "Virchow stated that cell is the unit of structure, physiology and organization of living things.",
     "Modern cell theory states that cells contain hereditary information that passes from cell to cell.",
     "Spontaneous generation theory states that all cells have basically different chemical composition."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Modern cell theory includes hereditary information passing cell to cell; pre-existing cells was Virchow's addition.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student measured onion epidermal cells at 100X with field of view 2mm. What is the diameter of individual cells if 8 cells fit into the field of view?",
    "options": [
     "250 micrometres",
     "200 micrometres",
     "150 micrometres",
     "300 micrometres"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). 2 mm = 2000 micrometres; 2000/8 = 250 micrometres per cell.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following characteristics of cells is found only in prokaryotic cell?",
    "options": [
     "Division of labor within the cell",
     "Continuous loop of DNA",
     "10 -100 micrometres long",
     "Higher level of complexity"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Prokaryotes have a single circular (loop) chromosome free in the cytoplasm; eukaryotes are larger and more complex.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Order the steps when HIV infects its host cell: (1) RNA to DNA & incorporation; (2) transcription & protein production; (3) assembly of new particles; (4) gp120 binds CD4; (5) fusion with plasma membrane; (6) release of RNA & reverse transcriptase. The logical order is:",
    "options": [
     "4, 5, 6, 1, 2, 3.",
     "4, 2, 5, 6, 1, 3.",
     "4, 6, 5, 2, 1, 3.",
     "4, 1, 2, 5, 6, 3."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Binding (4), fusion (5), release of RNA/RT (6), reverse transcription and integration (1), transcription/proteins (2), assembly (3).",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following bacteria produces ammonium ion by forming a symbiotic association with peas and beans?",
    "options": [
     "Klebsiella",
     "Azotobacter",
     "Pseudomonas",
     "Rhizobium"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Rhizobium in legume root nodules fixes nitrogen symbiotically; Azotobacter/Klebsiella are free-living fixers.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following stages of cell division is correctly described in meiosis II?",
    "options": [
     "Prophase II - pairs of homologous chromosomes split up",
     "Anaphase II - chromatids from each chromosome separate",
     "Metaphase II - chromosomes pair and exchange segments",
     "Telophase II - two haploid cells are produced"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). In anaphase II sister chromatids separate; homologue pairing/exchange happens in meiosis I.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 4 Cell Reproduction"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following structures of the photosystem is correctly related with its function?",
    "options": [
     "Chlorophyll a - a reaction center molecule",
     "Antenna complex -light dependent reaction begins",
     "Carotenoid - provides the hydrogen ions",
     "Thylakoid - absorbs blue and red pigments"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Chlorophyll a at the reaction centre drives the light-dependent reactions; antenna pigments funnel light energy to it.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "During light independent reactions of photosynthesis, glucose is synthesized through",
    "options": [
     "synthesis of reduced NADP that provides hydrogen ion.",
     "six turns of the Calvin cycle to make one molecule of glucose.",
     "release of hydrogen ions at the electron transport chain.",
     "transmission of electrons to the inside of the thylakoid."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Six Calvin cycle turns fix six CO2 to build one glucose; ATP/NADPH come from the light-dependent stage.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is different from the rest with regard to conservation of vegetation?",
    "options": [
     "Using local practices for conservation",
     "Replanting of land with endemic species",
     "Replanting indigenous tree species",
     "Large scale introduction of exotic plants"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Introducing exotic plants at large scale can harm native vegetation; the others conserve it.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In the nervous co-ordination system, which of the following statements explains the synapse? It is a",
    "options": [
     "chemical that transmits nerve impulses across the nervous system.",
     "part of the skull that encloses brain for the purpose of protection.",
     "junction between two neurons or a neuron and a muscle.",
     "short term change in the electrical potential on the surface of cells."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). A synapse is the junction between neurons (or neuron and muscle); the chemical messenger is the neurotransmitter.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following eye structures is correctly matched with its function?",
    "options": [
     "Pupil - serves as the eye's protective outer layer.",
     "Iris - controls the amount of light entering the eye.",
     "Cornea - provides nutrition to the retina.",
     "Choroid - bends the light into the eye."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). The iris adjusts pupil size to control light entry; cornea refracts light and choroid supplies blood/absorbs stray light.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In the CAM photosynthetic pathway",
    "options": [
     "malate is stored in the mesophyll cells during the day.",
     "glucose is synthesized in the bundle sheath cell during night.",
     "ATP and NADPH are produced during the night.",
     "the C4 stage and the Calvin cycle are separated in time."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). CAM separates CO2 fixation (night, stored as malate) from the Calvin cycle (day) in time, unlike C4 separation in space.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In Gram staining, if some bacteria retain the crystal violet after counter staining, then the bacteria is",
    "options": [
     "Gram positive.",
     "Gram negative.",
     "Gram intermediate.",
     "Gram variable."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2015 E.C., Abrari past-paper bank (unofficial reconstruction)). Gram-positive bacteria retain crystal violet (purple); Gram-negative take the pink counterstain.",
    "source": "Abrari unofficial EUEE past-paper bank, Biology 2015 E.C. (site states unofficial reconstruction, not official EAES paper/key)",
    "sourceUrl": "https://abrari.app/papers/biology-2015",
    "year": "2015 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following renowned Ethiopian biologists is known for developing and growing locally adapted native seeds without the use of commercial fertilizers or chemicals?",
    "options": [
     "Professor Tilahun Yilma",
     "Professor Gebisa Ejeta",
     "Professor Sebebe Demissew",
     "Dr. Melaku Worede"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Melaku Worede conserved and multiplied locally adapted native seed landraces through Ethiopia's gene bank.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-biology-2018-version-1",
    "year": "2018 E.C.",
    "topic": "Grade 12 Biology Unit 1 Applications of Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the limit of resolution for a standard optical light microscope compared to an electron microscope?",
    "options": [
     "Light microscope: 0.1mm ; Electron microscope: 200nm",
     "Light microscope: 200nm ; Electron microscope: 0.3nm",
     "Light microscope: 2000nm ; Electron microscope: 2,000,000nm",
     "Light microscope: 0.3nm ; Electron microscope: 200nm"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Light microscopes resolve about 200 nm; electron microscopes about 0.3 nm.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-biology-2018-version-1",
    "year": "2018 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A plant cell is unable to regulate the movement of materials into and out of its interior. As a result, waste enters the cell and vital nutrients leak out. Which of the following structures is failing to function?",
    "options": [
     "Cell wall",
     "Cell membrane",
     "Endoplasmic reticulum",
     "Vacuole"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). The selectively permeable cell membrane controls entry and exit; the wall only supports.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-biology-2018-version-1",
    "year": "2018 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In a model of osmosis, two solutions are separated by a semi-permeable membrane and labeled Side A and Side B. Over time, the fluid level (and weight) of Side B begins to rise. Based on this observation, which of the following statements is true?",
    "options": [
     "Solution A is hypotonic to solution B",
     "Solution A is isotonic to solution B",
     "Solution A is hypertonic to solution B",
     "It is impossible to determine"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Water moved into B, so B is hypertonic and A is hypotonic relative to B.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-biology-2018-version-1",
    "year": "2018 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A laboratory investigation was conducted using three distinct food samples. The samples were treated as follows: Test Tube 1: Biuret reagent was added. Test Tube 2: Benedict's solution was added (and heated). Test Tube 3: Iodine solution was added. All three test tubes showed a positive result. Which of the following correctly matches the test tube, the organic compound it contains, and the observable positive result?",
    "options": [
     "Test tube 1, protein, Orangey or red precipitate appears",
     "Test tube 2, reducing sugar, A purple (mauve) color appears",
     "Test tube 3, starch, A blue-black color appears",
     "Test tube 2, protein, Orangey or red precipitate appears"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Iodine + starch gives blue-black. Biuret + protein gives purple and Benedict's + reducing sugar gives orange-red precipitate.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-biology-2018-version-1",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "How does bile assist the enzymes found in the small intestine to work most effectively?",
    "options": [
     "It increases the acidity of the food coming from the stomach.",
     "It neutralizes stomach acid to create an alkaline environment.",
     "It breaks down lipids into fatty acids and glycerol.",
     "It cools the temperature of the semi-digested food."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Alkaline bile neutralises stomach acid so intestinal enzymes work at their alkaline optimum; bile emulsifies fat but lipase splits it.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 1 (site states real entrance questions)",
    "sourceUrl": "https://temari.et/exam-prep/papers/grade-12-biology-2018-version-1",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Gene flow is the movement of genetic material",
    "options": [
     "without altering the allele frequencies.",
     "that drives a population towards perfection.",
     "without affecting the balance of gene pool of a population.",
     "where organisms either join or leave a population."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Gene flow is transfer of alleles when organisms join (immigration) or leave (emigration) a population and breed; it does change allele frequencies.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following options is a constituent of peripheral nervous system?",
    "options": [
     "Afferent nerves, brain and automatic motor nerves",
     "Somatic sensory nerves, spinal cord and efferent nerves",
     "Afferent nerves, efferent nerves and somatic motor nerves",
     "Spinal cord, afferent nerves and somatic sensory nerves"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Brain and spinal cord are central nervous system; only C lists nerves alone (afferent, efferent, somatic motor).",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following structures of neurons is correctly paired with its function?",
    "options": [
     "Axon - receives signal from muscle",
     "Cell body - maintains structure and supply energy",
     "Dendrites - protects the neuron and insulate it",
     "Myelin sheath - reduces nerve impulse transmission"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Cell body holds nucleus/organelles and maintains the neuron; axon carries impulses away, dendrites receive, myelin speeds transmission.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements explain how nerve impulse is occurred? It occurs as a result of",
    "options": [
     "charge difference across the membrane of axon.",
     "the movement of neurotransmitter molecules into myelin sheath.",
     "balanced charge across the membrane of dendrites.",
     "the movement of neurotransmitter molecules out of cell body."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). A nerve impulse is a reversal of the charge difference (membrane potential) across the axon membrane.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is an acceptable justification of the importance of symapse? Synapse is",
    "options": [
     "the mechanism of protecting the axon from external damage",
     "a connection between the appendages of consecutive neurons.",
     "a conductor of action potential towards the end of the dendrite.",
     "the facilitator of the reverse flow of neurotransmitter chemical in neurons."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). A synapse is the junction between consecutive neurons where neurotransmitter carries the signal one way. Spelling 'symapse' as in source.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Assume your friend has a blood type that has no antigen on his red blood cells but produces antibodies A and B, loses blood due to a car accident. If blood transfision is necessary to save his life, your friend can receive blood from someone with",
    "options": [
     "blood type AB.",
     "blood type O.",
     "blood type B.",
     "blood type A."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). No A/B antigens plus anti-A and anti-B antibodies is type O, which can receive red cells only from type O.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is the feature of kingdom Monera? Its members are",
    "options": [
     "unicellular without separated nucleus.",
     "multicellular with cell walls.",
     "mainly autotrophic and saprophytic.",
     "reproduced by hypha formation."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Monera are unicellular prokaryotes with no membrane-bound nucleus.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 9 Biology Unit 2 Characteristics and Classification of Organisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is a feature of Octopi and squid in phylum mollusea? They have",
    "options": [
     "segmented body with head and thorax.",
     "well-developed brain.",
     "lung as a breathing structure.",
     "hard muscular foot with a hard body."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Octopus and squid are cephalopod molluscs with the most developed brain among invertebrates; they breathe by gills. Spelling as in source.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What mechanism was used by Gregor Mendel to protect the garden peas from self-pollination? He",
    "options": [
     "opened the flower bud before pollen matured.",
     "sterilized the male part of the flower using chemicals.",
     "covered the flower and protects it from pollinating agents.",
     "selected pure dominant traits for breeding."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Mendel opened buds before pollen matured and removed anthers (emasculation); covering alone would not stop self-pollination.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Gregor Mendel crossed two pure-breeding traits of pea plants in his experiment and found only one of the traits expressed in the first generation. This shows that the",
    "options": [
     "expressed trait must be derermined by the recessive allele.",
     "Two traits in the F1 generation were equally expressed.",
     "alleles masked in the F1 generation were lost due to mutation.",
     "expressed trait must be determined by the dominant allele."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). The trait shown in F1 is controlled by the dominant allele; the recessive allele is masked, not lost (it reappears in F2).",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements correctly describes chromosome structure?",
    "options": [
     "The pair of chromosomes is heterorygous in nature.",
     "Chromosomes are similar to a gene in structure.",
     "The DNA is wrapped with ribose sugar to form a chromosome.",
     "Chromosomes are made up of histone bounded DNA."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). A chromosome is DNA wound around histone proteins (chromatin).",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The breeding mechanism that improves the performance of animals or plants using particular traits is",
    "options": [
     "self-brecding.",
     "test cross.",
     "selective breeding.",
     "combination of traits."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Choosing parents with wanted traits over generations is selective breeding; a test cross only reveals genotype.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following birth control methods is correctly matched with its function?",
    "options": [
     "Hormonal method - prevents follicle development and ovulation",
     "Physical method - reduces the lining of the uterus",
     "Surgical method - avoids carly embryo implantation",
     "Natural method - prevent the ovum from reaching to the uterus"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Hormonal contraceptives stop follicle development and ovulation; physical methods block sperm, surgical methods cut/tie tubes.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The ability of carnivores to survive in an ecosystem is dependent on the availability of prey. This can be considered as",
    "options": [
     "abiotic factor.",
     "edaphe factor.",
     "catastrophic factor.",
     "biotic factor."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Prey are living organisms, so dependence on them is a biotic factor.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The two reverse processes that play a significant role in absorbing and releasing carbon dioxide, respectively are",
    "options": [
     "combustion and photosynthesis.",
     "decomposition and respiration.",
     "respiration and assimilation.",
     "photosynthesis and respiration."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Photosynthesis absorbs CO2; respiration releases it — reverse processes, in that order.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following adaptations is important for survival of polar bear in very cold environments? Having",
    "options": [
     "smaller size",
     "fine silky fur",
     "blubbers under the skin",
     "thick wrinkled ears"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Blubber insulates against heat loss and stores energy.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student concluded that the stage of meiosis on a prepared slide of plant tissue he observed was Anaphase II. What do you think was the reason to come to this conclusion? Observation of",
    "options": [
     "divided centromere and separated sister chromatids",
     "reformed nuclear envelope and reappearance of nucleolus",
     "one chromosome from each homologous pairs at the poles",
     "crossing over between non-sister chromatids of homologous pairs"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). In anaphase II centromeres divide and sister chromatids separate; homologues separate in anaphase I, crossing over is prophase I.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 10 Biology Unit 4 Cell Reproduction"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following plant species is endemic to Ethiopia?",
    "options": [
     "Percica papaya",
     "Eucaliprus globulose",
     "Aurocaria baramuleta",
     "Guizotia abyssinica"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Guizotia abyssinica (noug/niger seed) originated in the Ethiopian highlands; the others are introduced. Option spellings as in source.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 9 Biology Unit 2 Characteristics and Classification of Organisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following national parks of Ethiopia is declared as the world's heritage site and comprises endemic animals like Walia ibex?",
    "options": [
     "Yangudi Rassa National Park",
     "Simien Mountain National Park",
     "Rift Valley National Park",
     "Bale Mountain National Park"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Simien Mountains National Park is the UNESCO World Heritage site and home of the Walia ibex.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A mother milks her cow every morning and the milk usually forms curd after three days. What is the first step to investigate why this change happens?",
    "options": [
     "Take action to prevent the milk from curdling",
     "Read scientific articles about the reason for curdling of milk",
     "Formulate hypothesis about the reason for milk curdling",
     "Ask a question why the milk forms curd"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Scientific method: observation, then ask a question, before hypothesis and testing.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 9 Biology Unit 1 Introduction to Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A drug efficacy test was condueted under similar set up on two groups of infected mice ( A and B), groups A were the control whereas group B were experimental group. A student gave a placebo to the control group and the drug to the experimental group. At the end, the experimental group got better. Which one of the following is true about the result?",
    "options": [
     "Conclusion cannot be reached.",
     "Placebo has better effect.",
     "The drug has an effect.",
     "The experiment was wrong."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). With a placebo control under identical conditions, improvement only in the drug group shows the drug has an effect.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 9 Biology Unit 1 Introduction to Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose you did an experiment in a biology laboratory and need to report your work to your biology teacher. Which one of the following steps is correct to report the finding?",
    "options": [
     "Title → Procedure → Result → Hyothesis → Prediction → Evaluation",
     "Title → Hypothesis → Procedure → Prediction → Conclusion → Result",
     "Title → Hypothesis → Prediction → Procedure → Result → Conclusion",
     "Title → Prediction → Procedure → Hypothesis → Result → Conclusion"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Report order follows the scientific method: title, hypothesis, prediction, procedure, result, conclusion.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 9 Biology Unit 1 Introduction to Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one the following statements explains how the allosteric inhibitors affect enzymes activities? By binding to the",
    "options": [
     "substrate and preventing it from binding to the active site",
     "site other than the active site and altering the shape of the active site",
     "active site of an enzyme and blocking the substrate",
     "active site and altering the shape of the enzyme"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Allosteric inhibitors bind away from the active site and change its shape; blocking the active site is competitive inhibition.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Why are enzymes considered special molecules in metabolism? Because",
    "options": [
     "metabolic processes can produce special products in the presence of enzymes.",
     "enzymes facilitate metabolic reactions under controlled physiological conditions.",
     "enzymes are protein molecules that act as a source of energy.",
     "reactions can't totally take place in the absence of enzymes."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Enzymes lower activation energy so reactions run fast enough at body temperature/pH; they are catalysts, not energy sources.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the most advanced and recent event in the history of cell biology?",
    "options": [
     "Discovery of the double-helix structure of DNA",
     "Enovation of the first scanning electron microscopd",
     "Deseription of the Golgi apparatus",
     "Sequencing of the human genome"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Golgi 1898, electron microscope 1930s, DNA double helix 1953, human genome sequenced 2003 — most recent. Option spellings as in source.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 10 Biology Unit 1 Sub-Fields of Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is correct about the differences between eukaryotic and prokaryotic cells? Prokaryotic cells have",
    "options": [
     "membrane bound organelles whereas eukaryotic cells don't have it.",
     "small ribosomes whereas eukaryotic cells have large ribosomes.",
     "cell wall whereas eukaryotic cells don't have cell wall.",
     "division of labor whereas eukaryotic cells don't have it."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Prokaryotes have small 70S ribosomes, eukaryotes larger 80S; membrane-bound organelles and division of labour are eukaryotic.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which biological tool is correctly matched with its function?",
    "options": [
     "Petri dishes - to culture microorganisms",
     "Burctte - to measure mass of a substance",
     "Centrifuges - to collect insects",
     "Theodolite - to measure the rate of water flow"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2016 E.C., Temari.et past paper). Petri dishes culture microorganisms; burette measures volume, centrifuge separates by density, theodolite measures angles.",
    "source": "Temari.et Grade 12 Biology entrance exam 2016 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/380164a9/Grade-12-Biology_2016-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2016 E.C.",
    "topic": "Grade 9 Biology Unit 1 Introduction to Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following Ethiopian biological research institutes is known for housing a major gene bank in Africa?",
    "options": [
     "Addis Ababa University Biology Department",
     "Institute of Biodiversity Conservation",
     "Akiliu Lemma Institute of Pathobiology",
     "Armauer Hansen Research Institute"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Institute of Biodiversity Conservation (now Ethiopian Biodiversity Institute) holds a major gene bank.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Biology Unit 1 Applications of Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A grade 12 student marked two dots close to each other using a pen on a piece of paper and observed them under a microscope. The two dots appeared well separated under the microscope. This was due to",
    "options": [
     "resolution",
     "magnification",
     "staining",
     "mounting."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Resolution is showing two close points as separate; magnification only enlarges.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 9 Biology Unit 1 Introduction to Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "From the following alternatives select the common features that are found both in animal and plant cells.",
    "options": [
     "Cell membrane, nucleus, cytoplasm, lysosome and Golgi apparatus",
     "Cell membrane, nucleus, cytoplasm, mitochondria and endoplasmic reticulum",
     "Cell membrane, nucleus, cytoplasm, chloroplast and Golgi apparatus",
     "Cell membrane, nucleus, cytoplasm, large vacuole and Golgi apparatus"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Both are eukaryotic: membrane, nucleus, cytoplasm, mitochondria, ER. Chloroplast/large vacuole are plant, lysosome typical animal.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A biology teacher grouped his students in to two groups and ordered group I to place a slice of potato in hypertonic solution and group II in hypotonic solution. What will happen to the potato slice in group I and group II? For group I, the potato slice will be",
    "options": [
     "turgid while for group II it will be flaccid.",
     "haemolyzed while for group II it will be flaccid.",
     "flaccid while for group II it will be turgid.",
     "turgid while for group II there will be no change."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Hypertonic: water leaves, flaccid. Hypotonic: water enters, turgid. Haemolysis is red blood cells only.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A man eats only vegetables, beans, banana and orange for one week continuously in his lunch and dinner. For this man, what nutrients are most likely missed in his meal to be a balanced diet?",
    "options": [
     "Carbohydrates",
     "Lipids",
     "Proteins",
     "Minerals"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Beans give protein, fruit/vegetables carbohydrate, vitamins, minerals; little fat/oil, so lipids are missed.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is correct about the process of digestion or absorption of food in the small intestine?",
    "options": [
     "Proteins are converted into amino acids by the action of hydrochloric acid and amylase.",
     "Bile emulsifies fats to increase the surface area to make it easier for lipase.",
     "Water is reabsorbed into the small intestine and metabolic wastes are excreted.",
     "Glucose and non-hydrolyzed starch molecules are absorbed through the lacteal"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Bile emulsifies fat droplets, increasing surface area for lipase; starch must be hydrolysed before absorption.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A student made a collection of plants having flowers and seeds from his locality and compared their embryo, leaves and stems using hand lens. He found that all his collections contain a single seed leaf embryo, long and thin with parallel veins of leaves and stem contains scattered vascular bundles. Which option contains plants that can be categorized under his collection?",
    "options": [
     "Grasses, orchids, teff and roses",
     "Grasses, orchids, teff and beans",
     "Grasses, sunflowers, teff and maize",
     "Grasses, orchids, teff and maize"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). One cotyledon, parallel veins, scattered bundles = monocots: grasses, orchids, teff, maize. Roses/beans/sunflower are dicots.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Identify the typical examples for division Gymnospermae and Angiospermae, respectively?",
    "options": [
     "Mosses and ferns",
     "Liverworts and palm trees",
     "Grasses and legumes",
     "Juniper and roses"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Juniper (conifer, naked seeds) is gymnosperm; rose (flowering, seeds in fruit) is angiosperm.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A biology teacher provided common names of three organisms; human being, dog and housefly to his students to write the correct scientific names of each organism. In which of the following ways should the students write the correct scientific names, respectively?",
    "options": [
     "Homo Sapiens, Canis Familiaris and Musca Domestica",
     "Homo sapiens, Canis familiaris and Musca domestica",
     "homo sapiens, Canis familiaris and Musca domestica",
     "Homo sapiens, Canis familiaris and musca domestica"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Genus capitalised, species lower-case: Homo sapiens, Canis familiaris, Musca domestica.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 9 Biology Unit 2 Characteristics and Classification of Organisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If your body cannot make enough red blood cells, which one of the following mineral rich foods can correct this problem?",
    "options": [
     "Iron-rich food",
     "Iodine-rich food",
     "Calcium-rich food",
     "Sodium-rich food"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Iron is at the centre of haemoglobin; lack causes anaemia.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is correct about mitosis? It is a division of",
    "options": [
     "somatic cells to make daughter cells with half chromosome.",
     "sex cells to make identical daughter cells with doubled chromosome.",
     "somatic cells to make identical daughter cells.",
     "sex cells to make different daughter cells."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Mitosis: somatic cells to two identical daughters, chromosome number kept. Halving/sex cells is meiosis.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Biology Unit 4 Cell Reproduction"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following features is common for mitosis and meiosis? They both involve",
    "options": [
     "replication of DNA and the formation of daughter cells.",
     "production of daughter cells identical to the parent cell",
     "formation of cells with the same chromosome number as parent cell.",
     "spermatogenesis and oogenesis processes in males and females"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Both replicate DNA first and form daughter cells; identical/same number is mitosis only, gamete formation meiosis only.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Biology Unit 4 Cell Reproduction"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Four students draw four different big protein structure posters. I: Polypeptide folded into α-helix and β-sheet, and hydrogen bond. II: Amino acid sequences and peptide bonds. III: Multiple folded protein subunits in a multi-subunit complex and haem group. IV: Side chain interaction of amino acids and overall 3-D shape. Based on the above information, which student draw secondary and quaternary structures, respectively?",
    "options": [
     "I and IV",
     "II and III",
     "I and III",
     "II and IV"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Secondary = α-helix/β-sheet (I); quaternary = multiple subunits (III). II is primary, IV tertiary.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "How does the induced-fit model explain enzyme specificity? They",
    "options": [
     "change the shape of active site slightly to fit substrates precisely.",
     "have a rigid active site that can just bind to single substrate.",
     "have multiple active sites that can fit to different substrates.",
     "bind to whatever the shape of substrate that fits to allosteric site."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Induced fit: active site moulds around substrate; rigid site is lock-and-key.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What happens to the substrate molecule when competitive inhibitor binds with an enzyme? It",
    "options": [
     "undergoes conformational change.",
     "cannot bind with the active site.",
     "binds to the allosteric site temporarily.",
     "easily binds with the active site."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Competitive inhibitor occupies the active site, so substrate cannot bind.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which tissues of plant leaves are involved in waterproofing, major photosynthetic and major gas exchange activities, respectively?",
    "options": [
     "Guard cells, palisade mesophyll and epidermis",
     "Guard cells, palisade mesophyll and spongy mesophyll",
     "Waxy cuticle, palisade mesophyll and spongy mesophyll",
     "Waxy cuticle, palisade mesophyll and epidermis"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Waxy cuticle waterproofs, palisade does most photosynthesis, spongy air spaces do gas exchange.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is correct about the movement of water in plants? It moves",
    "options": [
     "against a water potential gradient.",
     "across the phloem tissue by diffusion.",
     "across the tissues of a plant by osmosis",
     "by using energy until it reaches to the xylem."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Cell-to-cell water movement is osmosis down a water potential gradient, without energy; upward transport is xylem.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What will happen to the growth of the plant when you remove indole-acetic acid from the main shoot part of the plant?",
    "options": [
     "The plant will bush out.",
     "It stimulates dropping of leaves",
     "The main shoot of the plant elongates",
     "The growth of side shoots will slow down."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). IAA from shoot tip causes apical dominance; removing it frees side buds, plant bushes out.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In which one of the following alternatives the whole list contains characteristics of animals?",
    "options": [
     "Respire, excrete, autotrophic and reproduce",
     "Unicellular, excrete, heterotrophic and motility",
     "Heterotrophic, excrete, motility and grow",
     "Respire, multicellular, autotrophic and reproduce"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Animals are heterotrophic, excrete, move, grow; none is autotrophic or unicellular.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What does it mean if an animal is poikilothermic? It",
    "options": [
     "changes its body temperature with environmental condition.",
     "increases its metabolic rate during cold and hot conditions.",
     "keeps its body temperature constant regardless of external changes.",
     "produces heat when temperature falls by activating the hypothalamus"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Poikilotherm body temperature follows surroundings; constant temperature is homeothermic.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "All of the following features define a chromosome EXCEPT",
    "options": [
     "contains hundreds to thousands of genes.",
     "exists in pairs in diploid organisms.",
     "made up of DNA and protein.",
     "functional unit of inheritance."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Functional unit of inheritance is the gene; chromosome carries many genes, DNA+protein, paired in diploids.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which structural and functional difference is observed between DNA and RNA?",
    "options": [
     "Both DNA and RNA have the same nitrogenous bases but differ in pentose sugar.",
     "RNA produces DNA through the process of transcription.",
     "RNA stores the genetic material while DNA involves in protein synthesis.",
     "DNA is very stable molecule while RNA is degraded quickly."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). DNA is stable double helix storing information; RNA is short-lived. Bases also differ (T vs U); transcription makes RNA from DNA.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "All of the following events occur during telophase I of meiosis I cell division EXCEPT",
    "options": [
     "crossing over takes place.",
     "each of the spindle fibers disappears.",
     "set of chromosomes come together.",
     "nuclear envelope reforms."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Crossing over is prophase I; telophase I reforms nuclei as spindle disappears.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Biology Unit 4 Cell Reproduction"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose there was a cross between pea plants with flower positions axial (AA) and terminal (aa) and produced F1 generation. What will be the most probable number of heterozygous dominant individuals obtained if 1000 offspring were produced by self-crossing of F1 generation?",
    "options": [
     "200",
     "750",
     "500",
     "250"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). F1 all Aa; Aa×Aa gives 1:2:1, half heterozygous = 500 of 1000.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If you have a pea plant of unknown genotype with a green pod color, you obtained all green pod colors of offspring phenotype after a test cross. What was the unknown genotype of the parent? It was",
    "options": [
     "homozygous dominant.",
     "homozygous recessive.",
     "heterozygous dominant.",
     "incomplete dominant."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Test cross all dominant offspring means parent gave dominant allele every time: homozygous dominant.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "This item is based on the following examples of genetic inheritance patterns. 1 Inflated and pinched pod forms will have inflated pod form. 2 Red cow and white bull will have a roan calf. 3 AA and BB blood type people will have a child with AB blood type. 4 Red and white roses will have a pink rose offspring. From the above patterns of inheritance, which of the following are exemplary for non-Mendelian inheritance?",
    "options": [
     "1, 2, 3",
     "1, 3, 4",
     "1, 2, 4",
     "2, 3, 4"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). 1 is complete dominance (Mendelian); roan and AB are codominance, pink is incomplete dominance.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Farmers want to maintain their sheep with long tails for the next generation through similar sheep from their locality in their breeding program. What process do these farmers apply to keep the desired traits in their program?",
    "options": [
     "Inbreeding",
     "Crossbreeding",
     "Genetic engineering",
     "Cloning"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Mating similar/related local sheep to fix a trait is inbreeding.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "This item is based on the following list of activities. I. Establishing national parks II. Wild sanctuaries III. Preparing wild life reserves IV. Practicing overgrazing. Which of the above activities CANNOT be used for the conservation of wild life?",
    "options": [
     "II",
     "I",
     "III",
     "IV"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Parks, sanctuaries and reserves conserve wildlife; overgrazing destroys habitat.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the primary purpose of creating transgenic organisms? To",
    "options": [
     "generate pathogenic organisms that fight against non-pathogenic ones",
     "produce organisms that mimic human beings in every aspect of behaviors",
     "promote expression of desired genes that improve nutritional quality of organisms",
     "produce novel organisms that can affect reproduction across different species"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Transgenic organisms express a desired gene from another species, e.g. improved nutrition.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Biology Unit 1 Applications of Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Sleeping sickness is transmitted by",
    "options": [
     "biting of tsetse flies.",
     "sexual intercourse.",
     "eating contaminated food.",
     "droplet infection."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Trypanosoma causing sleeping sickness is transmitted by tsetse fly bite.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose a clinical nurse used a needle to treat a person with HIV/AIDS. What would be the most appropriate method of controlling such microbial infection?",
    "options": [
     "Incineration",
     "Tyndallization",
     "Sanitization",
     "Preservation"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Contaminated needle is destroyed by incineration.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following correctly describes the general features of bacteria? They are unicellular microbes with",
    "options": [
     "true nucleus and are omnipresent in nature.",
     "rigid cell wall and a diverse mode of nutrition.",
     "mitochondria and a special type of chlorophyll",
     "Golgi bodies and genetic materials of a cell."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Bacteria: rigid peptidoglycan wall, diverse nutrition, no true nucleus/mitochondria/Golgi.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What are the roles of grana and stroma in the process of photosynthesis? Grana is a site for",
    "options": [
     "cyclic pathway while stroma is a site for non-cyclic pathway.",
     "photolysis of water while stroma is a site for carbon fixation.",
     "generation of sugar while stroma is a site for photolysis of water.",
     "production of NADPH while stroma is a site for chemiosmosis."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Grana/thylakoids: light reactions incl. photolysis; stroma: Calvin cycle carbon fixation.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following comparisons between cyclic and non-cyclic photophosphorylation is correct? Noncyclic photophosphorylation",
    "options": [
     "produces ATP, NADPH and O2, but cyclic produces ATP and NADPH.",
     "uses oxygen as the final electron acceptor, but cyclic uses cytochrome b6f complex.",
     "uses photosystem I as electron donor, but cyclic uses water as an electron donor.",
     "involves both photosystems I and II, but cyclic uses only photosystem I."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Non-cyclic uses PSII+PSI (ATP, NADPH, O2); cyclic uses PSI only (ATP only).",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Question: Which group of archaea are found in volcanic vents and hot vapors that contain either obligate aerobes, facultative aerobes or obligate anaerobes?",
    "options": [
     "Hyperthermophiles",
     "Acidophiles",
     "Halophiles",
     "Psychrophiles"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Hyperthermophiles live in extreme heat; halophiles salt, acidophiles acid, psychrophiles cold.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is the difference between substrate level phosphorylation and oxidative phosphorylation? Substrate level phosphorylation",
    "options": [
     "occurs in the inner mitochondrial membrane while oxidative phosphorylation occurs in the cytosol.",
     "occurs during glycolysis and Kreb's cycle while oxidative phosphorylation occurs during electron transport chain.",
     "has the same source of energy as oxidative phosphorylation.",
     "occurs in aerobic respiration while oxidative phosphorylation in anaerobic respiration."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Substrate-level: glycolysis + Krebs; oxidative: electron transport chain on inner mitochondrial membrane.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is correct about the energy liberation phase of glycolysis pathway? It",
    "options": [
     "hydrolyses two ATP molecules and raises the free energy of glucose.",
     "breaks six carbon molecules into two glyceraldehyde-3-phosphate molecules.",
     "releases one water molecule and dihydroxyacetone phosphate molecule.",
     "produces four ATP, two NADH and two molecules of pyruvate."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Payoff phase produces 4 ATP (gross), 2 NADH, 2 pyruvate; investment phase uses 2 ATP.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "This item is based on the following choices of feeding habit employed by organisms. I. Using nutrients dissolved in the surrounding medium II. Manufacturing own nutrients by photosynthesis III. Depending on other plants or animals for food. Which method/s the protozoan used to get their nutrition? They employed",
    "options": [
     "I only.",
     "I and II only.",
     "II and III only",
     "I, II and III."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Protozoa as a group: saprozoic absorption, photosynthetic (Euglena), holozoic/parasitic feeding.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following diseases is correctly matched with its symptoms and method of transmission?",
    "options": [
     "Chickenpox - runny and stuffy nose - respiratory droplets",
     "Measles - paralysis and hydrophobia - bite from infected animals",
     "Polio - commonly no sign and symptoms - fecal-oral-route",
     "Rabies - swollen and painful protid glands - through infected saliva"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Polio: usually symptomless, faecal-oral. Hydrophobia is rabies, swollen parotid glands mumps.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In order to link a specific microorganism to a specific disease, Koch used mouse as experimental animal... What was his first postulate related with this procedure?",
    "options": [
     "The same microorganisms are present in every case of the diseases.",
     "The isolated microorganisms can cause the same disease to susceptible animal.",
     "The same pathogens are isolated and re-cultivated from experimental animal.",
     "The microorganisms are isolated from the tissue of a dead animal and pure culture is prepared."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Koch's first postulate: same microorganism in every case of the disease; isolation/infection/re-isolation follow.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements describes an event of the process of electron transport system correctly?",
    "options": [
     "Oxygen serves as a terminal electron acceptor in the production of ATP.",
     "Thirteen ATP molecules are invested when electrons are transferred from NADH/FADH2 to O2.",
     "More than 90% of the total ATP is produced by substrate-level phosphorylation.",
     "It happens due to the difference in pH as the inside mitochondrial membrane is more acidic."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Oxygen is terminal electron acceptor forming water; most ATP is oxidative, intermembrane space is acidic side.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following ions are used to facilitate the release of neurotransmitters to the synaptic cleft before binding to postsynaptic receptor?",
    "options": [
     "Calcium ions",
     "Magnesium ions",
     "Potassium ions",
     "Sodium ions"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Ca2+ influx triggers vesicle fusion and neurotransmitter release.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Find the correct path way of reflex arc that prevents you from physical damage upon the sudden touching of hot plate.",
    "options": [
     "Interneuron → receptor → motor neuron → effector",
     "Sensory neuron → motor neuron → spinal cord → effector",
     "Sensory neuron → spinal cord → motor neuron → effector",
     "Interneuron → spinal cord → motor neuron → effector"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Receptor → sensory neuron → spinal cord → motor neuron → effector; best listed order is C.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In a complete oxidation of glucose molecule, how many net ATP molecules are produced by substrate level phosphorylation?",
    "options": [
     "2",
     "4",
     "8",
     "10"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Net 2 from glycolysis + 2 GTP from Krebs (2 turns) = 4.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the difference between aerobic and anaerobic respirations?",
    "options": [
     "Aerobic respiration ends with different products while the same product results in anaerobic respiration.",
     "Proteins are the main respiratory substrate for both aerobic and anaerobic respiration.",
     "Aerobic respiration produces much more energy than anaerobic respiration.",
     "Glycolysis is the first pathway for aerobic while Kreb's cycle is for anaerobic respiration."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Aerobic complete oxidation yields far more ATP (~36-38) than anaerobic (2 net); glycolysis starts both.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "How ultrafiltration takes place in the human kidney? By",
    "options": [
     "increasing the concentration of urine in the muscular sac using a collecting duct",
     "building the pressure of the knot of blood vessels in the Bowman's capsule",
     "diffusing of glucose molecules into the first coiled tubule of microvilli",
     "reabsorbing of water into the blood in the second coiled tubule using ADH"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). High pressure in glomerulus (knot of capillaries) forces filtrate into Bowman's capsule.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Assume a patient with type II diabetes gets an advice to practice regular exercise to raise the number of insulin receptors. Then, how does insulin regulate the blood glucose level if it is high in this patient? It stimulates",
    "options": [
     "glycolysis, which converts glucose into pyruvate.",
     "glycogenesis, which converts glucose into glycogen.",
     "lipolysis that converts fatty acid into glucose.",
     "gluconeogenesis that creates glucose from amino acids."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Insulin lowers glucose mainly by glycogenesis (glucose to glycogen storage).",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Imagine the water content of the blood is low when you take in much salt with your food. What would happen in your kidney to regulate this situation? Osmoreceptor stimulates the",
    "options": [
     "adrenal gland to release adrenalin that increases conversion of glycogen to glucose in the blood.",
     "hypothalamus that release aldosterone and sodium ions to reabsorb back into the blood.",
     "pituitary gland to release ADH to reabsorb water back into the blood.",
     "ADH to release cortisone that promotes resistance to water stress."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Osmoreceptors trigger pituitary ADH release; collecting ducts reabsorb more water.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following causes of variation allows infertile hybrids to become fertile in plant evolution?",
    "options": [
     "Reproductive isolation",
     "Sympatric speciation",
     "Polyploidy cell",
     "Geographical separation"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Chromosome doubling (polyploidy) gives each chromosome a pairing partner, restoring fertility.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "This item is based on the following course of human evolution. 1.Use of fire and other tools 2.Increase in brain size 3.Emergence of Homo sapiens 4.Bipedal walking and arboreal life. Which of the following is the correct order of the above evolutionary time line markers?",
    "options": [
     "2, 1, 3, 4",
     "1, 3, 4, 2",
     "3, 2, 4, 1",
     "4, 2, 1, 3"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2017 E.C., Temari.et past paper). Bipedalism first, then brain enlargement, fire/tools, finally Homo sapiens.",
    "source": "Temari.et Grade 12 Biology entrance exam 2017 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/b3f53df3/Grade-12-Biology_2017-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2017 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is a major carbohydrate found in plants that humans cannot digest?",
    "options": [
     "Glycogen",
     "Fructose",
     "Cellulose",
     "Maltose"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Cellulose beta-1,4 links cannot be cut by human enzymes; passes as fibre.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following best describes the difference between saturated and unsaturated fatty acids?",
    "options": [
     "Saturated fatty acids have one or more double bonds between carbon atoms, while unsaturated fatty acids have only single bonds.",
     "Saturated fatty acids are typically found in plants, while unsaturated fatty acids are found in animals.",
     "Saturated fatty acids have no double bonds between carbon atoms, while unsaturated fatty acids have one or more double bonds.",
     "Saturated fatty acids are liquid at room temperature, while unsaturated fatty acids are solid."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Saturated = no C=C double bonds; unsaturated = one or more.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which part of the digestive system is responsible for producing enzymes that digest carbohydrates, proteins, and fats?",
    "options": [
     "Stomach",
     "Small intestine",
     "Pancreas",
     "Liver"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Pancreatic juice has amylase, proteases and lipase together.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the main product of anaerobic respiration in muscle cells during vigorous exercise?",
    "options": [
     "Lactic acid",
     "Ethanol",
     "Oxygen",
     "Carbon dioxide"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Muscle anaerobic respiration reduces pyruvate to lactic acid, regenerating NAD+.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following best describes the process of fermentation in yeast cells?",
    "options": [
     "Yeast cells use oxygen to break down glucose and produce ATP, water, and carbon dioxide.",
     "Yeast cells break down glucose without oxygen, producing ethanol and carbon dioxide.",
     "Yeast cells produce ATP by converting lactic acid into energy.",
     "Yeast cells use lactic acid as the main energy source in the absence of oxygen."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Yeast fermentation: glucose without oxygen to ethanol + CO2, net 2 ATP.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements about red blood cells is true?",
    "options": [
     "Red blood cells have a nucleus and live for about 10-20 days.",
     "Red blood cells are shaped as biconcave discs, which gives them a large surface area for oxygen exchange.",
     "Red blood cells are responsible for fighting infections in the body.",
     "Red blood cells are made in the liver and transport carbon dioxide around the body."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Mature RBCs are anucleate biconcave discs, ~120 days, large surface for gas exchange.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In the ABO blood group system, which blood type can receive blood from any of the four ABO blood types?",
    "options": [
     "Type A",
     "Type B",
     "Type AB",
     "Type O"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). AB has both antigens, neither antibody: universal recipient. O is universal donor.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is NOT a characteristic of bacteria?",
    "options": [
     "Bacteria are single-celled organisms.",
     "Bacterial cells contain a nucleus to store genetic material.",
     "Bacteria can have structures like flagella to help them move.",
     "Some bacteria are useful for processes like fermentation and decay."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Bacteria are prokaryotes with nucleoid, no membrane-bound nucleus.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the primary role of neurotransmitters at a synapse?",
    "options": [
     "To produce electrical impulses",
     "To cross the synapse and start an electrical impulse in the next neuron",
     "To insulate the axon for faster impulse transmission",
     "To repair damaged neurons"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Neurotransmitter diffuses across cleft and depolarises next neuron.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following conditions can be corrected using concave (diverging) lenses?",
    "options": [
     "Long sight",
     "Short sight",
     "Astigmatism",
     "Presbyopia"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Short sight focuses in front of retina; concave lens diverges rays back onto retina.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which physiological response helps conserve heat when the core body temperature drops?",
    "options": [
     "Sweating",
     "Vasodilation",
     "Vasoconstriction",
     "Panting"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Vasoconstriction reduces skin blood flow and heat loss.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following structures in a leaf is primarily responsible for controlling gas exchange and water loss?",
    "options": [
     "Palisade mesophyll",
     "Stomata",
     "Xylem",
     "Phloem"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Stomata with guard cells control gas exchange and transpiration loss.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is NOT a requirement for photosynthesis?",
    "options": [
     "Water",
     "Carbon dioxide",
     "Chlorophyll",
     "Nitrogen"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Photosynthesis needs CO2, water, light, chlorophyll; nitrogen is for proteins, not the reaction.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is responsible for the movement of water from the roots to the leaves in plants?",
    "options": [
     "Active transport",
     "Transpiration",
     "Photosynthesis",
     "Respiration"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Transpiration pull draws cohesive xylem water column upward.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the role of guard cells in the process of transpiration?",
    "options": [
     "They absorb water from the soil.",
     "They open and close the stomata to regulate water loss.",
     "They transport sugars through the plant.",
     "They produce chloroplasts for photosynthesis."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Guard cell turgor opens/closes stomatal pore.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the primary function of auxins (IAA) in plants?",
    "options": [
     "Inhibit cell division",
     "Stimulate root growth",
     "Stimulate cell elongation and shoot growth",
     "Promote fruit ripening"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). IAA loosens shoot cell walls, elongation; fruit ripening is ethylene.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "How does auxin (IAA) affect the growth of shoots and roots in response to gravity?",
    "options": [
     "Auxin promotes growth in both shoots and roots",
     "Auxin promotes growth in shoots and inhibits growth in roots",
     "Auxin inhibits growth in both shoots and roots",
     "Auxin inhibits growth in shoots and promotes growth in roots"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Same auxin concentration promotes shoot elongation, inhibits root elongation: shoot bends up, root down.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What causes the denaturation of an enzyme?",
    "options": [
     "Low temperature and acidic pH",
     "High heat, extreme pH, heavy metals, or solvents",
     "Low concentration of substrate",
     "An increase in enzyme concentration"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Heat/extreme pH/heavy metals break bonds holding enzyme fold; cold only slows.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the primary function of oxidoreductase enzymes?",
    "options": [
     "Catalyze the transfer of functional groups.",
     "Catalyze the breakdown of starch.",
     "Catalyze oxidation-reduction reactions by transferring electrons.",
     "Catalyze the joining of two molecules using ATP."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Oxidoreductases transfer electrons/hydrogen; transferases move functional groups, ligases join with ATP.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the main difference between the structure of DNA and RNA?",
    "options": [
     "DNA has a single strand, while RNA has a double strand",
     "DNA contains uracil, while RNA contains thymine",
     "DNA contains deoxyribose, while RNA contains ribose",
     "DNA contains ribose, while RNA contains deoxyribose"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). DNA sugar deoxyribose, RNA ribose; DNA thymine, RNA uracil.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the primary function of meiosis in organisms?",
    "options": [
     "To produce genetically identical daughter cells for growth and repair",
     "To produce gametes (sex cells) with half the number of chromosomes",
     "To replicate DNA for cellular repair",
     "To divide somatic cells for tissue regeneration"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Meiosis makes haploid gametes; identical daughters is mitosis.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 4 Cell Reproduction"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What happens during the S phase of the cell cycle?",
    "options": [
     "The cell grows and accumulates nutrients",
     "DNA is replicated to form sister chromatids",
     "The nuclear envelope dissolves, and chromosomes condense",
     "The cytoplasm divides into two separate cells"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). S = synthesis: DNA replication. Growth is G1, cytokinesis divides cytoplasm.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 4 Cell Reproduction"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In a monohybrid cross, when two heterozygous individuals (Tt x Tt) are crossed, what is the expected phenotypic ratio of the offspring?",
    "options": [
     "1:1",
     "3:1",
     "2:1",
     "1:2:1"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). 1 TT:2 Tt:1 tt genotypic; 3 dominant : 1 recessive phenotypic.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following statements best describes Mendel's Law of Independent Assortment?",
    "options": [
     "Alleles for a single trait separate during meiosis",
     "Alleles for different traits separate independently of each other during meiosis",
     "Dominant traits will always be expressed in offspring",
     "Recessive traits will always be expressed when two recessive alleles are inherited"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Different genes assort independently (different chromosomes); single trait separation is segregation.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the key difference between prokaryotic and eukaryotic cells?",
    "options": [
     "Eukaryotic cells have no nucleus, while prokaryotic cells have a nucleus.",
     "Eukaryotic cells are unicellular, while prokaryotic cells are multicellular.",
     "Prokaryotic cells have no membrane-enclosed nucleus, while eukaryotic cells do.",
     "Eukaryotic cells lack cell membranes, while prokaryotic cells have them."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Prokaryote DNA free in nucleoid; eukaryote DNA in membrane-bound nucleus.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following best describes the habitat of Archaea?",
    "options": [
     "Archaea are only found in warm, tropical climates.",
     "Archaea inhabit extreme environments such as hot springs, saline lakes, and deep-sea vents.",
     "Archaea only live in the human gut.",
     "Archaea thrive in forested areas with abundant rainfall."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Archaea are extremophiles of hot springs, salt lakes, vents (some also in gut, so 'only' fails).",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the primary difference between fungi and plants?",
    "options": [
     "Fungi can photosynthesize, while plants cannot.",
     "Fungi do not have cell walls, while plants do.",
     "Fungi have chitin in their cell walls, while plants have cellulose.",
     "Fungi are always unicellular, while plants are always multicellular."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Fungal walls chitin, plant walls cellulose; fungi heterotrophic, no chlorophyll.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following diseases is caused by the protozoan Plasmodium?",
    "options": [
     "Giardiasis",
     "Malaria",
     "Toxoplasmosis",
     "Amoebiasis"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Plasmodium, carried by female Anopheles, causes malaria.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the primary mode of transmission for Leishmania parasites?",
    "options": [
     "Contaminated water",
     "Mosquito bites",
     "Sand fly bites",
     "Direct human-to-human contact"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Leishmania transmitted by female phlebotomine sand fly bite.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the outer protein shell of a virus called?",
    "options": [
     "Envelope",
     "Genome",
     "Capsid",
     "Peplomer"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Capsid is protein coat; envelope is outer lipid layer in some viruses.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following types of viruses contain RNA as their genetic material?",
    "options": [
     "Papovavirus",
     "Parvovirus",
     "Retroviruses",
     "Herpesvirus"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Retroviruses carry RNA + reverse transcriptase; others listed are DNA viruses.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the main difference between alpha-D-glucose and beta-D-glucose?",
    "options": [
     "The number of carbon atoms",
     "The position of the hydroxyl group on carbon 1",
     "The type of glycosidic bond formed",
     "The size of the glucose molecule"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Alpha OH below ring at C1, beta above; bond type follows from this.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What type of reaction results in the formation of disaccharides from monosaccharides?",
    "options": [
     "Hydrolysis",
     "Condensation",
     "Oxidation",
     "Reduction"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Condensation removes water forming glycosidic bond; hydrolysis splits.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following lipids are made up of fatty acids, glycerol or other alcohol, and phosphoric acid?",
    "options": [
     "Triglycerides",
     "Waxes",
     "Phospholipids",
     "Sterol"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Phospholipid: glycerol + 2 fatty acids + phosphate; basis of membrane bilayer.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the primary function of the Calvin cycle in photosynthesis?",
    "options": [
     "To split water molecules",
     "To convert light energy into chemical energy",
     "To fix carbon and produce glucose",
     "To generate oxygen gas"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Calvin cycle fixes CO2 using ATP/NADPH from light reactions.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Where does the light-dependent reaction of photosynthesis take place?",
    "options": [
     "In the stroma of the chloroplast",
     "In the cytoplasm",
     "In the thylakoid membranes of the chloroplast",
     "In the mitochondria"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Photosystems in thylakoid membranes; stroma is Calvin cycle.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the role of NADPH in the light-dependent reactions of photosynthesis?",
    "options": [
     "To produce ATP",
     "To provide reducing power for the Calvin cycle",
     "To absorb light energy",
     "To split water molecules"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). NADPH carries reducing power to reduce fixed carbon in stroma.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following plants uses the C4 pathway for carbon fixation?",
    "options": [
     "Peanuts",
     "Cacti",
     "Sugarcane",
     "Soybeans"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Sugarcane (maize, sorghum) C4; cacti CAM, peanut/soybean C3.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the primary reason that C4 and CAM plants are more efficient in hot, dry climates?",
    "options": [
     "They have larger stomata",
     "They reduce photorespiration by increasing CO2 concentration in their cells",
     "They do not require light for photosynthesis",
     "They only perform photosynthesis at night"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). CO2 concentration at rubisco suppresses photorespiration, saving water.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What does photorespiration involve in C3 plants?",
    "options": [
     "The enzyme rubisco adds O2 instead of CO2 to RuBP, wasting energy",
     "The plant fixes CO2 twice in one cycle",
     "The plant produces excess sugars that are stored for later use",
     "The plant converts light energy directly into ATP without CO2 fixation"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Rubisco oxygenation of RuBP wastes carbon/energy, worse when stomata close in heat.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Where does glycolysis occur in a eukaryotic cell?",
    "options": [
     "Mitochondria",
     "Cytosol",
     "Nucleus",
     "Ribosomes"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Glycolysis in cytosol; link/Krebs/ETC in mitochondria.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following is a product of the Krebs cycle?",
    "options": [
     "Oxygen",
     "NADH, FADH2, ATP, and CO2",
     "Pyruvate",
     "Glucose"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Per turn: 3 NADH, 1 FADH2, 1 ATP/GTP, 2 CO2.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What occurs during the pyruvate oxidation (link reaction)?",
    "options": [
     "Glucose is broken into two pyruvate molecules",
     "Pyruvate is converted into acetyl CoA",
     "Oxygen is consumed to form water",
     "ATP is synthesized directly"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Pyruvate loses CO2, NADH formed, acetyl CoA enters Krebs.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the main purpose of a respirometer?",
    "options": [
     "To measure the volume of carbon dioxide produced during respiration",
     "To measure the temperature change during aerobic respiration",
     "To measure the volume of oxygen consumed during aerobic respiration",
     "To measure the amount of glucose used in the respiration process"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Soda lime absorbs CO2, so fluid movement measures O2 uptake.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What happens during fermentation in the absence of oxygen?",
    "options": [
     "Oxygen is consumed to produce ATP",
     "Pyruvate is converted to lactate or ethanol to regenerate NAD+",
     "The electron transport chain produces ATP",
     "Glucose is completely oxidized to carbon dioxide and water"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2018 E.C., Temari.et past paper). Fermentation regenerates NAD+ so glycolysis continues, net 2 ATP.",
    "source": "Temari.et Grade 12 Biology entrance exam 2018 E.C. version 2 answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/57f4658d/Grade-12-Biology_2018-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2018 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Bacterial cell wall is unique due to its",
    "options": [
     "Chemical composition",
     "Freely permeability",
     "Selective permeability",
     "Mechanical support"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Peptidoglycan/murein wall is unique to bacteria; cellulose plants, chitin fungi.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which genus of bacteria oxidize hydrogen sulphide to sulphate and make sulphate ions available to be taken by plant roots from the soil?",
    "options": [
     "Klebsiella",
     "Desulphovibrio",
     "Azotobacter",
     "Thiobacillus"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Thiobacillus oxidises H2S to sulphate; Desulphovibrio does reverse, others fix nitrogen.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following diseases is caused by food poisoning bacteria?",
    "options": [
     "Candidiasis",
     "Salmonellosis",
     "Tuberculosis",
     "Pneumonia"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Salmonella in contaminated food; candidiasis fungal, TB/pneumonia droplet.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is correct concerning the reproductive cycles of viruses?",
    "options": [
     "Both lytic and lysogenic life cycles release new viruses without the genetic alteration of the host cell",
     "In lysogenic life cycle the DNA of the virus integrate with the hostcell's DNA",
     "Both lytic and lysogenic life cycles undergo the same life cycle but ending with different results",
     "In lytic life cycle, viruses are released without killing the host cell."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Lysogenic viral DNA integrates into host DNA; lytic release bursts/kills host.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Unlike free living cells, viruses are completely",
    "options": [
     "pathogenic to a living cell",
     "mutual to a living cell",
     "parasitic to a living cell",
     "harmful to a living cell"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Viruses are obligate parasites: no ribosomes/metabolism, need living cell.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Assume you wanted to demonstrate compatibility of blood groups. You took four test tubes labelled O, A, B, and AB based on the blood group that each test tube contains. Then you added unknown blood sample in to each tube and no agglutination was observed in each test tube. From you can conclude that the unknown blood sample was,",
    "options": [
     "blood group AB",
     "blood group O",
     "blood group A",
     "blood group B"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). No clumping even with O antibodies means no A/B antigens: group O.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Even though pasteurization is a technique used to heat milk, beer and other foods, it cannot preserve food unspoiled for years because it.",
    "options": [
     "Cannot kill pathogenic micro organisms",
     "Reduces the nutritional of the food",
     "is conducted in containers that are not properly sealed",
     "uses mild temperature that kills most but not all bacteria"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Mild heat kills most pathogens but spores survive; not sterilisation.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "During gas exchange between the alveoli and blood capillaries, oxygen is absorbed by the blood while carbon dioxide is removed This opposite direction of gas exchange occurs due to",
    "options": [
     "Difference in the concentration gradient of oxygen and carbondioxide.",
     "Difference in the molecular size of oxygen and carbon dioxide.",
     "Thicker layer Of the capillaries.",
     "The small surface area of the alveoli."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Each gas diffuses down its own gradient, opposite directions.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The following is a list of functions of the components of blood. 1 Transport of oxygen 2 Eight against diseases 3 Cause blood clotting. Which one of the following is a correct order of blood components responsible for the above functions respectively?",
    "options": [
     "White blood cells, platelets, red blood cells",
     "Platelets, white blood cells, red blood cells",
     "Red blood cells, white blood cells, platelets",
     "Red blood cells, platelets, white blood cells"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). RBC oxygen, WBC defence, platelets clotting. 'Eight' as in source for fight.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the cause of the back flow of blood in to the atria from the ventricles? It could be damage of the",
    "options": [
     "aorta",
     "pulmonary artery",
     "pulmonary vein",
     "valves."
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Atrioventricular valves prevent backflow into atria.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The capillaries are blood vessels that have thin wall and large surface area since their function is",
    "options": [
     "transport of oxygenated blood",
     "exchange of substances",
     "to return blood to the heart",
     "transport of de oxygenated blood."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Thin wall + huge surface = exchange with tissues.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "During image formation, light is refracted twice before it is focused on the retina. This phenomenon happens at the",
    "options": [
     "Aqueous humor and lens",
     "iris and lens",
     "lens and vitreous humour",
     "comea and lens"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Refraction mainly at cornea then lens; iris controls light amount. 'comea' as in source.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A patient exhibited symptoms of weight loss, sweating and irritability and the doctor suspected an endocrine malfunction that can be related to the",
    "options": [
     "pancreas",
     "adrenal gland",
     "thyroid glands",
     "gonads"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Overactive thyroid raises metabolic rate: weight loss, sweating, irritability.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Secretions of endocrine glands require receptors on cell membrane to be picked by their targets while exocrine secretions do not. This is because",
    "options": [
     "exocrine glands secrete hormone directly to the blood stream.",
     "endocrine glands are ductless.",
     "exocrine glands are controlled by the nervous system.",
     "endocrine glands produce protein - based hormones."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Ductless endocrine hormones travel in blood to all cells; receptors give specificity. Exocrine use ducts.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Why are vaccines important? because they help to",
    "options": [
     "trigger the immune system",
     "kill pathogens",
     "prevent functional diseases.",
     "heal wounds"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Vaccine triggers antibodies + memory cells without causing disease.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which Of the following diseases is caused by a DNA virus?",
    "options": [
     "Cold sore",
     "Aids",
     "Swine flu",
     "Corona"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Herpes simplex (cold sore) DNA virus; HIV, influenza, coronavirus RNA.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which stage of the nitrogen cycle needs the role of Rhizobium?",
    "options": [
     "Decomposition",
     "Denitrification",
     "Nitrogen fixation",
     "Nitrification"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Rhizobium in legume nodules fixes N2 to ammonia.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "A key aspect in the process of recovery of an ecosystem through succession is that.",
    "options": [
     "pioneer species always make the environment better.",
     "higher organisms colonize the environment first.",
     "a climax community of lichens and mosses is established at the end",
     "pioneer species always tend to be lower animals."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Pioneers build soil/improve conditions for later species; lichens/mosses are pioneer, not climax.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following may NOT be regulated by a plant hormone?",
    "options": [
     "Seed dispersal",
     "Cell elongation",
     "Cell division",
     "Fruit ripening"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Auxin elongation, cytokinin division, ethylene ripening; dispersal by wind/water/animals.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 10 Biology Unit 2 Plants"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following plants is NOT endemic to Ethiopia?",
    "options": [
     "Noug",
     "Enset",
     "Zigba",
     "Mango"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Mango introduced from southern Asia; noug/enset/zigba are Ethiopian flora in textbook.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "Grade 9 Biology Unit 2 Characteristics and Classification of Organisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following national parks is characterized by the presence of wildlife such as elephant, lion, cheetah and giraffe?",
    "options": [
     "Bale mountains national park",
     "Awash national park",
     "Mago national park",
     "Simien mountains national park"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2014 E.C., Temari.et past paper). Mago (lower Omo) has elephant, lion, cheetah, giraffe; Bale nyala/wolf, Simien walia ibex.",
    "source": "Temari.et Grade 12 Biology entrance exam 2014 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ecaa9393/Grade-12-Biology_2014-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2014 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The quick withdrawal of your hand from a hot plate is an example of",
    "options": [
     "fixed action pattern.",
     "innate behavior.",
     "biological clock.",
     "key stimulus."
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Reflex withdrawal is innate/inborn, not learned.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following processes describes a biological clock?",
    "options": [
     "Removal of one's thumb from hot objects quickly",
     "The growing of plants towards light",
     "Circannual migration of birds from temperature to tropical areas",
     "Kinenis and taxes of woodlice and other simple animals"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Yearly (circannual) migration runs on internal biological clock. 'temperature' as in source for temperate.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Identify learned behavior from the following.",
    "options": [
     "Dog trained to hunt.",
     "Honey bee making honey.",
     "Child withdrawals hand from hot things.",
     "Ants making nest."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Trained dog is learned; honey-making, reflex, nest-building innate.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "It is possible to produce human insulin in a bacteria strain. The insulin gene should be inserted in a plasmid and the recombinant DNA plasmid should be inserted into a bacterium. What is the role of bacterium in this process?",
    "options": [
     "The source of insulin and modification",
     "The source of plasmid and insulin production",
     "Multiplying the recombinant DNA molecule",
     "Joining the gene of insulin with the gene of plasmid"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Bacterium copies recombinant plasmid as it divides and produces insulin; joining done in lab with ligase.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 12 Biology Unit 1 Applications of Biology"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Bacteria can cause diseases in all of the following mechanisms EXCEPT",
    "options": [
     "changing the genetic structure of host cells.",
     "entering living cells and disrupting metabolic systems.",
     "releasing toxins as they multiply.",
     "invading and growing on the tissues of organs."
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Bacteria invade tissues, release toxins, disrupt metabolism; inserting into host DNA is viral.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Functional diseases differ from infection discases in that they",
    "options": [
     "are caused by microorganisms.",
     "occur in the brain and heart.",
     "are common in females than males.",
     "show no signs of damage on the organ of organ system"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Functional disease: organ works badly without clear physical damage; infectious caused by microorganisms.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following is a correct comparison of lytic and lysogenic cycles of virus multiplication?",
    "options": [
     "Lysogenic cycle releases new viruses using only chronic cycle.",
     "Lytic cycle involves incorporation of viral DNA into the host DN",
     "Lytic cycle releases new viruses only by splitting the host cell.",
     "Both cycles damage the host cell DNA following infection."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Lytic release bursts host; lysogenic integrates viral DNA as prophage.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose two moles of glucose is burned aerobically. How many moles of ATP can be produced by substrate level phosphorylation in Krebs cycle?",
    "options": [
     "4",
     "6",
     "10",
     "8"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). 1 ATP/GTP per Krebs turn, 2 turns per glucose, 2 glucose = 4.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "During alcoholic fermentation, C02 is released when",
    "options": [
     "acetaldehyde is reduced",
     "pyruvate is oxidized",
     "pyruvate is decarboxylated",
     "ethanol is oxidized"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Pyruvate decarboxylation releases CO2 forming acetaldehyde, then reduced to ethanol.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "During anaerobic respiration, reduced NAD is required to",
    "options": [
     "split pyruvate to CO2 and acetaldeyde.",
     "reduce pyruvate to lactate.",
     "convert lactate into pyruvate.",
     "reduce pyruvate to acetyl CO2"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). NADH reduces pyruvate to lactate, regenerating NAD+ for glycolysis.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If one base in the six triplets of the gene coding for one of the four Polypeptides in the haemoglobin molecule alters the triplet from GAG To GTG, which one of the following biological terms best describes The above phenomenon?",
    "options": [
     "Mutation",
     "Cloning",
     "Translation",
     "Transcription"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Base substitution changing triplet is mutation (sickle-cell type).",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The theory that suggests \"life can evolve autonomously from non-living objects\" is known as",
    "options": [
     "cosmozoan theory",
     "spontaneous generation theory",
     "biochemical theory",
     "eternity theory"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Life from non-living matter = spontaneous generation; cosmozoan = from space.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements describes the evolutionary Theory of Lamarck?",
    "options": [
     "Acquired characteristics cannot be inherited",
     "Structures commonly used become more develoed",
     "Origin of species happens only through natural selection",
     "Species started complex and gradually become simple"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Lamarck: use and disuse, acquired traits inherited. Natural selection is Darwin.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The behavior which trainers look, if modified, could lead to the Desired behavior and reward such a behavior is",
    "options": [
     "innate",
     "instinct",
     "reflex",
     "operant"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Rewarding successive approximations shapes operant behaviour.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following examples of behavior describes when a animal stops responding to stimulus or cue after a period of repeated exposure?",
    "options": [
     "Imprinting",
     "Reflex",
     "Habituation",
     "Conditioning"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Habituation: response fades after repeated harmless stimulus.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "police man trained a dog on how to find explosive materials through Sniffing; on another instant the same police man observed a week old Puppy following him to the roadside. Which one of the following is Correct about the behaviors of the animal in the observation?",
    "options": [
     "The first case is genetically encoded and he second is adaptive",
     "Both of the cases indicate natural behavior of the animals",
     "Both of the cases indicate learned behavior of the animals",
     "The first cases develop through trial and the second genetically Coded."
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Trained sniffing = conditioning, puppy following = imprinting; both learned in textbook classification.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The Ethiopian wolf (Canis simensis) lives and hunt in packs. During patrolling their habitat, both male and female wolves of the group maintain their area with urine containing pheromone. This pattern of behavior best exemplifies",
    "options": [
     "courtship behavior",
     "territorial behavior",
     "operant behavior",
     "learned behavior"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Scent-marking/defending area is territorial behaviour.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "Grade 11 Biology Unit 2 Animals"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "The terrestrial biome characterized by cold temperature, dry Precipitation frozen soil and inhabited by migration birds is",
    "options": [
     "boreal forests",
     "deserts",
     "tropical montane forests",
     "tundra"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Tundra: cold, low precipitation, permafrost, migratory birds; boreal has conifer forest.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following explains biodiversity?",
    "options": [
     "The variability among living organisms, within species, and of Ecosystem.",
     "The large number of human races in the world",
     "The similarity and differences of organisms which live in different Ecosystems",
     "Large number of organisms in the ecosystem"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2013 E.C., Temari.et past paper). Biodiversity is variety within species, between species and of ecosystems, not just abundance.",
    "source": "Temari.et Grade 12 Biology entrance exam 2013 E.C. answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/ae8595bd/Grade-12-Biology_2013-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2013 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is true regarding the need for recycling nutrients through an ecosystem?",
    "options": [
     "It depletes the resources hence infinite resources become limited By process",
     "It pollutes the environment hence waste products are accumulated During the process",
     "It is energy consuming process hence nutrients are constantly Created and destroyed",
     "It is the key to saving the earth hence nutrients become available"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Decomposers return nutrients to soil/water/air for reuse; matter is recycled, not created/destroyed.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the impact of humans on the sulphur cycle? Production of",
    "options": [
     "Sulphur dioxide through combustion of fossil fuels",
     "Sulphate through weathering and oxidation of rocks",
     "Hydrogen sulphide through oxidation of sulphur",
     "Sulphur through decomposition of dead matter"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Burning fossil fuels releases SO2, later acid rain.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "As succession progresses, the bare land turns out to be productive Due to the fact that the",
    "options": [
     "environment becomes less stable",
     "abiotic conditions remain unchanged",
     "species diversity and richness falls",
     "amount and depth of the soil increases"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Pioneers break rock and add organic matter, soil deepens.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "As energy from the sun, enters the ecosystem in the form of light, one of the following happens to it. It",
    "options": [
     "goes on increasing along the tropic level from primary produces to decomposers",
     "remains much of the time the same but increases as it reaches decomposers",
     "goes on decreasing along the tropic level from primary producers to decomposers",
     "depends on the type of tropic level and changes at each tropic level irregularly"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Energy is lost as heat at each trophic transfer, decreasing upward. 'tropic' as in source.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Suppose a self fertilizing organism has AaBb genotype, how many different types of gametes would it produce if there is no linkage?",
    "options": [
     "16",
     "8",
     "12",
     "4"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Independent assortment: AB, Ab, aB, ab = 4 gamete types.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the chemical composition of bacterial cell wall?",
    "options": [
     "starch",
     "capsule",
     "Cellulose",
     "Peptidoglycan"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Bacterial wall peptidoglycan; cellulose plant wall.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In this biology section, a biology student applied a Gram stain two groups of bacteria named X and Y. At the end, he observed that the bacteria X stained purple while bacteria Y stained pink, which of the following could be the correct conclusion of his experiment? Bacteria",
    "options": [
     "X and Y are both Gram negative",
     "Y are Gram positive and X are Gram negative",
     "X are Gram positive and Y are Gram negative",
     "Y and X are both Gram positive"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Gram-positive retain crystal violet (purple); Gram-negative take counterstain (pink).",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "As compared to infections diseases, functional diseases",
    "options": [
     "can spread through the bite of insects",
     "are passed from person to person through reservoirs",
     "are Caused by pathogenic microorganisms",
     "can result from malfunction of organs"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Functional = organ malfunction; infectious = pathogens, transmissible.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "Grade 9 Biology Unit 5 Human Health, Nutrition and Disease"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Bacteria are used in the production of vinegar to",
    "options": [
     "dilute ethanoic acid in to vinegar",
     "produce alcohol in beer",
     "supply oxygen for the fermenter",
     "oxidise alcohol to ethanoic acid"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Acetobacter oxidises ethanol to ethanoic (acetic) acid.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "Grade 12 Biology Unit 2 Microorganisms"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Among the parts of the cell, which organelles are bounded with Double membrane?",
    "options": [
     "Vacoule, endoplasmic reticulum, and ribosome",
     "Gogibody, chloroplast and lysosome",
     "Lysosome, Vacoule and nucleus",
     "Nucleus, mitochondria and chloroplast"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Nucleus, mitochondria, chloroplast double membrane; ER/Golgi/lysosome/vacuole single, ribosome none.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Why are cells that secrete hormones and enzymes rich in rough endoplasmic reticulum? Because they produce more:",
    "options": [
     "Carbohydrates",
     "Lipids",
     "Proteins",
     "ATP"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Rough ER (ribosomes) makes proteins for secretion; enzymes/hormones are proteins/peptides.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What is the role of cholesterol in the cell membrane?",
    "options": [
     "maintain the membrane fluidity",
     "anchor integral proteins with the membrane",
     "serve as signals to other membrane of cells",
     "make the membrane selectively permeable"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Cholesterol buffers membrane fluidity (prevents too fluid/rigid).",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If potato cells are immersed in a hypertonic solution, they will",
    "options": [
     "gain water and haemolysed",
     "lose water and plasmolysed",
     "gain water and become larger",
     "lose water and become turgid"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Hypertonic: water leaves by osmosis, protoplast shrinks from wall (plasmolysis).",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which molecule of the plasma membrane contains carbohydrate Chains and allows identification of the cell by the immune system?",
    "options": [
     "Peripheral proteins",
     "Integral proteins",
     "Glyco proteins",
     "Channel proteins"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Glycoprotein carbohydrate chains act as cell identity markers.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "Grade 9 Biology Unit 3 Cells"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Red - green colour blindness is due to X-Iinked gene and determined By the recessive alleles. Which one of the following is true about this Condition?",
    "options": [
     "Expressed in both sexes equally if the parents arel carriers",
     "Female inherit one sexes allele from each parent and become Affected",
     "It affects males due alleles inherited from the father",
     "It is much more common in females"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Female affected only with recessive allele from both parents; males get X from mother, condition commoner in males.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which one of the following statements is true about chromosome? It Is",
    "options": [
     "made up of DNA which is tightly coiled many times around histones",
     "clearly visible in the nucleus when the cell is not dividing",
     "divided in two equal sections by the centromere",
     "Loosely organized throughout the nucleus when the cell is dividing"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Chromosome = DNA coiled around histones; condenses visible during division.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Consider the following disordered events of transcription l. RNA polymerase crosses a stop sequence in the gene II. RNA polymerase reads the antisense DNA strand and builds mRNA Ill.mRNA molecule detaches from DNA and the DNA rejoin IV.RNA polymerase binds to the promoter which signals the DNA To unwind. Which one is the correct sequence of events during transcription?",
    "options": [
     "I -> IV -> III",
     "IV -> I -> II -> III",
     "IV -> II -> I -> III",
     "I -> IV -> III -> II"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Promoter binding/unwind, build mRNA, stop sequence, mRNA detaches.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Which of the following bases are the triplets of codes in the mRNA That cease translation and the ribosome folds the polypeptide into its Final structure?",
    "options": [
     "UAA, UAG and UGA",
     "TAA, TAG and TGA",
     "ATT, ATCandACT",
     "CCC, UUA and GUU"
    ],
    "correct": "A",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Stop codons in mRNA: UAA, UAG, UGA (U not T).",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "What makes Ethiopia rich in biodiversity which deserves a global attention?",
    "options": [
     "Uniformity of high lands and low lands",
     "Similar terrestrial and aquatic biomes",
     "Variation in topography and vegetation",
     "Narrow range in altitude and climate"
    ],
    "correct": "C",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Varied topography/altitude/climate/vegetation creates many habitats.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "Why maintaining habitats is the key and fundamental aspect to conserve biodiversity? Because",
    "options": [
     "preserving habitats leads to decreased species richness and abundance",
     "replacing natural habitats by artificial ones increases food security",
     "disturbance of habitats makes the population well adapted",
     "destruction of habitats is the leading cause of extinction"
    ],
    "correct": "D",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Habitat destruction is leading extinction cause, so protecting habitats is fundamental.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "If the particular triplet of bases in the sense strand of DNA is AGT, Then the corresponding codon for the transcribed mRNA will be",
    "options": [
     "UCA",
     "AGU",
     "ACU",
     "UGA"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). mRNA matches sense/coding strand with U for T: AGT -> AGU.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   },
   {
    "type": "mcq",
    "section": "Entrance",
    "text": "In the bare bottom of a newly formed pond a biologist observed emergence of new algae. The form of succession he observed can be best described as",
    "options": [
     "secondary succession",
     "primary succession",
     "early succession",
     "late succession"
    ],
    "correct": "B",
    "explanation": "Collected entrance question (2012 E.C., Temari.et past paper). Colonisation of bare, previously lifeless surface is primary succession.",
    "source": "Temari.et Grade 12 Biology entrance exam 2012 E.C. selected questions answer key (site states real entrance questions)",
    "sourceUrl": "https://content.temari.et/past-papers/bc741b67/Grade-12-Biology_2012-EC_Entrance-Exam_Answer-Key.pdf",
    "year": "2012 E.C.",
    "topic": "General"
   }
  ]
 }
]);
// ===== End collected entrance =====

// Make the library available to app.js (and to Node, for testing).
if (typeof module !== "undefined" && module.exports) {
  module.exports = QUIZZES;
}
