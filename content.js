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
  "resume": "resume.pdf?v=6",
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
   ["Artists", "Malcolm Todd, Laufey, Rex Orange County, Phoneboy, Flight by Nothing, Paramore, INOHA, Good Kid, Ax and the Hatchetmen, Radiohead, wave to earth"]
  ]
 },
 "projects": [
  {
   "slug": "frc",
   "title": "Robot Design",
   "lede": "I led mechanical design for FRC Team 7419 across two six-week build seasons, designing the intake, shooter, and indexer. Our final 2026 shooter launched balls at 13 balls/s with 95% shot accuracy, and we qualified for the District Championship.",
   "role": "Mechanical Design Lead, FRC Team 7419 (100+ students)",
   "when": "Aug 2024 – Jun 2026 (joined Aug 2022)",
   "tools": "CAD (Onshape), Rapid Prototyping, Machine Shop, Manufacturing (CNC Router/Mill, Laser Cutter, Bandsaws, Belt Sander, Hand Saws, Tap)",
   "skills": "Top-down parametric design, master sketching, mechanism design, design for manufacturing, design reviews",
   "asm": "FRC Team 7419",
   "metrics": [],
   "noCover": true,
   "sections": [
    [
     "Master Sketches",
     "<p>Every robot starts as layered master sketches.</p><p>Different people have different preferences, my personal workflow for each mechanism is always:</p><ol><li>Mechanism geometry</li><li>Power transmission</li><li>Plate geometry</li></ol><p>To prevent clutter, these are all made from construction lines.</p><p>But what order should the mechanisms be created in? I also have an answer to this:</p><ol><li>Intake (in order to interact with game pieces)</li><li>Outtake (in order to score the game pieces)</li><li>Indexer/Hopper (in order to control the game pieces)</li></ol><p>While the intake and outtake are usually quite straightforward to create, the transition mechanisms are more flexible. These indexers and hoppers have to meld to the specific rules of the game and to the geometries of the other mechanisms. In some ways, they're easier to manufacture than to design…</p><figure class=\"nfig\"><a href=\"media/frc/master-sketches.webp\"><img src=\"media/frc/master-sketches.webp\" alt=\"Early Master Sketches for 7419 &#x27;26\" loading=\"lazy\"></a><figcaption>Early Master Sketches for 7419 '26</figcaption></figure><p>To size belts, chains, pulleys and sprockets, I use ReCalc along with Onshape FeatureScripts. With these tools, every center-to-center distance is dimensioned in CAD to match a part we can buy COTS (commercial off the shelf). ReCalc also has tools for determining target gear ratios for different mechanisms, which is extremely useful at the beginning of the season.</p><p>Other required numbers (e.g. game piece compression) have to be found experimentally. These are optimized by building prototypes in the first few days of the season in addition to research on other teams’ early mechanisms.</p><p>After master sketches, each mechanism gets extruded in 3D using geometry from the master sketches. When all subassemblies are finished, they're fitted properly in a master assembly, and now we have a fully modelled robot!</p>"
    ],
    [
     "Design Standardization",
     "<p>Of course, the parts in CAD need to be manufacturable in a reasonable timeframe. Instead of outsourcing our parts, we manufacture them in-house with either our CNC router, CNC mill, or laser cutter.</p><p>Common FRC standards (for our team) include:</p><ul><li>3/16\" hole diameter for general purposes<ul><li>1/4\"-20 can be applied in some cases (such as supporting churros)</li></ul></li><li>1 1/8\" flanged radial bearings for most parts<ul><li>Unflanged radial bearings can be applied with press fit for plates</li></ul></li><li>1/16\", 1/8\", 3/16\", or 1/4\" for plates</li><li>Thickwall 6061 Aluminum for drivebase, thinwall for auxiliary applications</li><li>Kraken X60 Motors throughout (2.367\" clearance diameter, 2\" bolt holes)</li></ul>"
    ],
    [
     "Choice of Materials",
     "<p>In designing the robot (archetype and detailed), not only does the geometry need to be considered, but also the material. A good material selection can add to the robot's performance, while a bad one can kill it every match.</p><div class=\"ntab-wrap\"><table class=\"ntab\"><thead><tr><th>Decision</th><th>Justifications</th></tr></thead><tbody><tr><td>Belt vs. Chain</td><td><p>Belt drive is generally easier to set up and replace, and is used for lighter loads. It can also be easily prototyped with 3D printed temporary pulleys. However, if improperly chosen, the belt can wear out quite easily.</p><p>Chain drive is harder to work with and weighs more, and is used for heavier loads. However, shock loads can be transmitted through the chain straight to the motor.</p></td></tr><tr><td>Compliant wheel vs. Roller</td><td><p>Compliant wheels flex the wheel, so they can be used for rigid game pieces (e.g. Coral in '25). Generally, they are only used for intakes (because outtakes generally run at higher RPM which causes expansion).</p><p>Rollers do not flex, so they can be used for compliant game pieces (e.g. Fuel in '26). These can be used for both intakes and outtakes. Optionally, grip tape can also be added to the rollers to increase grip.</p></td></tr><tr><td>Aluminum vs. steel</td><td>Aluminum is the go-to material for most of the robot, with its high strength-to-weight material, and more importantly low weight. Steel can be used in applications where high strength cannot be compromised, though it is significantly heavier.</td></tr><tr><td>Polycarbonate vs. SRPP</td><td><p>Polycarbonate is transparent (important in games such as '26 to understand how full the hopper is), strong, yet still ductile (can absorb some impacts). However, threadlocker near polycarbonate can compromise its integrity.</p><p>SRPP is opaque, and stiffer, lighter, and tougher than polycarbonate. It can be used in higher-impact points (like our '26 intake), but it is also more expensive and less widespread than polycarbonate.</p></td></tr></tbody></table></div>"
    ],
    [
     "Failure Modes",
     "<p>Through my years in FRC, I've learned to correct for many failure modes, which have continued to inform my decisions year after year.</p><div class=\"ncar\" aria-roledescription=\"carousel\" aria-label=\"Failure photos\"><div class=\"ncar-track\"><figure class=\"nfig\"><a href=\"media/frc/ferrule.webp\"><img src=\"media/frc/ferrule.webp\" alt=\"Deformed ferrule (from overtensioned wire)\" loading=\"lazy\"></a><figcaption>Deformed ferrule (from overtensioned wire)</figcaption></figure><figure class=\"nfig\"><a href=\"media/frc/radio-wire.webp\"><img src=\"media/frc/radio-wire.webp\" alt=\"Sheared radio power wire\" loading=\"lazy\"></a><figcaption>Sheared radio power wire</figcaption></figure><figure class=\"nfig\"><a href=\"media/frc/bent-plates-bolts.webp\"><img src=\"media/frc/bent-plates-bolts.webp\" alt=\"Bent plates (from overtightened bolts)\" loading=\"lazy\"></a><figcaption>Bent plates (from overtightened bolts)</figcaption></figure><figure class=\"nfig\"><a href=\"media/frc/bent-plate-sprockets.webp\"><img src=\"media/frc/bent-plate-sprockets.webp\" alt=\"Bent plate (from misaligned sprockets)\" loading=\"lazy\"></a><figcaption>Bent plate (from misaligned sprockets)</figcaption></figure><figure class=\"nfig\"><a href=\"media/frc/bent-shaft.webp\"><img src=\"media/frc/bent-shaft.webp\" alt=\"Bent shaft (from overtensioned chain)\" loading=\"lazy\"></a><figcaption>Bent shaft (from overtensioned chain)</figcaption></figure></div></div><div class=\"ntab-wrap\"><table class=\"ntab\"><thead><tr><th>Failure Mode</th><th>Root Cause</th><th>Design Revision</th></tr></thead><tbody><tr><td>Chain skipping</td><td>Detensioned chain, misaligned parts</td><td>Make sure to align parts properly in manufacturing (and try to enforce in design). Alternatively, add a chain tensioner (if late in the season) or avoid chain altogether (if early in the season).</td></tr><tr><td>Plate/shaft bending</td><td>Continuous load</td><td>Don't overtension bolts/screws (use torque wrench), and consider using spacers in the design. In each individual match this may not be a visible problem ('24 hanger), but it can easily fail all at once.</td></tr><tr><td>Plate cracking</td><td>Too much lightening, too thin</td><td>Add thickness, and be careful when lightening parts to keep ribs where supports are necessary. A more niche cause is having loctite (threadlocker) near polycarbonate plates.</td></tr><tr><td>Wheel expansion</td><td>At high RPM, wheels expand</td><td>Give more tolerance to compliant wheels, or use rollers. Wheels (especially on the outtake) can expand significantly and come into contact with other parts, which can damage the robot.</td></tr><tr><td>Cut wire</td><td>Edges of parts are sharp</td><td>Try to reduce the geometric complexity of parts near electronics (bellypan) or motors. Keep cutouts away from wire paths, and deburr parts (chamfering/filleting parts makes them harder to manufacture).</td></tr></tbody></table></div>"
    ],
    [
     "Design reviews",
     "<p>Design reviews check that the robot we've drawn actually meets our needs. I also led the design reviews of our season assemblies. To compare versions, you can toggle between the Early season and Final robots in the model.</p><div class=\"ntab-wrap\"><table class=\"ntab\"><thead><tr><th>Problem found in review</th><th>Change on the final robot</th><th>Result</th></tr></thead><tbody><tr><td>The indexer looks like it holds a lot of game pieces, but there is dead space at the top where the intake doesn't give the balls enough energy to push them up.</td><td>Allow the polycarb of the hopper to move with the intake, so balls can fully fill the hopper.</td><td>Usable capacity went from 20 to 50 balls.</td></tr><tr><td>The indexer is rate-limited by gravity feed, which will put an inherent cap on our throughput.</td><td>Add an simple active indexer with rollers powered by 2 motors.</td><td>Balls per second increased to around 13 balls per second.</td></tr><tr><td>The shooter sits fairly low, so another robot could block it with a shot blocker.</td><td>Raise the shooter to the maximum allowed height.</td><td>Shots were more accurate because of a shorter path to target.</td></tr><tr><td>The intake is quite fragile, and could break if it comes into contact with another robot (common during autonomous).</td><td>Redesign the intake to have a crash bar and a natural hardstop with the bumper.</td><td>Intake was more reliable during competition.</td></tr></tbody></table></div>"
    ],
    [
     "Leading the team",
     "<p>In the months leading up to the new season in January, I ran parametric design and manufacturing workshops in 2025 and 2026 for the 60+ member mechanical division to keep our team sustainable.</p><p>I covered topics such as:</p><ul><li>tailoring Onshape to the needs of FRC</li><li>master sketching</li><li>tools and rapid prototyping</li><li>manufacturing and machine shop</li></ul>"
    ],
    [
     "Awards and Results",
     "<div class=\"ncar\" aria-roledescription=\"carousel\" aria-label=\"Competition photos\"><div class=\"ncar-track\"><figure class=\"nfig\"><a href=\"media/frc/aerospace-valley.webp\"><img src=\"media/frc/aerospace-valley.webp\" alt=\"Aerospace Valley District\" loading=\"lazy\"></a><figcaption>Aerospace Valley District</figcaption></figure><figure class=\"nfig\"><a href=\"media/frc/half-moon-bay.webp\"><img src=\"media/frc/half-moon-bay.webp\" alt=\"Half Moon Bay District\" loading=\"lazy\"></a><figcaption>Half Moon Bay District</figcaption></figure><figure class=\"nfig\"><a href=\"media/frc/san-diego.webp\"><img src=\"media/frc/san-diego.webp\" alt=\"San Diego Regional\" loading=\"lazy\"></a><figcaption>San Diego Regional</figcaption></figure><figure class=\"nfig\"><a href=\"media/frc/ventura-county.webp\"><img src=\"media/frc/ventura-county.webp\" alt=\"Ventura County Regional\" loading=\"lazy\"></a><figcaption>Ventura County Regional</figcaption></figure></div></div><p>Team rank rose from 71st percentile in 2024 to the 82nd in 2025 and the 90th in 2026, measured by season-wide rank among all FRC teams.</p><p><b>During my time as Mechanical Design Lead:</b></p><ul><li>Moonshot Thinking Award, for innovative, bold and unconventional approaches to engineering: Sunset Showdown offseason event, 2025</li><li>District Championship qualification, 2026</li><li>Team Sustainability Award: CA Half Moon Bay District Event, 2026</li></ul><p><b>Earlier seasons</b></p><ul><li>Regional Engineering Inspiration Award and Regional Finalist, qualifying for the World Championship: Arizona East Regional, 2024</li><li>Engineering Inspiration Award: Sunset Showdown offseason event, 2024</li></ul>"
    ]
   ],
   "tab": "Robot Design",
   "kind": "assembly",
   "year": "2024–26",
   "model": "models/frc/master-assembly.glb",
   "versions": [
    { "label": "Early season", "title": "Early-season iteration, with master sketches", "model": "models/frc/master-assembly.glb", "sketches": true },
    { "label": "Final", "title": "Final 2026 competition robot", "model": "models/frc/final-robot.glb?v=5", "default": true }
   ],
   "sketches": [
    { "name": "Drivetrain Top Layout", "src": "models/frc/drivetrain-top-layout.dxf", "plane": "top" },
    { "name": "Master Sketch", "src": "models/frc/master-sketch.dxf", "plane": "right" }
   ],
   "doc": "Robot Design",
   "owner": "FRC Team 7419",
   "modified": "2026-06",
   "labels": [
    "Mechanical"
   ],
   "thumb": "media/thumbs/frc.png?v=2",
   "summary": "Mechanical design for FRC Team 7419."
  },
    {
   "slug": "furnace",
   "title": "Kanthal Resistance Furnace",
   "lede": "I'm designing a bench-top electrical resistance furnace to cast small silumin parts. Complete below are all my designs, analyses, and justifications for all the choices I made.",
   "role": "Independent project",
   "when": "Oct 2026 – Present",
   "tools": "CAD (SOLIDWORKS), Simulation (ANSYS), Excel, FDM (3DP)",
   "skills": "CAD, steady-state FEA, materials selection, design for safety, material sizing, rapid prototyping",
   "asm": "Anson",
   "metrics": [],
   "noCover": true,
   "sections": [
    [
     "Goals and Motivations",
     "<p>I used to imagine that alloy metals always had to be under extreme conditions, in a forge or a huge smeltery. Yet, it turns out, mant of these alloys can be made under pretty normal circumstances.</p><p>My first glimpse into melting metal was through <i>NileRed</i>, who used a handheld blowtorch and a graphite crucible to melt coinage metals.</p><figure class=\"nfig\"><a href=\"media/furnace/nilered-turning-old-jewelry-into-pure.webp\"><img src=\"media/furnace/nilered-turning-old-jewelry-into-pure.webp\" alt=\"NileRed, Turning old jewelry into pure gold bars\" loading=\"lazy\"></a><figcaption>NileRed, Turning old jewelry into pure gold bars</figcaption></figure><p>But who really wants to buy more propane every time they want to melt metal? After all, college has free electricity but not free propane, so I set out on creating some variant of an electric furnace which could work just as well and be reusable for a reasonably high number of cycles.</p><p>There were a few archetypes I initially had in mind from all the content I'd been exposed to over the last 17 years, namely:</p><ol><li>Electric arc furnaces</li><li>Electric induction furnaces</li><li>Electric resistance furnaces</li></ol><p>The principle of an arc furnace is similar to that of a resistance furnace, but it requires that the material being melted be conductive. A resistance furnace is more of a catch-all. In deciding between an induction and a resistance furnace, I found that the inner workings of an induction furnace required an insane amount of attention to detail for someone who hadn’t really worked with any furnace before, so I decided to start off with an easier furnace to get a foothold on how they work (maybe in the future…).</p>"
    ],
    [
     "Sizing and Initial Calculations",
     "<p>After some initial research on the wire materials typically used in resistance furnaces, I narrowed the material down to two different options: nichrome (NiCr) and kanthal (FeCrAl).</p><p>While I read through a bunch of pros and cons for each, I ultimately decided to move forward with kanthal because of its higher maximum operating temp.</p><p>As for sizing the wire, I first did some basic calculations in Excel to find the current and power drawn by the wire. I then found the temperature of the wire in the worst possible case (only surrounded by air, not considering any refractory materials) using the first law of thermodynamics (power in = power out, in this case electrical power in = heat loss out in convection and radiation, though radiation is what we care about). Solving for these properties over many different wire configurations, I was able to generate this useful plot with level curves to help in sizing the wire.</p><figure class=\"nfig\"><a href=\"media/furnace/different-calculated-conditions-for-kanthal-wire.webp\"><img src=\"media/furnace/different-calculated-conditions-for-kanthal-wire.webp\" alt=\"Different Calculated Conditions for Kanthal Wire (120V)\" loading=\"lazy\"></a><figcaption>Different Calculated Conditions for Kanthal Wire (120V)</figcaption></figure><p>I think this graph is quite easy to understand, and it was extremely useful for me to understand where the limits of the wire and power outlet were. The target wire temperature I’m aiming for is 1200°C (solid orange line), a fair margin under 1400°C (solid red line), the maximum operating limit for kanthal. The power outlet is first limited by the power draw at 1440W/12A at 120V (solid red line), which is 80% of the breaker limit of 1800W. In reality, the temperature curves are likely shifted upwards because the convective losses will be much less significant when surrounded by refractory material, but this gives a good baseline.</p>"
    ],
    [
     "Design Choices",
     "<p>With the basic wire properties sorted out, I now had some more open-ended choices to make.</p><ol><li>Where should the resistance wire be placed?</li></ol><p>Most of the furnaces I found while researching involved side heating (coils seated in the walls of the refractory material to radiate into the side of the crucible). This is a pretty effective option (used in industry because of its effectiveness), because it radiates heat into the walls of the crucible, which contain the largest surface area.</p><figure class=\"nfig\"><a href=\"media/furnace/ansys-thermal-calculations-for-side-heating.webp\"><img src=\"media/furnace/ansys-thermal-calculations-for-side-heating.webp\" alt=\"ANSYS thermal calculations for side heating\" loading=\"lazy\"></a><figcaption>ANSYS thermal calculations for side heating</figcaption></figure><p>Note that, for simplicity, the wire is modelled as a single coil.</p><p>The alternative is bottom heating, which is similar to a stove or an oven. In terms of heating alone, bottom heating covers much less surface area than side heating, because the only visible surfaces are the bottom of the crucible. In this case, the crucible temperature varies wildly from around 900°C at the bottom to only 374°C at the top. This is in contrast to side heating, which, in addition to the wire being further away in the side heating setup, only further strengthens the case for side heating.</p><figure class=\"nfig\"><a href=\"media/furnace/ansys-thermal-calculations-for-bottom-heating.webp\"><img src=\"media/furnace/ansys-thermal-calculations-for-bottom-heating.webp\" alt=\"ANSYS thermal calculations for bottom heating\" loading=\"lazy\"></a><figcaption>ANSYS thermal calculations for bottom heating</figcaption></figure><p>Aside from the efficiency of the furnace, I also had some initial concerns with the safety of side heating. The wire might be able to slip out from the side of the refractory, which could lead to electrocution if not careful. In bottom heating, the coil rests in a small indent in the refractory, assisted by gravity, making it significantly safer, as certain bottom heating designs can make it almost impossible to ever contact the wire.</p><p>Even so, with all of this in mind, I continued onward with the side heating archetype. But, of course, from this point onwards, I have to be very careful with how I design the coil to make sure that it doesn't fail, and if it does, to do so in a non harmful manner (failsafes).</p><ol><li>Where and how should the refractory material accommodate the wire (and correspondingly, what should it be made out of?)</li></ol><p>For the refractory, the main consideration was in how easy it was to shape. With solid bricks (e.g. K-23 bricks), they are quite brittle. It would also be quite difficult to create a specific shape with a desirable tolerance, as the wire is on the order of millimeters, while shaping these refractory bricks, at least at this level, requires hand tools. The alternative is a liquid which hardens into a refractory. This has many advantages, first, in that by using a premade cast, the refractory can be cast in pretty much any reasonable shape. It's also a lot less brittle, but it's a lot more dense and it takes a lot more time to heat up to the desired temperature. Taking into account all of this, the main dealbreaker with solid bricks is their workability, which is why I continued onward with liquid castable refractory.</p>"
    ],
    [
     "Final Design",
     "<figure class=\"nfig\"><a href=\"media/furnace/isometric-section-view-of-the-furnace.webp\"><img src=\"media/furnace/isometric-section-view-of-the-furnace.webp\" alt=\"Isometric section view of the furnace\" loading=\"lazy\"></a><figcaption>Isometric section view of the furnace</figcaption></figure><p>The main parts of the furnace include:</p><ul><li>Cylindrical steel enclosure</li><li>Castable refractory</li><li>Kanthal resistance wire</li><li>Alumina crucible</li><li>Thermocouple port</li><li>Resistance wire port</li></ul><p>Right now, the wire is still modelled as a single coil. This coil has a diameter just over 4mm, which takes into account the 3.5mm wire coil diameter and 0.6mm wire diameter. The simplified wire has length 0.94m, which corresponds to a true wire length of 3m. The wire port will be casted with a layer of refractory around it, so that it becomes impossible for the wire to contact the steel. In the case that the wire does contact the steel plate, a ground screw and washer connected on one side to the steel plate and on the other side to ground will prevent unintended electrocution.</p>"
    ],
    [
     "Electronics and Loops",
     "<p>In order to control the temperature of the furnace, the obvious choice is a thermocouple connected to a microcontroller. Because I already have an Arduino, and because it has a relatively simple user interface, I’ll be using an Arduino Uno R3 along with a ceramic-plated thermocouple (to handle the high temperatures) and an amplifier.</p><figure class=\"nfig\"><a href=\"media/furnace/electronics-loop-diagram.webp\"><img src=\"media/furnace/electronics-loop-diagram.webp\" alt=\"Electronics loop diagram\" loading=\"lazy\"></a><figcaption>Electronics loop diagram</figcaption></figure><p>This is quite a simple loop, where the temperature creates a potential difference (voltage) in the thermocouple, which gets amplified and sent to the Arduino. The Arduino then takes this into account, along with a set target temperature, and sends a signal to a relay to increase or decrease the current flowing through the wire, correspondingly increasing or decreasing the temperature. This will be tuned with PID once the whole build is assembled, to make sure that temperature fluctuations aren’t extreme.</p>"
    ],
    [
     "Physical Build and Testing",
     "<p>The most challenging part of the build is creating a jig to cast the refractory properly. To do this, I decided to 3D print the negative cavity (mold) of the refractory, supported only at the top by the cylinder.</p><figure class=\"nfig\"><a href=\"media/furnace/isometric-view-of-refractory-mold.webp\"><img src=\"media/furnace/isometric-view-of-refractory-mold.webp\" alt=\"Isometric view of refractory mold\" loading=\"lazy\"></a><figcaption>Isometric view of refractory mold</figcaption></figure><figure class=\"nfig\"><div class=\"nfig-pair\"><a href=\"media/furnace/mold-section.webp\"><img src=\"media/furnace/mold-section.webp\" alt=\"Section view (left) and upside-down section view (right) of refractory mold\" loading=\"lazy\"></a><a href=\"media/furnace/mold-section-flipped.webp\"><img src=\"media/furnace/mold-section-flipped.webp\" alt=\"Section view (left) and upside-down section view (right) of refractory mold\" loading=\"lazy\"></a></div><figcaption>Section view (left) and upside-down section view (right) of refractory mold</figcaption></figure><p>However, there are some areas (shown in green) which potentially might not get filled if I casted the refractory from the top downwards. Therefore, casting upside down is the best method to guarantee that all the empty areas are filled with refractory.</p><p>Unfortunately, I'm still waiting on the kanthal wire to arrive. It's a bit hard to test the thermocouple meaningfully (and safely) without it, but I anticipate it to arrive in the next few weeks.</p>"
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
   "thumb": "media/thumbs/furnace.png?v=4",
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
   "thermalFixed": { "Kanthal Wire": 1200 },
   "model": "models/furnace/furnace.glb?v=4",
   "section": true,
   "thermalOn": true,
   "summary": "Benchtop electrical resistance furnace for casting silumin."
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
   "lede": "I’m using ANSYS FEA and SOLIDWORKS to design carbon fiber I-Beams, then preparing prepreg layups for destructive testing for the SAMPE conference in May.",
   "role": "Composites engineer on a team of 10, responsible for FEA analysis and layups.",
   "when": "Oct 2026 – Present",
   "tools": "Prepreg carbon fiber, vacuum bagging, ANSYS, SOLIDWORKS",
   "skills": "Composite layup, ply schedule design, FEA, CAD",
   "asm": "SAMPE at UCLA",
   "metrics": [],
   "noCover": true,
   "overviewHtml": "<p>Our latest geometry (v3) cuts peak von Mises stress from 117 to 27.7 MPa and peak deflection from 2.60 to 0.70 mm against our first iteration (v1), at 6,000 lbf. Destructive tests will begin in January after winter break.</p><figure class=\"nfig\"><a href=\"media/i-beam/team.webp\"><img src=\"media/i-beam/team.webp\" alt=\"Carbon Fiber I-Beam Team\" loading=\"lazy\"></a><figcaption>Carbon Fiber I-Beam Team</figcaption></figure>",
   "sections": [
    [
     "Design",
     "<p>This year, our main focus is on FEA.</p><p>In past years, the team designed its I-beams mostly by heuristics and experience instead of simulation, and last year's beam failed at 5,000 lbf by delamination at the web.</p><figure class=\"nfig\"><a href=\"media/i-beam/failure-2025.webp\"><img src=\"media/i-beam/failure-2025.webp\" alt=\"Carbon Fiber I-Beam, 2025 (web delamination failure)\" loading=\"lazy\"></a><figcaption>Carbon Fiber I-Beam, 2025 (web delamination failure)</figcaption></figure><p>Our first iteration (v1) was a plain I-beam with a 3 in web. v2 is a 3.5 in tall beam with 1/4 in flanges and a web that tapers from 1/8 in thick at mid-span to 1 in at its ends. v3 keeps everything changed from v1 to v2 and lengthens the beam to 28 in, to reach past the supports and decrease stress and deformation.</p>"
    ],
    [
     "ANSYS analysis",
     "<p>So far, I've used ANSYS static structural to model the overall archetype, and I'm currently learning how to use ANSYS ACP in order to model the exact ply schedule. My workflow involves:</p><ol><li>Model the I-Beam and 3-point bending rig in SOLIDWORKS</li><li>Export geometry to ANSYS and configure all settings</li><li>Remesh, resolve, then analyze the resulting data</li></ol><p>For now, I'm solving for 6 results: deformation, stress, strain, factor of safety, tensile stress, and shear stress. These can be viewed using the buttons on the model to see each result, along with v1 / v2 / v3 to switch beams.</p><div class=\"ntab-wrap\"><table class=\"ntab\"><thead><tr><th>Version</th><th>Geometry</th><th>Peak stress, peak deflection</th></tr></thead><tbody><tr><td>v1</td><td>Plain I-beam, 3 in web</td><td>117 MPa, 2.60 mm</td></tr><tr><td>v2</td><td>3.5 in tall, 1/4 in flanges, web tapering 1/8 in to 1 in</td><td>57.1 MPa, 1.13 mm</td></tr><tr><td>v3</td><td>v2 section, 28 in long, 24 in web past the supports</td><td>27.7 MPa, 0.70 mm</td></tr></tbody></table></div><div class=\"ntab-wrap\"><table class=\"ntab\"><thead><tr><th>Model setup</th><th>Conditions</th></tr></thead><tbody><tr><td>Analysis</td><td>ANSYS static structural</td></tr><tr><td>Load</td><td>6,000 lbf through the load block</td></tr><tr><td>Material</td><td>Epoxy woven CF, 230 GPa</td></tr><tr><td>Supports and contact</td><td>Fixed roller supports, frictional contact with the load block, with a coefficient of friction of 0.15</td></tr><tr><td>Mesh</td><td>Face-sized to I-Beam</td></tr><tr><td>Results</td><td>Deformation, stress, strain, factor of safety, tensile stress, and shear stress</td></tr></tbody></table></div><p>Each new iteration takes into account data from the previous iterations. For example, the biggest change so far is between v1 and v2, with a tapered web to add more supports at the biggest stress points from v1. I remeshed v1 with a sphere of influence around the hot spots for a finer mesh and got the same distribution of stress/strain/deformation, which is what informed my decisions for v2.</p>"
    ],
    [
     "Process",
     "<p>Our beams are made from prepreg carbon fiber, which comes with the resin already in the fabric.</p><ol><li>Cut the carbon fiber sheets to the ply schedule, using a square and protractor to mark angles and a reciprocating saw to cut.</li><li>Stack the plies in order onto the base.</li><li>Vacuum bag the layup, with a layer of breather cloth to pull air out evenly.</li><li>Cure the layup overnight in an oven at around 120&nbsp;°C.</li><li>Inspect the finished beam to confirm its dimensions and check for visible defects.</li><li>3-point bend test until failure, record data, then repeat!</li></ol>"
    ],
    [
     "Limitations and next steps",
     "<p>So far, we've optimized our designs for strength. Once we've narrowed down the strongest designs over the next few weeks, we'll start trimming weight and optimizing our design to reach one that is both strong and lightweight.</p><p>My main focus right now is understanding ANSYS ACP so the results can reflect the exact ply schedule. After that, I want to be able to use ACP with Static Structural to run hundreds (if not thousands) of optimization iterations to converge on a design which is both strong and lightweight.</p><p>Besides this, I’m also looking for ways to validate the model against real life, including different failure modes, not just delamination. Right now, this is turning out to be more difficult than anticipated, as failure modes are more difficult to predict accurately than stress or deformation. A lot rests in the hands of manufacturing…</p>"
    ],
    [
     "v1 Simulation Results",
     "<figure class=\"nfig\"><a href=\"images/i-beam/3in-deformation.jpg?v=2\"><img src=\"images/i-beam/3in-deformation.jpg?v=2\" alt=\"ANSYS static structural, v1 beam (3 in web): total deformation.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v1 beam (3 in web): total deformation.</figcaption></figure><figure class=\"nfig\"><a href=\"images/i-beam/3in-stress.jpg?v=2\"><img src=\"images/i-beam/3in-stress.jpg?v=2\" alt=\"ANSYS static structural, v1 beam (3 in web): equivalent stress.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v1 beam (3 in web): equivalent stress.</figcaption></figure><figure class=\"nfig\"><a href=\"images/i-beam/3in-strain.jpg?v=2\"><img src=\"images/i-beam/3in-strain.jpg?v=2\" alt=\"ANSYS static structural, v1 beam (3 in web): equivalent elastic strain.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v1 beam (3 in web): equivalent elastic strain.</figcaption></figure><figure class=\"nfig\"><a href=\"images/i-beam/3in-safetyfactor.jpg\"><img src=\"images/i-beam/3in-safetyfactor.jpg\" alt=\"ANSYS static structural, v1 beam (3 in web): safety factor.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v1 beam (3 in web): safety factor.</figcaption></figure>"
    ],
    [
     "v2 Simulation Results",
     "<figure class=\"nfig\"><a href=\"images/i-beam/v2-deformation.jpg\"><img src=\"images/i-beam/v2-deformation.jpg\" alt=\"ANSYS static structural, v2 beam: total deformation.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v2 beam: total deformation.</figcaption></figure><figure class=\"nfig\"><a href=\"images/i-beam/v2-stress.jpg\"><img src=\"images/i-beam/v2-stress.jpg\" alt=\"ANSYS static structural, v2 beam: equivalent stress.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v2 beam: equivalent stress.</figcaption></figure><figure class=\"nfig\"><a href=\"images/i-beam/v2-strain.jpg\"><img src=\"images/i-beam/v2-strain.jpg\" alt=\"ANSYS static structural, v2 beam: equivalent elastic strain.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v2 beam: equivalent elastic strain.</figcaption></figure><figure class=\"nfig\"><a href=\"images/i-beam/v2-safetyfactor.jpg\"><img src=\"images/i-beam/v2-safetyfactor.jpg\" alt=\"ANSYS static structural, v2 beam: safety factor.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v2 beam: safety factor.</figcaption></figure>"
    ],
    [
     "v3 Simulation Results",
     "<figure class=\"nfig\"><a href=\"images/i-beam/v3-deformation.jpg\"><img src=\"images/i-beam/v3-deformation.jpg\" alt=\"ANSYS static structural, v3 beam: total deformation.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v3 beam: total deformation.</figcaption></figure><figure class=\"nfig\"><a href=\"images/i-beam/v3-stress.jpg\"><img src=\"images/i-beam/v3-stress.jpg\" alt=\"ANSYS static structural, v3 beam: equivalent stress.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v3 beam: equivalent stress.</figcaption></figure><figure class=\"nfig\"><a href=\"images/i-beam/v3-strain.jpg\"><img src=\"images/i-beam/v3-strain.jpg\" alt=\"ANSYS static structural, v3 beam: equivalent elastic strain.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v3 beam: equivalent elastic strain.</figcaption></figure><figure class=\"nfig\"><a href=\"images/i-beam/v3-safetyfactor.jpg\"><img src=\"images/i-beam/v3-safetyfactor.jpg\" alt=\"ANSYS static structural, v3 beam: safety factor.\" loading=\"lazy\"></a><figcaption>ANSYS static structural, v3 beam: safety factor.</figcaption></figure>"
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
   "thumb": "media/thumbs/i-beam.png?v=3",
   "summary": "Prepreg carbon fiber composite I-beams for SAMPE."
  },
    {
   "slug": "dyno",
   "title": "Engine Dynamometer",
   "lede": "I rebuilt our Baja team's engine dynamometer into a working, instrumented test rig, and personally handled the fittings, sensors, and code. I then ran loaded sweeps of the engine to give the team a baseline for tuning the car’s continuous transmission.",
   "role": "eCVT subsystem engineer, Bruin Racing Baja SAE",
   "when": "Sep 2026 – Present",
   "tools": "CAD (SOLIDWORKS), Arduino, Sensors (load cell, rotary encoder, pressure transducers)",
   "skills": "Test fixture design, data acquisition, sensor integration, embedded programming, PID tuning, engine testing, hydraulic fittings and sealing, mechanical assembly, soldering, wiring",
   "asm": "Bruin Racing Baja SAE",
   "metrics": [],
   "overviewHtml": "<p>To tune our eCVT's PID controller, we need to know what the engine (standardized Kohler CH440 across Baja cars) actually puts out. However, the team's dyno had been unused for a year and had missing parts, so it had to be rebuilt before any testing. Once it was working, I ran it with my teammates.</p><p>Results from our dyno runs on 10/31:</p><div class=\"ntab-wrap\"><table class=\"ntab\"><thead><tr><th>Metric</th><th>Result</th></tr></thead><tbody><tr><td>Samples logged</td><td>6,372</td></tr><tr><td>RPM range</td><td>From 3900 to 2050 RPM</td></tr><tr><td>Peak torque</td><td>19.2 lb·ft at 2,255 RPM</td></tr><tr><td>Peak power</td><td>8.6 hp at around 2,850 RPM</td></tr><tr><td>Highest single sample power</td><td>9.37 hp</td></tr></tbody></table></div>",
   "sections": [
    [
     "Rebuilding the Dyno",
     "<p>Before any sensor work, the rig had to be cleaned, sealed, and put back together properly.</p><figure class=\"nfig\"><a href=\"media/dyno/before-rebuild.webp\"><img src=\"media/dyno/before-rebuild.webp\" alt=\"Dyno before the rebuild\" loading=\"lazy\"></a><figcaption>Dyno before the rebuild</figcaption></figure><div class=\"ntab-wrap\"><table class=\"ntab\"><thead><tr><th>Step</th><th>Notes</th></tr></thead><tbody><tr><td>Cleaning</td><td>Every part was cleaned before going back together, since dirt left on the fittings or in the lines would end up in the oil and get pumped around the loop. This was done first with compressed air to remove larger particles, then with IPA to remove finer particles.</td></tr><tr><td>Sealing</td><td>After this, every threaded hydraulic fitting was wrapped in Teflon tape. It’s extremely important to clean out the fitting before applying teflon tape, because a hydraulic fluid leak at thousands of PSI is extremely dangerous.</td></tr><tr><td>Reassembly</td><td>The main structure was rebuilt on its base (engine, roller chain drive, hex shaft in pillow blocks, and hydraulic pump on the plate). This was done quickly, and was a matter of correct placement and using the correct fasteners.</td></tr></tbody></table></div>"
    ],
    [
     "Sensor Mounts",
     "<p>To fit the sensors to the rig, I designed two parts in SOLIDWORKS.</p><div class=\"ntab-wrap\"><table class=\"ntab\"><thead><tr><th>Part</th><th>Problem</th><th>How it works</th></tr></thead><tbody><tr><td>Load cell mount</td><td>The pump's reaction torque needs to be read as a force.</td><td>A base with upper and lower holders allows the pump's plate to bear on the load cell.</td></tr><tr><td>Encoder adapter</td><td>The encoder has a 6 mm D-shaft, while the dyno has a hex shaft.</td><td>A coupler connects the two shafts.</td></tr></tbody></table></div><figure class=\"nfig\"><a href=\"media/dyno/section-view-of-the-encoder-adapter.webp\"><img src=\"media/dyno/section-view-of-the-encoder-adapter.webp\" alt=\"Section view of the encoder adapter\" loading=\"lazy\"></a><figcaption>Section view of the encoder adapter</figcaption></figure><figure class=\"nfig\"><a href=\"media/dyno/isometric-view-of-the-load-cell.webp\"><img src=\"media/dyno/isometric-view-of-the-load-cell.webp\" alt=\"Isometric view of the load cell mount\" loading=\"lazy\"></a><figcaption>Isometric view of the load cell mount</figcaption></figure>"
    ],
    [
     "Sensors and Code",
     "<p>All of the sensors are wired to my own Arduino Uno R3. Before combining everything, I brought up each sensor on its own with a small test sketch. The full logger sends a sample to a laptop every 20 ms (50 per second), so every run can be easily pulled and plotted on the serial monitor.</p><div class=\"ntab-wrap\"><table class=\"ntab\"><thead><tr><th>Measurement</th><th>Sensor</th><th>Data logging</th></tr></thead><tbody><tr><td>Speed</td><td>600 PPR rotary encoder</td><td>Clocks Timer1 directly on pin D5, so that every pulse is counted by the hardware</td></tr><tr><td>Force</td><td>Load cell (through an HX711 24-bit ADC amplifier)</td><td>Pins D2 and D3</td></tr><tr><td>Pressure (x2)</td><td>Ashcroft 0-5000 PSI transducers (below the oil level in the tank)</td><td>Analog pins (0-5 V) corresponding linearly to pressure</td></tr></tbody></table></div><figure class=\"nfig\"><a href=\"media/dyno/electronics-loop-diagram.webp\"><img src=\"media/dyno/electronics-loop-diagram.webp\" alt=\"Electronics loop diagram\" loading=\"lazy\"></a><figcaption>Electronics loop diagram</figcaption></figure>"
    ]
   ],
   "tab": "Engine Dynamometer",
   "kind": "app",
   "app": {
    "org": "Bruin Racing Baja SAE",
    "meta": [
     "3 Arduino sketches",
     "SOLIDWORKS assembly"
    ],
    "panel": "Test pipeline",
    "contrib": ["Cleaned, sealed and reassembled the dyno from its parts", "Designed the load cell mount and the encoder shaft adapter", "Wired the rotary encoder and 2 pressure transducers to my own Arduino", "Wrote the code that pulls the sensor data onto a laptop"],
    "demo": {"video": "media/dyno/run.mp4", "poster": "media/dyno/run-poster.jpg", "caption": "Test run on October 31."},
    "steps": [
     ["Load the engine", "A roller chain from the Kohler CH440 turns a hydraulic pump, and closing the flow-adjustment valve raises the pump pressure, which loads the engine. Along with RPM, we can use this to derive torque and power.", [["media/dyno/rig.webp", "", 1, "The dyno rig on test night"], ["media/dyno/system-diagram.svg?v=3", "", 1, "Dyno system diagram"]]],
    [
      "Measure speed",
      "I wired a 600 PPR rotary encoder to clock my Arduino's Timer1 directly on pin D5 to count every pulse without interrupts. I also designed the adapter that couples the encoder's 6 mm D-shaft to the dyno's hex shaft.",
      null,
      [
       "encoder_test.ino",
       "// Encoder-only RPM test (no HX711 needed)\n// Encoder A phase -> D5, +V -> 5V, 0V -> GND\n// Serial Monitor at 115200 baud. Prints: time_ms,pulses_in_window,rpm\n\nconst float ENCODER_PPR = 600.0;                 // E38S6-600\nconst unsigned long PRINT_INTERVAL_MS = 50;\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(5, INPUT_PULLUP);                             // D5 = Timer1 external clock input (T1)\n  TCCR1A = 0;\n  // Count rising edges on T1 pin (D5). CS12=1, CS11=1, CS10=0\n  TCCR1B = (1 << CS12) | (1 << CS11);\n\n  TCNT1 = 0;\n  Serial.println(\"time_ms,pulses,rpm\");\n}\n\nvoid loop() {\n  static unsigned long lastPrintMs = 0;\n  static unsigned long lastUs = 0;\n  static uint16_t lastCount = 0;\n\n  if (millis() - lastPrintMs < PRINT_INTERVAL_MS) return;\n  lastPrintMs = millis();\n\n  uint16_t count;\n  unsigned long nowUs;\n  noInterrupts();\n  count = TCNT1;\n  nowUs = micros();\n  interrupts();\n\n  uint16_t pulses = count - lastCount;\n  unsigned long dtUs = nowUs - lastUs;\n  lastCount = count;\n  lastUs = nowUs;\n\n  float rpm = (dtUs > 0) ? (pulses * 60000000.0) / ((float)dtUs * ENCODER_PPR) : 0;\n\n  Serial.print(\"RPM:\");\n  Serial.println(rpm, 1);\n}"
      ]
     ],
     [
      "Measure force",
      "I designed the load cell mount, where the pump's plate bears on the load cell through an upper and lower holder, so the pump's reaction torque can be captured as force on the load cell. The load cell is read through an HX711 24-bit ADC.<br><button type=\"button\" class=\"step-link\" data-tab=\"doc/dyno/asm\" data-focus=\"1\">Zoom to the load cell in 3D →</button>",
      null,
      [
       "load_cell.ino",
       "#include \"HX711.h\"\nHX711 scale;\n\nvoid setup() {\n  Serial.begin(115200);\n  scale.begin(3, 2);                      // DT = D3, SCK = D2\n  Serial.println(\"start\");\n  if (scale.wait_ready_timeout(2000)) Serial.println(\"HX711 found\");\n  else Serial.println(\"HX711 NOT responding - check VCC/GND/DT/SCK\");\n}\n\nvoid loop() {\n  if (scale.is_ready()) Serial.println(scale.read());   // raw counts\n  else Serial.println(\"not ready\");\n  delay(200);\n}"
      ]
     ],
     [
      "Measure pressure",
      "I wired two 0–5000 PSI pressure transducers to my Arduino. Each outputs 0–5 V into an analog pin, powered from the 12 V supply with a shared ground, so I convert the voltage to pressure with a conversion factor of 1000 PSI per volt.",
      null,
      [
       "pressure_only.ino",
       "// Pressure transducer only (Ashcroft, 0-5V = 0-5000 psig)\n// Signal (white) -> A5. Transducer powered from the 12V supply.\n// Supply ground must also connect to an Arduino GND pin.\n//\n// Open Tools > Serial Plotter, set 115200 baud. It plots Volts and PSI live.\n// (Serial Monitor shows the same numbers as \"Volts:x,PSI:y\".)\n\nconst uint8_t SENSOR_PIN = A5;    // change this if your signal wire is on a different analog pin\nconst float   PSI_PER_VOLT = 1000.0;   // 0-5V = 0-5000 psig\n\nfloat readVolts(uint8_t pin) {\n  uint32_t sum = 0;\n  for (uint8_t i = 0; i < 16; i++) sum += analogRead(pin);\n  return (sum / 16.0) * 5.0 / 1023.0;   // assumes ~5 V reference (USB power)\n}\n\nvoid setup() {\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  float volts = readVolts(SENSOR_PIN);\n  float psi = volts * PSI_PER_VOLT;\n\n  // \"Label:value\" pairs separated by commas = Serial Plotter draws one line per label\n  Serial.print(\"Volts:\"); Serial.print(volts, 3);\n  Serial.print(\",PSI:\");  Serial.println(psi, 1);\n\n  delay(50);\n}"
      ]
     ],
     ["Sweep the engine", "With my Arduino logging every sensor, I ran loaded sweeps of the engine from 3900 to 2050 RPM at 50 Hz. These are ideal numbers from pump pressure (pump and drive losses aren't added back), which contributes to why the curve is under the reference.", [["media/dyno/full-run.webp", "", 1, "Full run data"], ["media/dyno/sweep.webp", "", 1, "Loaded sweep torque and power curves"]]]
    ]
   },
   "year": "2026",
   "doc": "Engine Dynamometer",
   "owner": "Bruin Racing Baja SAE",
   "modified": "2026-12",
   "labels": [
    "Mechanical"
   ],
   "thumb": "media/thumbs/dyno.png?v=4",
   "model": "models/dyno/dyno.glb?v=5",
   "look": "dyno",
   "noSection": true,
   "focus": {"label": "Load cell", "parts": ["Load cell", "Lower holder", "Upper holder"], "pad": 2.4, "dir": [-1, 0.55, 0.9]},
   "summary": "Test equipment for tuning Bruin Racing Baja SAE's electronically controlled CVT."
  },
    {
   "slug": "osint",
   "title": "Camera Pose Estimation",
   "lede": "I built an open-source tool that finds the exact spatial coordinates and orientation of a photo, using only a few landmarks that can be recognized in it. In testing on flight photos, the worst case was within 200 ft per mile of distance (under 4%).",
   "role": "Independent project",
   "when": "Aug 2026 – Present",
   "tools": "Python (NumPy, SciPy, OpenCV), Google Colab",
   "skills": "Camera geometry, Perspective-n-Point, reprojection error, numerical optimization, data visualization",
   "asm": "Anson",
   "metrics": [],
   "overviewHtml": "<figure class=\"nfig\"><a href=\"media/camera-pose/photo-vs-earth.webp?v=2\"><img src=\"media/camera-pose/photo-vs-earth.webp?v=2\" alt=\"Flight photo vs. Google Earth (from the solved position)\" loading=\"lazy\"></a><figcaption>Flight photo vs. Google Earth (from the solved position)</figcaption></figure><p>I'm interested in OSINT (open-source intelligence) and a fan of GeoGuessr, and I was curious as to how aerial pictures might be geolocated to a reasonable degree of accuracy. I've seen aerial photos get geolocated before, but it generally takes a lot of work, even after the region has been narrowed down to a city or town. I couldn't find an easy, real-world camera pose solver online, so I built one myself.</p><p>The main use case I can think of is for flights (aerial photos). Many flights leave an airport every day, each on a slightly different path, so if the spot a photo was taken from can be found, the exact plane can also be identified.</p>",
   "sections": [
    [
     "Results",
     "<p>To test it, I used aerial photos from my own flights, as well as elevated ground shots.</p><div class=\"ntab-wrap\"><table class=\"ntab\"><thead><tr><th>Photo type</th><th>Result</th></tr></thead><tbody><tr><td>Aerial photos</td><td>Worst case was within 200 ft per mile in each direction (by distance from the first landmark).</td></tr><tr><td>Near-ground photos</td><td>Height completely correct, worst case has the same error margins</td></tr></tbody></table></div><p>With more landmarks, the error goes down significantly.</p><p>This works because of three ideas:</p><ol><li>A photo zoomed in from far away looks almost identical to one taken wide from closer up and then cropped. Because of this, every possible focal length gives a slightly different camera position, which together form a line in 3D that turns out to be quite accurate.</li><li>However, almost identical is not identical. Each position along the line has a slightly different reprojection error (how far each landmark lands from where it should in the photo), which can be iterated on to refine the position. This is too slow to run over a large area, though.</li><li>Heatmaps solve this problem, because a coarse search first shows where the low-error region is. Then, that region can be searched again at a finer resolution, as precisely as needed.</li></ol>"
    ],
    [
     "Process",
     "<p>The tool runs in Google Colab. The first step is picking landmarks, where you click a few recognizable points in the photo, then the same points on Google Maps. Their elevations are found automatically with Open-Meteo.</p><figure class=\"nfig\"><div class=\"nfig-pair\"><a href=\"media/camera-pose/example-landmarks-picked-in-both-photo-1.webp\"><img src=\"media/camera-pose/example-landmarks-picked-in-both-photo-1.webp\" alt=\"Example landmarks picked in both photo and map\" loading=\"lazy\"></a><a href=\"media/camera-pose/example-landmarks-picked-in-both-photo-2.webp\"><img src=\"media/camera-pose/example-landmarks-picked-in-both-photo-2.webp\" alt=\"Example landmarks picked in both photo and map\" loading=\"lazy\"></a></div><figcaption>Example landmarks picked in both photo and map</figcaption></figure><p>After the landmarks are picked, OpenCV's Perspective-n-Point (PnP) solver turns those matches into a line of possible camera positions. To find the best fit, every candidate spot within 30 miles is scored based on reprojection error over preset heights and focal lengths, then shown as a heatmap.</p><figure class=\"nfig\"><a href=\"media/camera-pose/heatmap-satellite.webp\"><img src=\"media/camera-pose/heatmap-satellite.webp\" alt=\"Reprojection error heatmap (over the 30-mile search area)\" loading=\"lazy\"></a><figcaption>Reprojection error heatmap (over the 30-mile search area)</figcaption></figure><p>The different discrete sections are an artifact of the algorithm, as there are a preset number of focal lengths to check the reprojection error for.</p><p>When the first heatmap is finished, the low-error region can be box-selected and searched again at a finer resolution (as many times as needed).</p><figure class=\"nfig\"><a href=\"media/camera-pose/refined-reprojection-error-heatmap.webp\"><img src=\"media/camera-pose/refined-reprojection-error-heatmap.webp\" alt=\"Refined reprojection error heatmap\" loading=\"lazy\"></a><figcaption>Refined reprojection error heatmap</figcaption></figure><p>Finally, a weighted line fit runs through the spots within 25% of the best error, where lower error counts for more. Everything can then be exported as KML and checked in Google Earth 3D.</p>"
    ],
    [
     "Future Additions",
     "<p>As of now, the solver uses the local East-North-Up (ENU) frame, treating the space as a Cartesian grid. This does not account for the Earth's curvature, and the error from this deteriorates the further the camera is from the landmarks. In the future, I’ll possibly swap it out for an Earth-centered, Earth-fixed (ECEF) frame, which solves this issue.</p><p>A stricter solver will also come soon, as occasionally, with this solver, the best-fit line can come out flipped along the vertical axis (giving a negative altitude while obviously being a positive altitude). I’m still looking into why this actually happens, but I suspect it occurs when the landmarks are too close to the vertical axis of the camera relative to the ground.</p><p>One last addition which relates to OSINT is trying to find the exact flight by pulling ADS-B data and assigning a score to each relevant flight to cobble together what flight a given photo was taken from (since most of the use cases for this tool are for aerial pictures). Given you can identify the rough region and day, it’s probably possible to narrow the flight down to at worst 2 or 3 flights, and at best a unique solution. I’ve already planned this out somewhat:</p><ul><li>From the given day or date range, and estimated region, pull the corresponding data from <a href=\"https://github.com/adsblol\" target=\"_blank\" rel=\"noopener\">https://github.com/adsblol</a>.<ul><li>These constraints are necessary to lower the required amount of data to parse through.</li></ul></li><li>Then, using the distance between each flight path and the best-fit line, assign a least-squares score to each flight (with the option to add more photos for more accuracy).</li><li>Return the highest scoring flights to look through, with ability to view the points on the flight path which were closest to each photo as confirmation.</li></ul>"
    ],
    [
     "Assorted Examples",
     "<figure class=\"nfig\"><a href=\"media/camera-pose/example-teluk-tanjung-leman.webp\"><img src=\"media/camera-pose/example-teluk-tanjung-leman.webp\" alt=\"Teluk Tanjung Leman, Johor, Malaysia\" loading=\"lazy\"></a><figcaption>Teluk Tanjung Leman, Johor, Malaysia</figcaption></figure><figure class=\"nfig\"><a href=\"media/camera-pose/example-lebam-river.webp\"><img src=\"media/camera-pose/example-lebam-river.webp\" alt=\"Lebam River, Johor, Malaysia\" loading=\"lazy\"></a><figcaption>Lebam River, Johor, Malaysia</figcaption></figure><figure class=\"nfig\"><a href=\"media/camera-pose/example-saigon-dong-nai.webp\"><img src=\"media/camera-pose/example-saigon-dong-nai.webp\" alt=\"Saigon–Đồng Nai estuary, Ho Chi Minh City, Vietnam\" loading=\"lazy\"></a><figcaption>Saigon–Đồng Nai estuary, Ho Chi Minh City, Vietnam</figcaption></figure>"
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
