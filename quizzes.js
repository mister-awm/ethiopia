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
   }
  ]
 }
]);
// ===== End collected entrance =====

// Make the library available to app.js (and to Node, for testing).
if (typeof module !== "undefined" && module.exports) {
  module.exports = QUIZZES;
}
