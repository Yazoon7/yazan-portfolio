/** Determines which CSS/SVG illustration renders when no cover image exists. */
export type PreviewType = "embedded" | "waveform" | "logic" | "ai";

/** A real photo, screenshot, or video shown on a project detail page. */
export type MediaItem = {
  kind: "image" | "video";
  src: string;
  /** Image alt text, or accessible label for a video. Required for a11y. */
  alt: string;
  caption?: string;
  /** Span the full width of the media grid (good for videos / hero shots). */
  wide?: boolean;
  /** How the asset fills its frame. Schematics look best with "contain". */
  fit?: "cover" | "contain";
  /** Optional poster frame for videos. */
  poster?: string;
};

/** A downloadable / openable supporting document (report, write-up). */
export type ProjectDoc = {
  label: string;
  href: string;
  /** Short type label shown in the UI, e.g. "DOCX" or "PDF". */
  kind: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  tools: string[];
  status: string;
  highlights: string[];
  /** Key technical concepts this project exercises. */
  focusAreas: string[];
  /** What this project demonstrates about engineering ability. */
  demonstrates: string[];
  /** Controls the SVG illustration shown when no cover image is set. */
  previewType: PreviewType;
  /** Real cover image path. When set, replaces the SVG placeholder. */
  coverImage?: string;
  /** Accessible alt text for the cover image. */
  coverAlt?: string;
  /** How the cover image fills the card preview frame. Defaults to "cover". */
  coverFit?: "cover" | "contain";
  /** Heading used for the media section on the detail page. */
  mediaTitle?: string;
  /** Real photos / screenshots / videos for the detail page. */
  media?: MediaItem[];
  /** Supporting documents (reports, write-ups) for the detail page. */
  documents?: ProjectDoc[];
  /**
   * Honest placeholder slots — only used as a fallback for projects that do
   * not yet have real `media` or `documents`.
   */
  mediaSlots?: { label: string; note: string }[];
};

