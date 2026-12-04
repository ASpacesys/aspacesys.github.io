// ============================================================================
// Site content. Edit text here; the page layout lives in app.js / app.css.
// Section bodies are HTML. A <p class="todo"> shows as a yellow reminder.
// ============================================================================
window.CONTENT = {
 "about": {
  "name": "Anson Ng",
  "title": "Materials Engineering @ UCLA",
  "bio": "I'm an undergraduate at UCLA studying materials engineering with a concentration in electronic materials. I'm broadly interested in problems related to semiconductors and composites, but mostly enjoy building and testing things I find interesting.",
  "status": "Open to summer 2027 internships in materials, process and mechanical engineering.",
  "facts": [
   [
    "School",
    "UCLA, class of 2030"
   ],
   [
    "Major",
    "Materials Engineering, Electronic Materials"
   ],
   [
    "Based",
    "Los Angeles & the Bay Area"
   ],
   [
    "Certified",
    "SOLIDWORKS CSWP (Nov 2026)"
   ]
  ]
 },
 "links": {
  "linkedin": "https://www.linkedin.com/in/anson-p-ng",
  "github": "https://github.com/ASpacesys",
  "resume": "resume.pdf?v=4",
  "email": "ansonng@g.ucla.edu"
 },
 "experience": [
  [
   "Engineer, Composites Projects",
   "SAMPE at UCLA",
   "Oct 2026 – now"
  ],
  [
   "Engineer, eCVT Transmission",
   "Bruin Racing Baja SAE",
   "Sep 2026 – now"
  ],
  [
   "Research Scholar, Semiconductor Materials",
   "UC Santa Cruz COSMOS",
   "Summer 2025"
  ],
  [
   "Mechanical Design Lead",
   "FRC Team 7419",
   "2024 – 2026"
  ],
  [
   "B.S. Materials Engineering",
   "UCLA, Electronic Materials concentration",
   "2026 – 2030"
  ]
 ],
 "skills": [
  [
   "Design & analysis",
   "SOLIDWORKS (CSWP), Onshape, ANSYS structural and thermal, Python, MATLAB, Excel"
  ],
  [
   "Test & electronics",
   "Arduino, load cells, encoders, pressure transducers, data acquisition, PID tuning, soldering"
  ],
  [
   "Shop",
   "Prepreg layup, vacuum bagging, CNC mill and router, lathe, 3D printing, laser cutter"
  ]
 ],
 "personal": {
  "intro": "The non-engineering side: what I'm up to, things I like, and the occasional note about life.",
  "now": [
   "Finishing my first quarter at UCLA",
   "Laying up carbon fiber with SAMPE and testing the eCVT with Bruin Racing",
   "Designing a furnace for fun",
   "<span class=\"todo\">Something non-engineering: a sport, a game, a show, a skill you're learning</span>"
  ],
  "robotics": {
   "body": "<p>Maybe it's not so personal, but a lot of my good friends today were with me when I did FRC (<a href=\"https://www.thebluealliance.com/team/7419\" target=\"_blank\" rel=\"noopener\">team 7419, Tech Support</a>). I've been operator of the robot for a total of 131 matches, and there's almost nothing that compares to being behind the glass.</p>",
   "photos": [
    ["images/personal/frc-01.jpg", "California North DCMP (April 2026), Cow Palace, San Francisco, CA"],
    ["images/personal/frc-02.jpg", "Aerospace Valley (April 2026), Eastside HS, Lancaster, CA"],
    ["images/personal/frc-03.jpg", "Half Moon Bay (March 2026), BGCC, Half Moon Bay, CA"],
    ["images/personal/frc-04.jpg", "Contra Costa (March 2025), Pittsburg HS, Pittsburg, CA"],
    ["images/personal/frc-05.jpg", "San Diego (March 2025), UCSD, San Diego, CA"],
    ["images/personal/frc-06.jpg", "Ventura County (March 2025), Port of Hueneme, Port Hueneme, CA"],
    ["images/personal/frc-07.jpg", "Sunset Showdown (July 2024), USS Hornet, Alameda, CA"],
    ["images/personal/frc-08.jpg", "Madtown Throwdown (November 2023), Matilda Torres HS, Madera, CA"],
    ["images/personal/frc-09.jpg", "Capital City Classic (October 2023), Pleasant Grove HS, Elk Grove, CA"]
   ],
   "outro": "<p>Most of the fun experiences I had from FRC were unrelated to competition, so never put too much pressure on yourself and have some fun :D</p>"
  },
  "geoguessr": {
   "snapshot": "Aug 2023",
   "intro": "<p>I got into Geoguessr my sophomore year of high school, though not on the actual website. My friend <a href=\"https://lin.htet.win\" target=\"_blank\" rel=\"noopener\">Win</a> introduced me to <a href=\"https://geotastic.net\" target=\"_blank\" rel=\"noopener\">Geotastic</a>, a free alternative which turns out to be quite close to the original game.</p>",
   "afterMap": "<p>I was able to find a great visualization of my guesses in location and scoring, and there's some interesting information hiding in them. Of course, the dense regions are mostly where Google has Street View coverage, but it also has some habits of mine that I've always had (like always guessing northeastern India to hedge India and Bangladesh, or always guessing Kentucky/Virginia when it's probably the eastern US).</p>",
   "afterHist": "<p>Apparently it's just as likely that I get a 6k compared to getting no points at all...</p>"
  },
  "likes": [
   ["Movies", "Project Hail Mary, The Odyssey, Interstellar, Tenet"],
   ["Artists", "Malcolm Todd, Laufey, Rex Orange County, Phoneboy, Flight by Nothing, Paramore, INOHA, Good Kid, Ax and the Hatchetmen, Radiohead, wave to earth"]
  ]
 },
 "projects": [
  {
   "slug": "frc",
   "title": "FRC Robot Design",
   "lede": "Mechanical design for FRC Team 7419, a 100+ student robotics team, across two 6-week build seasons. The assembly here is the full 2026 robot from the start of the season, one of our first iterations.",
   "role": "Mechanical Design Lead, FRC Team 7419",
   "when": "Aug 2024 – Jun 2026",
   "tools": "Onshape (FeatureScripts), ReCalc, CNC, rapid prototyping",
   "skills": "Top-down master sketch design, power transmission sizing, mechanism design, design for manufacturing, design reviews, technical teaching, team leadership",
   "asm": "FRC Team 7419",
   "metrics": [],
   "noCover": true,
   "sections": [
    [
     "Master sketches",
     "<p>Every robot starts as a set of layered master sketches, one for each big component, before any parts are modeled. Each sketch is built in the same order: the basic mechanism geometry first, then the power transmission, then the plates that hold it all together.</p><p>The order the mechanisms are sketched in matters:</p><ol><li><b>Intake</b> first.</li><li><b>Shooter</b> (or outtake) second.</li><li><b>The transition between them</b> last, because it has to fit around the needs of the intake and shooter, which are usually the most important mechanisms on the robot.</li></ol><p>To size belts, chains, pulleys and sprockets, I use <a href=\"https://www.reca.lc\" target=\"_blank\" rel=\"noopener\"><b>ReCalc</b></a> and Onshape FeatureScripts to make sure every center-to-center distance is accurate and matches parts we can buy off the shelf, so nothing has to be custom-made.</p><p>Some numbers can't come from CAD. Compression, how much the rollers squeeze the game piece, depends on that year's game piece, so we usually find it by building prototypes in the first week.</p>"
    ],
    [
     "From sketch to subassembly",
     "<p>Once the master sketches are done, each mechanism gets its own part studio and assembly, and its parts are built from the master sketch geometry.</p><p>Every document starts with an <b>origin cube</b> placed at the origin. When a subassembly is finished, mating it by its origin cube puts the mechanism exactly where the master sketches say it should be in the full robot.</p>"
    ],
    [
     "Design reviews",
     "<p>Design reviews check that the robot we've drawn actually meets our needs. The assembly here is an early iteration, and a review turned up two problems:</p><ul><li><b>Indexer:</b> it looks like it holds a lot of game pieces, but there's dead space at the top where the intake doesn't give the balls enough energy to push them up.</li><li><b>Shooter:</b> it sits fairly low, so another robot could block it with a shot blocker.</li></ul>"
    ],
    [
     "Leading the team",
     "<p>I ran parametric design and manufacturing workshops for the 60+ member mechanical division, so the team can keep designing this way after senior members graduate.</p>"
    ],
    [
     "Awards",
     "<p>Team rank rose every season: <span class=\"dim\">71st percentile</span> in 2024, <span class=\"dim\">82nd</span> in 2025 and <span class=\"dim\">90th</span> in 2026.</p><ul><li><b>District Championship qualification</b> (2026)</li><li><b>Team Sustainability Award</b>: CA Half Moon Bay District Event, 2026</li><li><b>Moonshot Thinking Award</b>, for innovative, bold and unconventional approaches to engineering: Sunset Showdown offseason event, 2025</li><li><b>Engineering Inspiration Award</b>: Sunset Showdown offseason event, 2024</li><li><b>Regional Engineering Inspiration Award</b> and <b>Regional Finalist</b>, qualifying for the World Championship: Arizona East Regional, 2024</li></ul>"
    ],
    [
     "Driving",
     "<p>I also had the honor of operating the robot for four seasons, from 2023 to 2026, across 131 matches.</p>"
    ]
   ],
   "tab": "FRC Robot Design",
   "kind": "assembly",
   "year": "2024–26",
   "model": "models/frc/master-assembly.glb",
   "sketches": [
    { "name": "Drivetrain Top Layout", "src": "models/frc/drivetrain-top-layout.dxf", "plane": "top" },
    { "name": "Master Sketch", "src": "models/frc/master-sketch.dxf", "plane": "right" }
   ],
   "doc": "FRC Robot Design",
   "owner": "FRC Team 7419",
   "modified": "2026-01",
   "labels": [
    "Mechanical"
   ],
   "thumb": "media/thumbs/frc.png",
   "summary": "Mechanical design for FRC Team 7419."
  },
  {
   "slug": "furnace",
   "title": "Kanthal Resistance Furnace",
   "lede": "A bench-top electrical resistance furnace designed to hold 600&nbsp;°C for casting small silumin parts.",
   "role": "Independent project",
   "when": "Oct 2026 – Present",
   "tools": "SOLIDWORKS, ANSYS, Excel",
   "skills": "Heat transfer, steady-state thermal FEA, refractory material selection, heating element sizing, design for safety, fit-check prototyping",
   "asm": "Anson",
   "metrics": [],
   "noCover": true,
   "sections": [
    [
     "Goal",
     "<p>Build a furnace that can reach and hold 600&nbsp;°C, hot enough to melt silumin (an aluminum–silicon alloy) and cast it into small trinkets.</p>"
    ],
    [
     "Design",
     "<p>The furnace has four parts: a <b>K-23 insulating firebrick</b> shell around the chamber, an <b>alumina crucible</b> seated in the top, a <b>steel lid</b>, and a serpentine <b>Kanthal heating wire</b> running along the chamber floor beneath the crucible.</p><p>I sized the Kanthal wire in Excel using first-order power and radiation calculations, and modeled the chamber, element layout and protective steel frame in SOLIDWORKS.</p>"
    ],
    [
     "Design choices",
     "<ul><li><b>Element layout:</b> I considered wrapping the element around the sides of the chamber, but went with bottom heating. It's the simpler layout to build, and I always design for the fewest chances of a manufacturing mistake.</li><li><b>Insulation thickness:</b> based on the manufacturer's standard firebrick sizes, then checked roughly with the ANSYS thermal model.</li><li><b>Flanged crucible:</b> the flange means the crucible can never sink down into the chamber and touch the wire. (Contact wouldn't damage it, since it's alumina, but it rules the problem out.)</li><li><b>Open crucible:</b> no crucible lid means fewer moving parts, since a lid would need its own failsafes. The tradeoff is peak temperature. An enclosed version simulated above 1000&nbsp;°C in the crucible, hot enough for alloys up to brass. At 600&nbsp;°C the open design is aimed at casting small silumin (aluminum–silicon) trinkets.</li></ul>"
    ],
    [
     "Analysis",
     "<p>I ran a steady-state ANSYS thermal analysis of the full assembly at 360&nbsp;W of heater power to check two things: that the crucible reaches the 600&nbsp;°C target, and how hot the outside gets.</p><p><b>Boundary conditions:</b> convection to 22&nbsp;°C ambient air with a film coefficient of 5&nbsp;W/m²·°C, plus radiation with an emissivity of 0.7.</p><ul><li><b>Crucible:</b> the element sits at about 1200&nbsp;°C, and the crucible settles around 600&nbsp;°C, warmer at its base (about 670&nbsp;°C) than at the rim.</li><li><b>Exterior:</b> the firebrick drops the temperature steeply. The outer walls sit around 120–160&nbsp;°C (up to about 200&nbsp;°C at the hottest spots), and the base is around 170&nbsp;°C.</li><li><b>Lid:</b> the steel lid around the open crucible runs much hotter, near 590&nbsp;°C.</li></ul><p>Use the <b>Temperature</b> toggle on the 3D model to see the full result, and turn on <b>Section</b> to look inside.</p>"
    ],
    [
     "Build &amp; test",
     "<p>Not run yet: I'm waiting on materials to arrive. In the meantime, I 3D-printed the assembly in PLA as a simple fit-check to verify all the tolerances and failsafes.</p>"
    ],
    [
     "Future improvements",
     "<ul><li><b>Add a lid</b> to enclose the crucible and reach about 1000&nbsp;°C, hot enough for alloys up to brass.</li></ul>"
    ]
   ],
   "tab": "Kanthal Resistance Furnace",
   "kind": "assembly",
   "year": "2026",
   "doc": "Kanthal Resistance Furnace",
   "owner": "Anson",
   "modified": "2026-12",
   "labels": [
    "Materials",
    "Mechanical"
   ],
   "thumb": "media/thumbs/furnace.png?v=3",
   "files": [
    {
     "label": "Section view.png",
     "src": "images/furnace/cover.jpg?v=2",
     "caption": "Section view of the furnace: refractory-lined chamber, flanged crucible, serpentine Kanthal element along the floor, and the side port."
    },
    {
     "label": "Steady-State Thermal.png",
     "src": "images/furnace/thermal.jpg?v=2",
     "caption": "ANSYS steady-state thermal result (section): about 1200 °C at the element, about 600 °C in the crucible, and roughly 120–200 °C on the outer walls."
    }
   ],
   "thermal": "models/furnace/thermal",
   "thermalFixed": { "Kanthal Heating Wire": 1200 },
   "model": "models/furnace/furnace.glb?v=2",
   "section": true,
   "summary": "Benchtop electrical resistance furnace for casting silumin."
  },
  {
   "slug": "dyno",
   "wip": true,
   "title": "Engine Dynamometer",
   "lede": "Test equipment for tuning Bruin Racing Baja SAE's electronically controlled CVT.",
   "role": "eCVT subsystem engineer, Bruin Racing Baja SAE",
   "when": "Sep 2026 – Present",
   "tools": "Arduino, load cell, rotary encoder, pressure transducers",
   "skills": "Sensor integration, data acquisition, embedded programming, engine testing, PID tuning, test fixture design",
   "asm": "Bruin Racing Baja SAE",
   "metrics": [
    [
     "9.37 hp",
     "peak power at 2,891 RPM"
    ],
    [
     "1600–4000",
     "RPM range of the loaded sweeps"
    ],
    [
     "±0.2 lbf/rev",
     "spring constant resolution"
    ]
   ],
   "sections": [
    [
     "Goal",
     "<p>The eCVT needs real engine data to tune against. The team's hydraulic dynamometer wasn't usable, and the CVT's torsional springs had never been measured directly.</p><p class=\"todo\">Check this framing is accurate and add any context about the team's goals.</p>"
    ],
    [
     "Restoring the dynamometer",
     "<ul><li>Designed custom sensor mounts and integrated a load cell, rotary encoder and pressure transducers.</li><li>Read the sensors with Arduino interrupts to measure engine RPM and torque.</li></ul>"
    ],
    [
     "Engine testing",
     "<p>Ran loaded engine sweeps from 1600 to 4000 RPM to map the torque and power curves, with a peak of <b>9.37 hp at 2,891 RPM</b>, and set a PID tuning baseline for the eCVT.</p><p class=\"todo\">Add the torque / power curve plot here.</p>"
    ],
    [
     "Spring test stand",
     "<p>Built a test stand to measure cross-coupled spring constants for 4 torsional springs (±0.2 lbf/rev), validating the secondary helix geometry.</p>"
    ],
    [
     "What I'd do differently",
     "<p class=\"todo\">One or two lessons learned.</p>"
    ]
   ],
   "tab": "Engine Dynamometer",
   "kind": "assembly",
   "year": "2026",
   "doc": "Engine Dynamometer",
   "owner": "Bruin Racing Baja SAE",
   "modified": "2026-12",
   "labels": [
    "Mechanical"
   ],
   "thumb": "media/thumbs/dyno.png",
   "summary": "Test equipment for tuning Bruin Racing Baja SAE's electronically controlled CVT."
  },
  {
   "slug": "i-beam",
   "fea": "models/i-beam/fea",
   "feaConfigs": ["v1", "v2", "v3"],
   "files": [
    { "folder": "v1", "label": "Total Deformation.png", "src": "images/i-beam/3in-deformation.jpg?v=2", "caption": "ANSYS static structural, v1 beam (3 in web): total deformation." },
    { "folder": "v1", "label": "Equivalent Stress.png", "src": "images/i-beam/3in-stress.jpg?v=2", "caption": "ANSYS static structural, v1 beam (3 in web): equivalent stress." },
    { "folder": "v1", "label": "Equivalent Elastic Strain.png", "src": "images/i-beam/3in-strain.jpg?v=2", "caption": "ANSYS static structural, v1 beam (3 in web): equivalent elastic strain." },
    { "folder": "v1", "label": "Safety Factor.png", "src": "images/i-beam/3in-safetyfactor.jpg", "caption": "ANSYS static structural, v1 beam (3 in web): safety factor." },
    { "folder": "v2", "label": "Total Deformation.png", "src": "images/i-beam/v2-deformation.jpg", "caption": "ANSYS static structural, v2 beam: total deformation." },
    { "folder": "v2", "label": "Equivalent Stress.png", "src": "images/i-beam/v2-stress.jpg", "caption": "ANSYS static structural, v2 beam: equivalent stress." },
    { "folder": "v2", "label": "Equivalent Elastic Strain.png", "src": "images/i-beam/v2-strain.jpg", "caption": "ANSYS static structural, v2 beam: equivalent elastic strain." },
    { "folder": "v2", "label": "Safety Factor.png", "src": "images/i-beam/v2-safetyfactor.jpg", "caption": "ANSYS static structural, v2 beam: safety factor." },
    { "folder": "v3", "label": "Total Deformation.png", "src": "images/i-beam/v3-deformation.jpg", "caption": "ANSYS static structural, v3 beam: total deformation." },
    { "folder": "v3", "label": "Equivalent Stress.png", "src": "images/i-beam/v3-stress.jpg", "caption": "ANSYS static structural, v3 beam: equivalent stress." },
    { "folder": "v3", "label": "Equivalent Elastic Strain.png", "src": "images/i-beam/v3-strain.jpg", "caption": "ANSYS static structural, v3 beam: equivalent elastic strain." },
    { "folder": "v3", "label": "Safety Factor.png", "src": "images/i-beam/v3-safetyfactor.jpg", "caption": "ANSYS static structural, v3 beam: safety factor." },
   ],
   "title": "Carbon Fiber I-Beam",
   "lede": "Prepreg carbon fiber composite beams built for SAMPE's student design competition.",
   "role": "Composites engineer, SAMPE at UCLA",
   "when": "Oct 2026 – Present",
   "tools": "Prepreg carbon fiber, vacuum bagging, ANSYS",
   "skills": "Composite layup, ply schedule design, laminate FEA, delamination analysis, process control, dimensional tolerancing",
   "asm": "SAMPE at UCLA",
   "metrics": [],
   "noCover": true,
   "sections": [
    [
     "Goal",
     "<p>SAMPE's student bridge contest asks teams to build the lightest composite I-beam that can carry a set design load in a bending test without failing, while staying inside the contest's limits on cross-section, length and materials. Strength alone isn't enough: once a beam reaches the design load, the lighter beam wins.</p>"
    ],
    [
     "Design",
     "<p>This year we're focusing on <b>FEA</b>. In past years, the team designed its I-beams mostly by heuristics and experience instead of simulation.</p><p>I'm currently working in ANSYS on how <b>ply offsets</b> (staggering where each ply starts and ends) affect the beam's strength. I started with a baseline: the stress distribution in a regular I-beam, which the ply-offset results will be compared against.</p><p>The baseline is a plain I-beam on the test rig: two supports underneath and a steel load block in the middle, run with a 3 in web (<b>v1</b>). <b>v2</b> is the next iteration: a 3.5 in tall beam with ¼ in flanges and a web that tapers from ⅛ in thick at mid-span to 1 in at its ends. <b>v3</b> keeps that section and lengthens the beam to 28 in, with a 24 in web that reaches past the supports. Use the <b>Deformation</b>, <b>Stress</b>, <b>Strain</b> and <b>Safety Factor</b> buttons on the model to see each result, and <b>v1</b> / <b>v2</b> / <b>v3</b> to switch beams. Hover over the model to read the value at any point.</p><p>So far, the selected ply schedule shows no delamination at <span class=\"dim\">5,000 lbf</span>, which is the load our beam failed at last year.</p><p>As more ANSYS results come in, I'll keep adding them to this page.</p>"
    ],
    [
     "Process",
     "<p>The beams use <b>prepreg</b> carbon fiber, meaning the resin is already in the fabric. We cut the carbon fiber sheets, stack them onto each other and onto the base, and vacuum bag the layup with a layer of breather cloth. The beam then cures overnight in an oven at a moderate temperature, around 120&nbsp;°C.</p>"
    ],
    [
     "Results",
     "<p>Destructive testing begins in January. I'm optimistic about this year's results because of our new data-driven approach.</p>"
    ]
   ],
   "tab": "Carbon Fiber I-Beam",
   "kind": "assembly",
   "year": "2026",
   "doc": "Carbon Fiber I-Beam",
   "owner": "SAMPE at UCLA",
   "modified": "2026-12",
   "labels": [
    "Materials"
   ],
   "thumb": "media/thumbs/i-beam.png",
   "summary": "Prepreg carbon fiber composite I-beams for SAMPE."
  },
  {
   "slug": "osint",
   "title": "Camera Pose Estimation",
   "lede": "An open-source tool that works out where a photo was taken from just a few landmarks you can recognize in it.",
   "role": "Independent project",
   "when": "Aug 2026 – Present",
   "tools": "Python (NumPy, SciPy, OpenCV), Google Colab, Leaflet",
   "skills": "Camera geometry, Perspective-n-Point, reprojection error, numerical optimization, geospatial coordinate frames, data visualization",
   "asm": "Anson",
   "metrics": [],
   "sections": [
    [
     "Results",
     "<p>Across aerial photos from several different flights, even the worst case stayed within <span class=\"dim\">200 ft per mile</span> in each direction, measured by how far the camera was from the first landmark.</p><p>The best-fit line is even tighter. It consistently runs nearly tangent to the plane's real ADS-B flight path, staying <span class=\"dim\">under 100 ft</span> away.</p>"
    ],
    [
     "Motivation",
     "<p>OSINT investigators often geolocate photos by hand, lining up landmarks until the angles look right. I couldn't find an easy, real-world camera pose solver online, so I built one. The use case I had in mind was aerial photos: dozens of flights leave an airport every day, each on a slightly different path, so pinning down exactly where a photo was taken from can identify the exact plane.</p>"
    ],
    [
     "Making it possible",
     "<p>Three insights made this work:</p><ol><li><b>Zooming and cropping look almost the same.</b> A photo taken zoomed in from far away looks nearly identical to one taken wide and closer, then cropped. So every possible focal length gives a slightly different camera position, and together they trace out a line in 3D space. That line turns out to be extremely accurate.</li><li><b>Almost identical isn't identical.</b> The positions along that line differ slightly in reprojection error (how far each landmark lands from where it should in the photo). Iterating on that error over and over refines the position until it's accurate too. The catch is that this is too slow to run over a large area.</li><li><b>So use a heatmap.</b> A coarse search over the whole area shows where the low-error region is. Reselecting that region and searching it again at finer resolution narrows the target down to whatever precision you need.</li></ol>"
    ],
    [
     "Future improvements",
     "<ul><li>It uses a local flat-Earth (ENU) frame, which doesn't account for the Earth's curvature.</li><li>The solver should be stricter, because the best-fit line can sometimes come out flipped along the vertical axis.</li><li>A big next step: given the date and general region, pull ADS-B data over time for that area to find the exact flight.</li></ul>"
    ]
   ],
   "tab": "Camera Pose Estimation",
   "kind": "app",
   "year": "2026",
   "thumb": "media/thumbs/osint.jpg?v=2",
   "app": {
    "repo": "ASpacesys/camera-pose-estimation-from-landmarks",
    "colab": "https://colab.research.google.com/github/ASpacesys/camera-pose-estimation-from-landmarks/blob/main/Camera_Pose_Estimation_from_Landmarks.ipynb",
    "files": [
     [
      "Camera_Pose_Estimation_from_Landmarks.ipynb",
      "notebook"
     ],
     [
      "README.md",
      "doc"
     ],
     [
      "LICENSE",
      "doc"
     ]
    ],
    "video": "media/camera-pose.mp4",
    "poster": "media/camera-pose-poster.jpg",
    "videoCaption": "Rainbolt-style reveal: from the globe down to the camera position the tool found, then the original photo lined up over the matching Google Earth view.",
    "steps": [
     [
      "Pick landmarks",
      "Click a few recognizable points in the photo, then the same points on the map. Their elevations are returned automatically using Open-Meteo.",
      [["media/camera-pose/landmarks-photo.webp", "Nine landmarks picked in a night photo taken from a plane"], ["media/camera-pose/landmarks-map.webp", "The same nine landmarks on the map, around Dublin and Pleasanton"]]
     ],
     [
      "Solve the pose",
      "OpenCV's Perspective-n-Point (PnP) solver converts the points into a line of possible camera positions."
     ],
     [
      "Search for the best fit",
      "Across a 30-mile radius, every candidate spot gets a sweep over height and focal length. Lower errors are represented as redder areas, and the search area can be manually refined.",
      [["media/camera-pose/heatmap-map.webp", "Reprojection-error heatmap over the 30-mile search area"], ["media/camera-pose/heatmap-satellite.webp", "The same heatmap on satellite imagery"], ["media/camera-pose/heatmap-refined.webp", "Box-selected area re-searched at finer resolution"]]
     ],
     [
      "Fit a line",
      "A best-fit line is created through the low-error regions."
     ],
     [
      "Export",
      "Everything is exported out as KML to visualize in Google Earth 3D.",
      [["media/camera-pose/google-earth.webp", "KML in Google Earth with best-fit line and marked landmarks"]]
     ]
    ]
   },
   "doc": "Camera Pose Estimation",
   "owner": "Anson",
   "modified": "2026-11",
   "labels": [
    "Software"
   ],
   "summary": "Open source tool to work out exact position and orientation of a photo."
  }
 ],
 "status": "Open to Summer 2027 internships"
};
