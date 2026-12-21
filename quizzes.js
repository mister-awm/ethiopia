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

// Make the library available to app.js (and to Node, for testing).
if (typeof module !== "undefined" && module.exports) {
  module.exports = QUIZZES;
}