export const projects: Project[] = [
  {
    slug: "arduino-parking-sensor",
    title: "Ultrasonic Sensor Parking Assistance System",
    category: "Embedded · Sensors · Arduino",
    description:
      "An embedded parking assistance prototype built with an HC-SR04 ultrasonic sensor, Arduino, 16×2 LCD display, and buzzer — classifying distance into Far, Close, and Stop states with visual and audio feedback.",
    overview:
      "I built this system to help guide a vehicle while parking by measuring the distance between it and an obstacle in real time. An HC-SR04 ultrasonic sensor sends and receives sound pulses to calculate distance, which the Arduino then classifies into three zones — Far, Close, and Stop. Each zone drives both a 16×2 LCD display with a clear text label and a buzzer that escalates in urgency as the distance decreases. The entire circuit was assembled on a breadboard, and the firmware was written in C++ using the Arduino IDE.",
    tools: [
      "Arduino Uno",
      "HC-SR04 Ultrasonic Sensor",
      "16×2 LCD Display",
      "Buzzer",
      "Breadboard",
      "Arduino IDE",
      "C++",
    ],
    status: "Completed · 2025",
    highlights: [
      "Implemented pulse-echo distance measurement using the HC-SR04 sensor and Arduino timing functions.",
      "Designed a three-state proximity system (Far / Close / Stop) with matching LCD text output and escalating buzzer feedback.",
      "Interfaced a 16×2 LCD display over GPIO to provide clear, real-time visual feedback alongside the audio alert.",
      "Calibrated sensor readings to reduce noise and improve accuracy at close range on a breadboard prototype.",
    ],
    focusAreas: [
      "Embedded C++",
      "Pulse-echo timing",
      "Sensor interfacing",
      "LCD and GPIO control",
      "Digital I/O control",
      "Breadboard prototyping",
    ],
    demonstrates: [
      "Ability to build a complete embedded system from circuit assembly through to working firmware.",
      "Understanding of pulse-echo timing and real-time distance measurement at the hardware level.",
      "Multi-output feedback design — driving both an LCD display and a buzzer from the same sensor reading.",
      "Iterative hardware debugging: calibrating real sensor output rather than relying on ideal datasheet values.",
    ],
    previewType: "embedded",
    coverImage: "/images/projects/arduino-parking-project/prototype.JPG",
    coverAlt:
      "Breadboard parking-assistance prototype with a 16×2 LCD and HC-SR04 ultrasonic sensor mounted on a model parking bay.",
    coverFit: "cover",
    mediaTitle: "Build & Demo",
    media: [
      {
        kind: "video",
        src: "/images/projects/arduino-parking-project/demovid.MP4",
        alt: "Demonstration video of the ultrasonic parking assistance prototype reacting to an approaching object.",
        caption:
          "Working demo — the system updates the LCD and buzzer as an object moves through the Far, Close, and Stop zones.",
        wide: true,
      },
      {
        kind: "image",
        src: "/images/projects/arduino-parking-project/prototype.JPG",
        alt: "Assembled prototype showing the LCD, ultrasonic sensor, and breadboard wiring on the model parking bay.",
        caption: "Completed prototype assembled on a breadboard.",
        fit: "cover",
      },
      {
        kind: "image",
        src: "/images/projects/arduino-parking-project/wiring.JPG",
        alt: "Close-up of the breadboard wiring connecting the HC-SR04 sensor, LCD, and buzzer to the Arduino.",
        caption: "Hardware setup — wiring between the Arduino, HC-SR04 sensor, LCD, and buzzer.",
        fit: "cover",
      },
    ],
  },
  {
    slug: "fpga-quartus-digital-systems",
    title: "D Latch and D Flip-Flop Simulation",
    category: "Digital Logic · FPGA · Quartus",
    description:
      "A Quartus II sequential logic lab comparing level-sensitive D latch behavior with edge-triggered D flip-flop behavior through schematic design and simulation waveforms.",
    overview:
      "A Digital Systems I lab studying sequential logic circuits in Quartus II using D latches and D flip-flops. The work compares level-sensitive D latch behavior with edge-triggered D flip-flop behavior through circuit schematic design and simulation waveforms. It also demonstrates shift-register-style data transfer between stages and the use of asynchronous, active-low ClearN and PresetN controls. Each circuit was entered as a schematic, compiled, and verified against expected timing behavior using the Quartus waveform simulator.",
    tools: [
      "Quartus II",
      "Schematic Entry",
      "Waveform Simulation",
      "D Latch",
      "D Flip-Flop",
      "Sequential Logic",
      "Digital Systems I",
    ],
    status: "Coursework · Digital Systems I",
    highlights: [
      "Designed D latch and D flip-flop circuits in Quartus II using schematic entry and compiled them for simulation.",
      "Compared level-sensitive (latch) versus edge-triggered (flip-flop) behavior directly through simulation waveforms.",
      "Demonstrated shift-register-style data transfer between flip-flop stages on each active clock edge.",
      "Exercised asynchronous active-low ClearN and PresetN controls to force known output states independent of the clock.",
    ],
    focusAreas: [
      "Level-sensitive vs edge-triggered",
      "D latch behavior",
      "D flip-flop behavior",
      "Shift-register operation",
      "ClearN / PresetN controls",
      "Waveform verification",
    ],
    demonstrates: [
      "Clear understanding of the practical difference between latches and flip-flops, not just the textbook definition.",
      "Ability to design and verify sequential circuits with an industry-standard FPGA toolchain (Quartus II).",
      "Reading and interpreting simulation waveforms to confirm timing behavior against expectations.",
      "Correct use of asynchronous set/reset controls in a clocked sequential design.",
    ],
    previewType: "waveform",
    coverImage: "/images/projects/fpga/circuitpic.png",
    coverAlt:
      "Quartus II schematic showing D latches and D flip-flops wired with Clock, D, ClearN, and PresetN inputs.",
    coverFit: "contain",
    mediaTitle: "Technical Evidence",
    media: [
      {
        kind: "image",
        src: "/images/projects/fpga/circuitpic.png",
        alt: "Quartus II block diagram of the D latch and D flip-flop circuit with Clock, D, ClearN, and PresetN inputs.",
        caption:
          "Schematic — D latch and D flip-flop stages with shared Clock, D, ClearN, and PresetN signals.",
        wide: true,
        fit: "contain",
      },
      {
        kind: "image",
        src: "/images/projects/fpga/waveform.png",
        alt: "Quartus II simulation waveform showing ClearN, Clock, D, PresetN and the resulting Q outputs over time.",
        caption:
          "Simulation results — latch outputs track D while the clock is high, while flip-flop outputs update only on the active edge.",
        wide: true,
        fit: "contain",
      },
    ],
    documents: [
      {
        label: "Lab 7 Report",
        href: "/images/projects/fpga/LAB%207%20Report.docx",
        kind: "DOCX",
      },
    ],
  },
  {
    slug: "seven-segment-display-logic",
    title: "Seven-Segment Birthday Display",
    category: "Digital Logic · Quartus · Simulation",
    description:
      "A Digital Systems project that displays the birthday digit sequence 1-8-1-1-2-6-0-7 using logic design, truth tables, waveform simulation, and seven-segment display outputs.",
    overview:
      "A Digital Systems project that drives a seven-segment display through the birthday digit sequence 1, 8, 1, 1, 2, 6, 0, 7. Each digit is selected by a 3-bit input (S2, S1, S0), and the design derives the segment-activation logic (a–g) for every step from a complete truth table. The combinational logic was implemented and verified in Quartus through waveform simulation, confirming that each input combination produces the correct seven-segment output before the design was considered complete.",
    tools: [
      "Quartus",
      "Truth Table Analysis",
      "Combinational Logic Design",
      "Seven-Segment Decoder",
      "Waveform Simulation",
      "Boolean Algebra",
    ],
    status: "Coursework · Digital Systems",
    highlights: [
      "Built a full truth table mapping the 3-bit input (S2 S1 S0) to the birthday digits 1, 8, 1, 1, 2, 6, 0, 7.",
      "Derived segment-activation logic (a–g) for each digit and implemented the combinational circuit in Quartus.",
      "Verified the design with waveform simulation, confirming correct segment outputs for every input combination.",
      "Connected the verified logic to seven-segment display outputs to show the full digit sequence.",
    ],
    focusAreas: [
      "Truth table analysis",
      "Combinational logic design",
      "Seven-segment decoding",
      "Boolean expressions",
      "Waveform simulation",
      "Quartus design flow",
    ],
    demonstrates: [
      "Systematic logic design from a clear specification (a fixed digit sequence) through to a verified circuit.",
      "Ability to translate a truth table into working combinational logic and confirm it in simulation.",
      "Understanding of how seven-segment displays are driven at the segment level.",
      "Disciplined verification: checking every input case in simulation before calling the design done.",
    ],
    previewType: "logic",
    coverImage: "/images/projects/segment-display-project/circuit.png",
    coverAlt:
      "Quartus schematic of the combinational logic that drives the seven-segment birthday display.",
    coverFit: "contain",
    mediaTitle: "Demo & Technical Evidence",
    media: [
      {
        kind: "video",
        src: "/images/projects/segment-display-project/demo%20video%20DS1.mp4",
        alt: "Demonstration video of the seven-segment display cycling through the birthday digit sequence.",
        caption:
          "Working demo — the seven-segment display steps through the sequence 1-8-1-1-2-6-0-7.",
        wide: true,
      },
      {
        kind: "image",
        src: "/images/projects/segment-display-project/truthtable.png",
        alt: "Truth table mapping S2, S1, S0 to each displayed digit and its seven-segment outputs a through g.",
        caption: "Truth table — input combinations mapped to each digit and its segment outputs.",
        fit: "contain",
      },
      {
        kind: "image",
        src: "/images/projects/segment-display-project/waveformsim.png",
        alt: "Quartus waveform simulation verifying the seven-segment outputs for each input combination.",
        caption: "Waveform simulation verifying the segment outputs for every input.",
        fit: "contain",
      },
      {
        kind: "image",
        src: "/images/projects/segment-display-project/circuit.png",
        alt: "Full Quartus schematic of the seven-segment display logic.",
        caption: "Combinational logic schematic in Quartus.",
        wide: true,
        fit: "contain",
      },
    ],
    documents: [
      {
        label: "EEEE120 Project Report",
        href: "/images/projects/segment-display-project/EEEE120_Project%20Report.docx",
        kind: "DOCX",
      },
    ],
  },
  {
    slug: "ai-malware-detection",
    title: "AI Malware Detection Competition",
    category: "AI · Cybersecurity · Competition",
    description:
      "A team-based AI cybersecurity project focused on malware detection — awarded third place in the Cybersecurity Competition at RIT Dubai's 14th Annual Engineering Competition, with a 10,000 AED prize.",
    overview:
      "A team-based project entered into the Cybersecurity Competition at RIT Dubai's 14th Annual Engineering Competition, where we designed and built an AI-powered malware detection system. The system processes software samples, extracts features, and runs a trained binary classifier to identify whether a file is malicious or benign — triggering real-time alerts for the user. The project covered the full pipeline: data exploration, feature engineering, model training and evaluation, system integration, and a final presentation to a panel of judges. The work placed third and was awarded a 10,000 AED prize.",
    tools: [
      "Python",
      "Machine Learning (Binary Classification)",
      "Feature Extraction",
      "Data Analysis",
      "Team Collaboration",
      "Technical Presentation",
    ],
    status: "Third Place · Engineering Competition",
    highlights: [
      "Designed and built an AI-powered system to detect malware and deliver real-time user alerts.",
      "Awarded a 10,000 AED prize — third place in the Cybersecurity Competition at RIT Dubai's 14th Annual Engineering Competition.",
      "Explored feature engineering strategies to represent software samples in a format suitable for machine learning.",
      "Trained and evaluated a binary classifier for distinguishing malicious from benign software.",
      "Presented methodology and results to a competition panel, communicating technical work clearly to a mixed audience.",
    ],
    focusAreas: [
      "Binary classification",
      "Feature engineering",
      "Python data pipeline",
      "Model evaluation",
      "Security domain application",
      "Technical presentation",
    ],
    demonstrates: [
      "End-to-end machine learning pipeline: from raw data through feature engineering to an evaluated model.",
      "Cross-disciplinary problem solving — applying ML techniques to a cybersecurity domain problem.",
      "Team collaboration and delivery under competition conditions, including a formal panel presentation.",
      "Structured technical communication: explaining methodology and findings to a judging panel.",
    ],
    previewType: "ai",
    coverImage: "/images/projects/ai-malware/picofholdingcheque.jpeg",
    coverAlt:
      "Yazan holding the RIT Dubai 10,000 AED prize cheque for the Cybersecurity Competition.",
    coverFit: "cover",
    mediaTitle: "The Achievement",
    media: [
      {
        kind: "image",
        src: "/images/projects/ai-malware/picofholdingcheque.jpeg",
        alt: "Yazan holding the RIT Dubai AED 10,000 prize cheque for third place in the Cybersecurity Competition.",
        caption:
          "Third place in the Cybersecurity Competition at RIT Dubai's 14th Annual Engineering Competition — a 10,000 AED prize for the team's AI malware detection project.",
        wide: true,
        fit: "cover",
      },
    ],
  },
];
