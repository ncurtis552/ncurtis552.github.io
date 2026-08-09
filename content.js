/* =============================================================================
   PORTFOLIO CONTENT  —  EDIT THIS FILE TO UPDATE YOUR SITE
   -----------------------------------------------------------------------------
   Everything on the website is generated from the object below. You do NOT
   need to touch the HTML or CSS to update your content.

   HOW TO EDIT:
   • Text goes inside the "quotes". Keep the quotes.
   • Items in [ square brackets ] are lists. Copy an existing { ... } block,
     paste it, and edit it to add a new job, project, etc.
   • Separate list items with a comma.
   • To add a new bullet point, add a new "line" inside the points: [ ] list.
   • Save the file and refresh the page to see your changes.
   ========================================================================== */

const CONTENT = {

  /* ---- Look & feel ----------------------------------------------------- */
  // Faint hand-sketched trees scattered in the background. Set to false to remove them.
  treeSketches: true,

  /* ---- Basic identity / the top of the page ---------------------------- */
  name: "Noah Curtis",
  role: "Mechanical Engineering Student",

  // The big greeting at the very top: "Hi, I am {name}".
  greeting: "Hi, I am",

  // The headline types out "I am a ___", cycling through these words. Add/remove freely.
  typingWords: ["Mechanical Engineer", "Builder", "Problem Solver", "Roboticist", "Tinkerer", "Maker"],

  tagline: "Designing, building, and testing hardware for robotics and autonomous systems.",

  // Photo used as the background behind the hero greeting.
  heroPhoto: "assets/noah-speaking.jpg",

  // Optional second photo inside the About section. Leave "" to show none
  // (the speaking photo is already the hero background above).
  aboutPhoto: "",
  aboutPhotoCaption: "Presenting at the Courage Builder Blue Tech externship panel.",

  // Short intro paragraph shown in the About section.
  about:
    "Mechanical Engineering student with hands-on experience in waterproof " +
    "enclosure design, pressure testing, electrical component validation, " +
    "vehicle maintenance, and robotics prototyping. Skilled in CAD, " +
    "Arduino/Raspberry Pi, wiring, sensors, 3D printing, machining, and " +
    "technical troubleshooting. Interested in product design, field testing, " +
    "and support for autonomous and embedded systems — as well as the " +
    "renewable energy sector.",

  location: "Dartmouth, Massachusetts",

  /* ---- Contact + links ------------------------------------------------- */
  contact: {
    email: "ncurtis1@umassd.edu",
    phone: "774-251-7075",
    linkedin: "https://www.linkedin.com/in/noah-curtis-eng",
    // Leave any of these as "" (empty) to hide the link.
    github: "",
    resumeFile: "assets/Noah_Curtis_Resume.pdf", // downloadable PDF
  },

  /* ---- Experience ------------------------------------------------------ */
  experience: [
    {
      company: "Fleet Robotics",
      logo: "assets/logos/fleet.png",
      title: "Mechanical and Validation Engineer Intern",
      location: "Boston, MA",
      dates: "Jun 2026 – Sept 2026",
      points: [
        "Designed waterproof testing enclosures for individual components to support validation of water-exposed robotic systems.",
        "Developed a multi-functional water sensing system for improved test efficiency and component safety.",
        "Supported hands-on testing, troubleshooting, and validation of mechanical/electrical components used in robotics applications.",
        "Created Standard Operating Procedures for multiple testing systems, and supported component testing and validation.",
      ],
    },
    {
      company: "C2 Vehicles",
      logo: "assets/logos/c2-vehicles.png",
      title: "Golf Cart Maintenance Technician",
      location: "Wareham, MA",
      dates: "May 2024 – Present",
      points: [
        "Diagnose, repair, and maintain electric golf carts, including battery systems, wiring, motors, brakes, steering, and mechanical components.",
        "Troubleshoot electrical and mechanical issues through hands-on inspection, testing, and repair procedures.",
        "Perform preventative maintenance to keep vehicles safe, reliable, and ready for operation.",
      ],
    },
    {
      company: "Courage Builder Blue Tech",
      logo: "assets/logos/courage-builder.png",
      title: "Extern",
      location: "Dartmouth, MA",
      dates: "Mar 2026",
      points: [
        "Explored marine science, robotics, and engineering through professionals from Woods Hole Oceanographic Institute, Fleet Robotics, and UMass School for Marine Science & Technology.",
        "Participated in a team-based underwater robotics simulation using MathWorks Simulink to model autonomous underwater navigation.",
      ],
    },
  ],

  /* ---- Education ------------------------------------------------------- */
  education: [
    {
      school: "University of Massachusetts Dartmouth",
      detail: "College of Engineering — ABET Accredited",
      degree: "Bachelor of Science in Mechanical Engineering",
      location: "Dartmouth, MA",
      dates: "Sep 2025 – Present",
    },
    {
      school: "Southern New Hampshire University",
      detail: "College of Engineering — ABET Accredited",
      degree: "Coursework in Mechanical Engineering and Computer Science",
      location: "Manchester, NH",
      dates: "Sep 2023 – Apr 2025",
    },
  ],

  /* ---- Skills ---------------------------------------------------------- */
  // Grouped into categories. Add/remove categories or individual skills freely.
  skills: [
    {
      category: "Mechanical / Electrical Testing",
      items: ["Waterproof testing", "Pressure testing", "Component validation", "Troubleshooting", "Safety procedures"],
    },
    {
      category: "Prototyping & Fabrication",
      items: ["Arduino", "Raspberry Pi", "Wiring", "Sensors", "3D printing", "Machining"],
    },
    {
      category: "CAD & Design",
      items: ["SolidWorks", "Inventor", "Onshape", "2D/3D design", "Assemblies", "Technical drawings", "FEA"],
    },
    {
      category: "Software",
      items: ["MATLAB / Simulink", "Python", "C++", "C#", "SQL", "Excel", "GitHub", "Slack", "QuickBooks", "Teams", "Outlook"],
    },
    {
      category: "Robotics & Autonomous Systems",
      items: ["Robotics prototyping", "RC vehicles", "Drones", "Battle-bot design", "Underwater robotics simulation"],
    },
  ],

  /* ---- Projects & organizations ---------------------------------------
     Each project can have:
       description : one or two sentence summary
       points      : [ bullet, bullet, ... ]  (leave [] for none)
       tags        : [ short keyword, ... ]
       photos      : [ { src, caption }, ... ]  (leave [] for none)
     To add a photo, drop the file in assets/projects/ and add a line here.
     -------------------------------------------------------------------- */
  projects: [
    {
      name: "Water Sensing System",
      org: "Fleet Robotics",
      dates: "Jun 2026 – Sep 2026",
      description:
        "A multifunctional leak-detection system for Fleet Robotics' pressure-testing workflow that continuously monitors sealed enclosures and flags leaks in real time.",
      points: [
        "Engineered a multifunctional water sensing system that continuously monitors sealed pressure-test enclosures, flagging leaks in real time via Arduino serial output and sensor-matched LED indicators.",
        "Built 4 component enclosures and 8 camera assemblies for testing.",
        "Optimized documentation and wrote Standard Operating Procedures for existing test systems to improve test efficiency and component safety.",
      ],
      tags: ["Arduino", "Raspberry Pi Pico", "Sensors", "LED indicators", "3D printing", "Leak detection"],
      photos: [
        { src: "assets/projects/sensor-component.jpg", caption: "Finished water-sensor component with dome LED indicator" },
        { src: "assets/projects/sensing-enclosure.jpg", caption: "Water sensing system in a sealed component enclosure" },
        { src: "assets/projects/pressure-rig.jpg", caption: "Full pressure-test rig with the sensing system installed" },
        { src: "assets/projects/finished-enclosures.jpg", caption: "Finished waterproof component & camera enclosures" },
      ],
    },
    {
      name: "L.S.E.T. Device",
      org: "Fleet Robotics",
      dates: "Jun 2026 – Sep 2026",
      description:
        "The Liquid Sensing Endcap Test — a friction-fit sensor bracket that checks submerged polycarbonate test cylinders for leaks without modifying the tube or end cap.",
      points: [
        "Designed a friction-fitted mounting bracket housing 8 sensors to detect leaks in submerged polycarbonate test cylinders, without modifying the tube or end cap.",
        "Modeled the full end-cap test assembly in CAD — bracket, sensors, and end caps within the polycarbonate cylinder.",
        "Created 3 L.S.E.T. device iterations (1/4-inch and 1/8-inch cylinder-wall variations) for time-efficient end-cap validation.",
      ],
      tags: ["SolidWorks", "CAD", "3D printing", "Friction-fit", "Sensors", "Design iteration"],
      photos: [
        { src: "assets/projects/lset-cad-1.jpg", caption: "CAD assembly — L.S.E.T. bracket and end caps in the test cylinder" },
        { src: "assets/projects/lset-cad-2.jpg", caption: "CAD assembly — side section view" },
        { src: "assets/projects/lset-drawing-bracket.jpg", caption: "Technical drawing — sponge sensor bracket" },
        { src: "assets/projects/lset-drawing-bracket2.jpg", caption: "Technical drawing — sponge sensor bracket (v2)" },
        { src: "assets/projects/lset-drawing-box.jpg", caption: "Technical drawing — L.S.E.T. enclosure box" },
        { src: "assets/projects/lset-drawing-lid.jpg", caption: "Technical drawing — polycarbonate box lid" },
        { src: "assets/projects/lset-device.jpg", caption: "L.S.E.T. device — friction-fit sensor bracket" },
        { src: "assets/projects/lset-in-cylinder.jpg", caption: "Sensor bracket seated inside a polycarbonate test cylinder" },
        { src: "assets/projects/test-cylinder.jpg", caption: "Polycarbonate end-cap test cylinder with friction-fit rings" },
      ],
    },
    {
      name: "ASMME / SolidWorks Club",
      org: "UMass Dartmouth",
      dates: "Sep 2024 – Present",
      description:
        "Student engineering org designing and manufacturing competition hardware across mechanical, electrical, and software disciplines.",
      points: [
        "Electrical Design Lead for the student Battle Bot competition — responsible for drivetrain and weapon power systems.",
        "Drivetrain design team member for the student SAE Baja vehicle.",
        "Designed, manufactured, and assembled RC cars and drones using 3D printing, wiring, and programming.",
      ],
      tags: ["CAD", "3D printing", "Wiring", "Drivetrain", "Electrical design"],
      photos: [],
    },
  ],

  /* ---- Graphic design gallery -----------------------------------------
     Personal graphic design / art shown in a masonry gallery (click to
     enlarge). Drop image files in assets/design/ and add one line per piece.
     `title` shows as a caption under the image (optional).
     Leave pieces: [] and the whole section (and its nav link) stays hidden.
     -------------------------------------------------------------------- */
  design: {
    heading: "Graphic Design",
    intro:
      "Engineering and art are one and the same to me. A selection of personal " +
      "graphic design and illustration work.",
    pieces: [
      { src: "assets/design/longforgotten-album-art.jpg", title: "Long Forgotten — album art" },
      { src: "assets/design/faith-in-silence-demo.jpg",   title: "Faith In Silence — demo one" },
      { src: "assets/design/master-of-your-will.jpg",     title: "Master of Your Will — single art" },
      { src: "assets/design/longforgotten-live.jpg",      title: "Long Forgotten — live collage" },
      { src: "assets/design/longforgotten-merch.jpg",     title: "Long Forgotten — merch design" },
    ],
  },

  /* ---- Personal interests (with the hiking photo) --------------------- */
  interests: {
    photo: "assets/hiking.jpg",
    photoCaption: "Summiting a New England peak.",
    heading: "Beyond Engineering",
    text:
      "When I'm not in the lab or the shop, I'm usually outside — an avid hiker " +
      "and rock climber with a strong passion for our planet. I also play music " +
      "and make art; I believe engineering and art are one and the same. That " +
      "same curiosity to understand how things work carries into everything I build.",
    // A simple list of tags/hobbies. Add or remove freely.
    tags: ["Hiking", "Rock climbing", "Photography", "Music", "Art", "Drones", "RC vehicles", "3D printing"],
  },

  /* ---- Footer ---------------------------------------------------------- */
  footerNote: "Designed and built to grow — updated as new work comes in.",
};
