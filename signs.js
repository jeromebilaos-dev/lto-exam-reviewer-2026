// Road sign, signal and pavement-marking pictures (inline SVG, drawn for this reviewer).
// Shapes and colors follow Philippine (DPWH) conventions: red octagon STOP, red-bordered circles for
// regulatory signs, yellow diamonds for warnings, blue for mandatory / information signs.
const SVG = (inner, vb = "0 0 100 100") => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const RED = "#c8102e", YEL = "#ffcc00", BLU = "#1f5fb4", BLK = "#111";
const reg = (inner) => SVG(`<circle cx="50" cy="50" r="46" fill="#fff" stroke="${RED}" stroke-width="9"/>${inner}`);
const slash = `<line x1="20" y1="20" x2="80" y2="80" stroke="${RED}" stroke-width="9"/>`;
const warn = (inner) => SVG(`<rect x="17" y="17" width="66" height="66" rx="6" transform="rotate(45 50 50)" fill="${YEL}" stroke="${BLK}" stroke-width="4"/>${inner}`);
const blueC = (inner) => SVG(`<circle cx="50" cy="50" r="46" fill="${BLU}" stroke="#fff" stroke-width="3"/>${inner}`);
const person = (x, y, s = 1, c = BLK) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="4" stroke-linecap="round" fill="none"><circle cx="0" cy="-16" r="5" fill="${c}"/><line x1="0" y1="-10" x2="0" y2="6"/><line x1="0" y1="-5" x2="-8" y2="2"/><line x1="0" y1="-5" x2="8" y2="-1"/><line x1="0" y1="6" x2="-7" y2="18"/><line x1="0" y1="6" x2="8" y2="17"/></g>`;
const car = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="-9" y="-16" width="18" height="32" rx="5" fill="${c}"/><rect x="-6" y="-10" width="12" height="7" fill="#fff" opacity=".8"/></g>`;
const road = (inner, bg = "#555") => SVG(`<rect width="100" height="100" fill="${bg}"/>${inner}`);
const light = (r, y, g, arrow) => SVG(`<rect x="32" y="4" width="36" height="92" rx="8" fill="#222"/>
  <circle cx="50" cy="21" r="12" fill="${r ? "#ff2a2a" : "#4a1010"}"/><circle cx="50" cy="50" r="12" fill="${y ? "#ffc400" : "#4a3a10"}"/>
  ${arrow ? `<circle cx="50" cy="79" r="12" fill="#103a1a"/><path d="M43 79h11m-5-6 6 6-6 6" stroke="#2bff6a" stroke-width="4" fill="none" stroke-linecap="round"/>` : `<circle cx="50" cy="79" r="12" fill="${g ? "#2bd65c" : "#103a1a"}"/>`}
  ${r === "flash" || y === "flash" ? `<text x="50" y="99" font-size="0"> </text>` : ""}`);

const SIGNS = {
  stop: SVG(`<polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="${RED}" stroke="#fff" stroke-width="3"/><text x="50" y="60" font-family="Arial" font-weight="700" font-size="25" fill="#fff" text-anchor="middle">STOP</text>`),
  yield: SVG(`<polygon points="4,10 96,10 50,92" fill="#fff" stroke="${RED}" stroke-width="9" stroke-linejoin="round"/><text x="50" y="40" font-family="Arial" font-weight="700" font-size="14" fill="${BLK}" text-anchor="middle">YIELD</text>`),
  noEntry: SVG(`<circle cx="50" cy="50" r="46" fill="${RED}"/><rect x="18" y="41" width="64" height="18" fill="#fff"/>`),
  speed60: reg(`<text x="50" y="63" font-family="Arial" font-weight="700" font-size="38" fill="${BLK}" text-anchor="middle">60</text>`),
  endSpeed: SVG(`<circle cx="50" cy="50" r="46" fill="#fff" stroke="${BLK}" stroke-width="3"/><text x="50" y="63" font-family="Arial" font-weight="700" font-size="38" fill="#999" text-anchor="middle">60</text><g stroke="${BLK}" stroke-width="3"><line x1="22" y1="78" x2="78" y2="22"/><line x1="28" y1="84" x2="84" y2="28"/><line x1="16" y1="72" x2="72" y2="16"/></g>`),
  noOvertake: reg(`${car(37, 52, RED)}${car(63, 52, BLK)}`),
  noUturn: reg(`<path d="M62 72V42a12 12 0 0 0-24 0v26" stroke="${BLK}" stroke-width="7" fill="none"/><path d="M28 62l10 14 10-14z" fill="${BLK}"/>${slash}`),
  noLeft: reg(`<path d="M60 78V50a8 8 0 0 0-8-8H34" stroke="${BLK}" stroke-width="8" fill="none"/><path d="M38 30l-14 12 14 12z" fill="${BLK}"/>${slash}`),
  noParking: SVG(`<circle cx="50" cy="50" r="46" fill="${BLU}" stroke="${RED}" stroke-width="9"/><line x1="20" y1="20" x2="80" y2="80" stroke="${RED}" stroke-width="9"/>`),
  noStopping: SVG(`<circle cx="50" cy="50" r="46" fill="${BLU}" stroke="${RED}" stroke-width="9"/><line x1="20" y1="20" x2="80" y2="80" stroke="${RED}" stroke-width="9"/><line x1="80" y1="20" x2="20" y2="80" stroke="${RED}" stroke-width="9"/>`),
  mandRight: blueC(`<path d="M40 80V52a10 10 0 0 1 10-10h14" stroke="#fff" stroke-width="9" fill="none"/><path d="M60 28l18 14-18 14z" fill="#fff"/>`),
  slippery: warn(`${car(50, 40, BLK)}<path d="M32 66q6-6 12 0t12 0 12 0" stroke="${BLK}" stroke-width="4" fill="none"/><path d="M32 74q6-6 12 0t12 0 12 0" stroke="${BLK}" stroke-width="4" fill="none"/>`),
  curveRight: warn(`<path d="M42 78V58q0-12 12-20l6-4" stroke="${BLK}" stroke-width="8" fill="none"/><path d="M54 24l16 6-10 14z" fill="${BLK}"/>`),
  pedCross: warn(`${person(50, 50, 1.2)}<g fill="${BLK}"><rect x="30" y="74" width="6" height="5"/><rect x="40" y="74" width="6" height="5"/><rect x="50" y="74" width="6" height="5"/><rect x="60" y="74" width="6" height="5"/></g>`),
  school: warn(`${person(40, 54, 1.05)}${person(60, 58, .85)}`),
  railroad: SVG(`<circle cx="50" cy="50" r="46" fill="${YEL}" stroke="${BLK}" stroke-width="4"/><line x1="20" y1="20" x2="80" y2="80" stroke="${BLK}" stroke-width="7"/><line x1="80" y1="20" x2="20" y2="80" stroke="${BLK}" stroke-width="7"/><text x="24" y="58" font-family="Arial" font-weight="700" font-size="18" fill="${BLK}">R</text><text x="65" y="58" font-family="Arial" font-weight="700" font-size="18" fill="${BLK}">R</text>`),
  menWorking: warn(`${person(46, 52, 1.1)}<line x1="54" y1="44" x2="66" y2="72" stroke="${BLK}" stroke-width="4"/><path d="M60 70l12 4-4 6z" fill="${BLK}"/><path d="M30 74q8-10 16 0z" fill="${BLK}"/>`),
  hospital: SVG(`<rect x="6" y="6" width="88" height="88" rx="8" fill="${BLU}"/><rect x="20" y="20" width="60" height="60" fill="#fff"/><text x="50" y="72" font-family="Arial" font-weight="700" font-size="52" fill="${RED}" text-anchor="middle">H</text>`),
  steepDown: warn(`<polygon points="26,40 74,68 26,68" fill="${BLK}"/><text x="58" y="48" font-family="Arial" font-weight="700" font-size="14" fill="${BLK}" text-anchor="middle">10%</text>`),
  twoWay: warn(`<path d="M40 74V36" stroke="${BLK}" stroke-width="7"/><path d="M30 40l10-16 10 16z" fill="${BLK}"/><path d="M60 26v38" stroke="${BLK}" stroke-width="7"/><path d="M50 60l10 16 10-16z" fill="${BLK}"/>`),
  roundabout: warn(`<g stroke="${BLK}" stroke-width="6" fill="none"><path d="M36 42a16 16 0 0 1 22-10"/><path d="M66 46a16 16 0 0 1-8 20"/><path d="M48 70a16 16 0 0 1-16-16"/></g><path d="M56 24l10 9-13 4z M72 60l-4 13-9-9z M28 60l-3-13 12 3z" fill="${BLK}"/>`),
  bump: warn(`<path d="M24 66h14q12-26 24 0h14" stroke="${BLK}" stroke-width="7" fill="none"/>`),
  fallingRocks: warn(`<polygon points="26,30 40,30 40,74 26,74" fill="${BLK}"/><circle cx="52" cy="44" r="5" fill="${BLK}"/><circle cx="62" cy="58" r="6" fill="${BLK}"/><circle cx="52" cy="70" r="4" fill="${BLK}"/>`),
  tunnel: warn(`<path d="M28 72V52a22 22 0 0 1 44 0v20h-10V54a12 12 0 0 0-24 0v18z" fill="${BLK}"/>`),
  oneWay: SVG(`<rect x="2" y="24" width="96" height="52" rx="4" fill="${BLK}"/><text x="50" y="45" font-family="Arial" font-weight="700" font-size="16" fill="#fff" text-anchor="middle">ONE WAY</text><path d="M14 60h56" stroke="#fff" stroke-width="7"/><path d="M68 51l20 9-20 9z" fill="#fff"/>`),
  lightRed: light(true, false, false),
  lightYellow: light(false, true, false),
  lightGreen: light(false, false, true),
  lightRedArrow: light(true, false, false, true),
  solidYellow: road(`<line x1="50" y1="0" x2="50" y2="100" stroke="${YEL}" stroke-width="5"/><g stroke="#fff" stroke-width="3"><line x1="6" y1="0" x2="6" y2="100"/><line x1="94" y1="0" x2="94" y2="100"/></g>${car(72, 62, "#e8e8e8")}`),
  doubleYellow: road(`<line x1="46" y1="0" x2="46" y2="100" stroke="${YEL}" stroke-width="4"/><line x1="54" y1="0" x2="54" y2="100" stroke="${YEL}" stroke-width="4"/><g stroke="#fff" stroke-width="3"><line x1="6" y1="0" x2="6" y2="100"/><line x1="94" y1="0" x2="94" y2="100"/></g>${car(74, 62, "#e8e8e8")}`),
  brokenWhite: road(`<line x1="50" y1="0" x2="50" y2="100" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><g stroke="#fff" stroke-width="3"><line x1="6" y1="0" x2="6" y2="100"/><line x1="94" y1="0" x2="94" y2="100"/></g>${car(28, 55, "#e8e8e8")}${car(72, 30, "#e8e8e8")}`),
  yellowBroken: road(`<line x1="46" y1="0" x2="46" y2="100" stroke="${YEL}" stroke-width="4"/><line x1="54" y1="0" x2="54" y2="100" stroke="${YEL}" stroke-width="4" stroke-dasharray="12 10"/><g stroke="#fff" stroke-width="3"><line x1="6" y1="0" x2="6" y2="100"/><line x1="94" y1="0" x2="94" y2="100"/></g>${car(74, 62, "#e8e8e8")}<text x="74" y="94" font-family="Arial" font-size="9" fill="#fff" text-anchor="middle">YOU</text>`),
  yellowBox: road(`<rect x="22" y="22" width="56" height="56" fill="none" stroke="${YEL}" stroke-width="4"/><g stroke="${YEL}" stroke-width="3"><line x1="22" y1="22" x2="78" y2="78"/><line x1="78" y1="22" x2="22" y2="78"/><line x1="22" y1="50" x2="50" y2="22"/><line x1="50" y1="78" x2="78" y2="50"/><line x1="22" y1="50" x2="50" y2="78"/><line x1="50" y1="22" x2="78" y2="50"/></g>`),
  zebra: road(`<g fill="#fff"><rect x="10" y="38" width="8" height="24"/><rect x="24" y="38" width="8" height="24"/><rect x="38" y="38" width="8" height="24"/><rect x="52" y="38" width="8" height="24"/><rect x="66" y="38" width="8" height="24"/><rect x="80" y="38" width="8" height="24"/></g>`),
  hatched: road(`<polygon points="50,10 70,95 30,95" fill="none" stroke="#fff" stroke-width="3"/><g stroke="#fff" stroke-width="3"><line x1="44" y1="40" x2="56" y2="30"/><line x1="40" y1="58" x2="61" y2="42"/><line x1="36" y1="76" x2="65" y2="56"/><line x1="33" y1="92" x2="68" y2="70"/></g>`),
  handLeft: SVG(`<rect x="10" y="20" width="44" height="60" rx="6" fill="#9aa7b5"/><rect x="16" y="26" width="32" height="26" fill="#dfe8f1"/><circle cx="32" cy="40" r="7" fill="#c69c7c"/><path d="M40 52h52" stroke="#c69c7c" stroke-width="9" stroke-linecap="round"/>`),
  handRight: SVG(`<rect x="10" y="20" width="44" height="60" rx="6" fill="#9aa7b5"/><rect x="16" y="26" width="32" height="26" fill="#dfe8f1"/><circle cx="32" cy="40" r="7" fill="#c69c7c"/><path d="M40 52h28V14" stroke="#c69c7c" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  handStop: SVG(`<rect x="10" y="20" width="44" height="60" rx="6" fill="#9aa7b5"/><rect x="16" y="26" width="32" height="26" fill="#dfe8f1"/><circle cx="32" cy="40" r="7" fill="#c69c7c"/><path d="M40 52h28V90" stroke="#c69c7c" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
};

// Picture questions — added to the bank. Item: [code, topic, question, correct, [wrong], why, signKey]
const SIGN_BANK = [
["G","Road Sign Pictures","What does this sign mean?","Stop completely, then proceed when safe",["Slow down and proceed","Yield only to vehicles on the right","Stop only if pedestrians are crossing"],"The red octagon is used only for STOP. A full stop is required even when the road looks empty.","stop"],
["G","Road Sign Pictures","What does this sign mean?","Yield / give way to traffic on the main road",["Stop at all times","Road narrows","No overtaking"],"The inverted triangle means slow down and give way. Stop only if traffic is coming.","yield"],
["G","Road Sign Pictures","What does this sign mean?","No entry",["One way","Road works","Stop"],"Red circle with a white bar: vehicles may not enter from this direction.","noEntry"],
["G","Road Sign Pictures","What does this sign mean?","Maximum speed is 60 km/h",["Minimum speed is 60 km/h","60 km to the next town","Route 60"],"A number inside a red-bordered circle is a maximum speed limit.","speed60"],
["G","Road Sign Pictures","What does this sign mean?","End of the 60 km/h speed restriction",["Maximum speed 60 km/h","Minimum speed 60 km/h","No speed limit at all"],"Diagonal lines across a sign cancel it; the general speed limits apply again.","endSpeed"],
["G","Road Sign Pictures","What does this sign mean?","No overtaking",["Two-way traffic","Car park","Lane for two vehicles"],"Two cars side by side in a red circle (one red) prohibit passing.","noOvertake"],
["G","Road Sign Pictures","What does this sign mean?","No U-turn",["U-turn slot ahead","U-turn allowed","Sharp curve"],"The red slash prohibits the movement drawn.","noUturn"],
["G","Road Sign Pictures","What does this sign mean?","No left turn",["Left turn only","Curve to the left","Yield to left-turning vehicles"],"The red slash prohibits the left turn.","noLeft"],
["G","Road Sign Pictures","What does this sign mean?","No parking (brief stops to load or unload are allowed)",["No stopping at all","Parking area","End of no-parking zone"],"One red line = no parking. Two crossed lines = no stopping.","noParking"],
["G","Road Sign Pictures","What does this sign mean?","No stopping, not even briefly",["No parking but loading allowed","Parking for 15 minutes","Intersection ahead"],"The red X forbids any stop, even to drop off a passenger.","noStopping"],
["G","Road Sign Pictures","What does this sign mean?","Turn right only (mandatory direction)",["No right turn","Curve to the right ahead","Right lane ends"],"Blue circles are orders: you must go the way the arrow points.","mandRight"],
["G","Road Sign Pictures","What does this sign mean?","Slippery road ahead",["Car wash","Winding road","Road closed"],"Yellow diamond = warning. Slow down and avoid sudden braking or steering.","slippery"],
["G","Road Sign Pictures","What does this sign mean?","Curve to the right ahead; slow down before it",["Turn right only","Right lane ends","No right turn"],"It is a yellow warning sign, not an order. Brake before the curve, not in it.","curveRight"],
["G","Road Sign Pictures","What does this sign mean?","Pedestrian crossing ahead",["Pedestrians only zone","Sidewalk ends","Bus stop"],"Slow down and be ready to give way to people crossing.","pedCross"],
["G","Road Sign Pictures","What does this sign mean?","School zone; watch for children",["Playground parking","Family area","Pedestrian street"],"Children are unpredictable. RA 4136 sets 20 km/h when passing school zones.","school"],
["G","Road Sign Pictures","What does this sign mean?","Railroad crossing ahead",["Roundabout ahead","Road closed","Restricted road"],"Slow down, look and listen, and stop if a train is coming.","railroad"],
["G","Road Sign Pictures","What does this sign mean?","Men working / road works ahead",["Farm area","Rest area","Construction company office"],"Slow down, watch for workers and obey the flagman. No overtaking in work zones.","menWorking"],
["G","Road Sign Pictures","What does this sign mean?","Hospital nearby",["Highway","Hotel","Heliport"],"A quiet zone: no unnecessary horn, and watch for ambulances.","hospital"],
["G","Road Sign Pictures","What does this sign mean?","Steep descent ahead; use a lower gear",["Uphill road","Truck stop","10% discount"],"A low gear uses engine braking so your brakes do not overheat.","steepDown"],
["G","Road Sign Pictures","What does this sign mean?","Two-way traffic ahead",["One-way road","Divided highway","Overtaking lane"],"Expect oncoming traffic and stay in your lane.","twoWay"],
["G","Road Sign Pictures","What does this sign mean?","Rotonda (roundabout) ahead",["U-turn slot","Recycling center","Detour"],"Slow down and yield to vehicles already in the rotonda.","roundabout"],
["G","Road Sign Pictures","What does this sign mean?","Road hump or bump ahead",["Bridge ahead","Hill ahead","Tunnel ahead"],"Slow down to keep control.","bump"],
["G","Road Sign Pictures","What does this sign mean?","Falling rocks",["Quarry","Construction zone","Road ends"],"Stay alert and do not stop below the slope.","fallingRocks"],
["G","Road Sign Pictures","What does this sign mean?","Tunnel ahead; turn on your headlights",["Bridge ahead","Parking garage","Lane closed"],"Your eyes need time to adjust and others must see you.","tunnel"],
["G","Road Sign Pictures","What does this sign mean?","One-way traffic in the direction of the arrow",["No entry","Detour","Turn right only"],"Driving against the arrow is counterflow.","oneWay"],
["G","Road Sign Pictures","What should you do at this signal?","Stop behind the stop line and wait",["Slow down and proceed","Turn right freely","Proceed with caution"],"Steady red = full stop. No right turn on red unless a sign allows it.","lightRed"],
["G","Road Sign Pictures","What does this signal mean?","Prepare to stop; stop if you can do so safely",["Speed up to clear the intersection","Same as green","Stop only if an enforcer is present"],"Amber warns that red is next. Do not try to beat it.","lightYellow"],
["G","Road Sign Pictures","What does this signal mean?","Proceed, but yield to pedestrians and vehicles still in the intersection",["You have absolute right of way","You must speed up","Stop"],"Green gives permission, not a guarantee.","lightGreen"],
["G","Road Sign Pictures","Red light with a green arrow pointing right. You may:","Turn right only, after yielding to pedestrians",["Go straight","Go in any direction","Turn left"],"The arrow controls only the movement it points to.","lightRedArrow"],
["G","Road Sign Pictures","You are the white car. The center line on your side is solid yellow. You may:","Not overtake",["Overtake when clear","Park on the line","Use it as a lane"],"Solid yellow on your side = no crossing to pass.","solidYellow"],
["G","Road Sign Pictures","What do these double solid yellow lines mean?","No overtaking from either direction",["Overtaking allowed both ways","Bus lane","Parking allowed"],"Each solid line forbids the side next to it from crossing.","doubleYellow"],
["G","Road Sign Pictures","What does this broken white line between lanes mean?","You may change lanes when it is safe",["Lane change prohibited","Bus lane","Stop ahead"],"Broken lines may be crossed with care. White lines separate traffic going the same way.","brokenWhite"],
["G","Road Sign Pictures","You are the white car. The BROKEN yellow line is on your side. You may:","Overtake when it is safe",["Never overtake","Stop on the line","Drive on the line"],"You obey the line nearest to you. Broken on your side = may pass when clear.","yellowBroken"],
["G","Road Sign Pictures","What does this yellow box marking mean?","Do not enter unless your exit is clear",["Stop inside and wait","Loading zone","Parking area"],"A car stuck in the box blocks cross traffic.","yellowBox"],
["G","Road Sign Pictures","What does this marking mean?","Pedestrian crossing; yield to pedestrians",["Speed bump","Parking area","Bus stop"],"Pedestrians on the crosswalk have the right of way.","zebra"],
["G","Road Sign Pictures","What does this hatched (striped) area mean?","Do not drive or park on it",["Extra overtaking lane","Motorcycle lane","Parking area"],"Hatched areas separate traffic and guide merging; they are not lanes.","hatched"],
["G","Road Sign Pictures","This hand signal from the driver's window means:","Left turn",["Right turn","Stop or slow down","Go ahead"],"Arm straight out = left turn.","handLeft"],
["G","Road Sign Pictures","This hand signal from the driver's window means:","Right turn",["Left turn","Stop or slow down","Overtake me"],"Arm bent upward = right turn.","handRight"],
["G","Road Sign Pictures","This hand signal from the driver's window means:","Stop or slow down",["Left turn","Right turn","Parking"],"Arm bent downward = stopping or slowing.","handStop"],
];
BANK.push(...SIGN_BANK);
