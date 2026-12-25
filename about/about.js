/* ============================================================
   EDIT HERE: the intro on every project page (Photo and Video Story have their own).
   what:    text under "What it's for" (optional). A link is written [words](https://...)
   role:    text under "My role" (optional)
   apps:    logos to show: Illustrator, Photoshop, Procreate, After Effects, Premiere Pro, Blender
   credits: [role, name] pairs at the end of the page (only Newbies' Night has them)
   note:    a small extra line (optional)
   ============================================================ */
const CONTEST = "Made for [Road to Essen 2026](https://www.facebook.com/roadtoessen), a contest for Vietnamese board game designers. The game is now in the TOP, and the contest is still going on.";
const PROJECTS = {
  "than-trung": {
    what: CONTEST.replace("TOP", "[top 20](https://www.facebook.com/share/p/1A4QkCQiWC/)"),
    role: "In a team of two, I drew the illustrations and designed the game components including the altar board, Spirit market board, cards, tokens and rulebook, and the sales pitch slide.",
    apps: ["Illustrator", "Photoshop", "Procreate"]
  },
  "co-loa": {
    what: CONTEST.replace("TOP", "top 20"),
    role: "I drew the illustrations and designed the game components including the rotating citadel board, cards, standees, tokens and rulebook, and the sales pitch slide",
    apps: ["Illustrator", "Photoshop", "Procreate"],
    note: "Claude helped build the 3D room and environment around the table."
  },
  "xuyen-viet": {
    what: CONTEST.replace("TOP", "top 20"),
    role: "I drew the illustrations and designed the cards, the rulebook and the sales pitch slide.",
    apps: ["Illustrator", "Photoshop", "Procreate"],
    note: "Claude helped build the 3D room and environment around the table."
  },
  "newbies-night-2026": {
    what: "Newbies’ Night is Western Sydney University Vietnam’s big night of music for its new students, a time to look back on how far they have come and toast what comes next. Since this year’s theme is House Party, the LED screens turn the stage into a house where everything is ready to party. We also wanted the flat screens to feel deep, so the visuals are built in 3D to give the stage more dimension.",
    role: "I directed the visuals, built the scenes in 3D and animated them for the center and side screens.",
    apps: ["Blender", "After Effects"],
    credits: [["Visual Director, 3D Artist, Animation", "Noah Bui"]],
    note: "Claude helped build the 3D hall and environment around the stage."
  },
  "exhibition-2026": {
    role: "I set the visual direction and designed the canvases, so every student’s story is easy to follow from “One Day” to “Day One”.",
    apps: ["Illustrator", "Photoshop"]
  },
  "celebrate-mes": {
    role: "I set the visual direction and designed the key visual, the exhibition canvases, the check-in backdrop and the workshop corners.",
    apps: ["Illustrator", "Photoshop", "Procreate"]
  },
  "welcome-newbies": {
    role: "I set the design rules for the campaign and designed its 15 emails, breaking long information into small, friendly pieces.",
    apps: ["Illustrator", "Photoshop"]
  },
  "piece": {
    role: "I created the look of the PIECE world and designed the key visual, the check-in backdrop, the Newbies Passport and the emails.",
    apps: ["Illustrator", "Photoshop"]
  },
  "excellence-awards": {
    role: "I designed the campaign visuals, from the key visual to the social posts, and the gifts: notebook, medal, bottle, plaque, stickers, letter and certificate.",
    apps: ["Illustrator", "Photoshop", "Blender"]
  },
  "hxnh25": {
    role: "I designed the look of the concert, from the key visual to the social posts and the lanyard.",
    apps: ["Illustrator", "Photoshop"]
  },
  "merch-store": {
    what: "Merch designed for university events and as gifts for friends, gathered in one little shop. Designed with love.",
    apps: ["Illustrator", "Photoshop", "Blender"]
  },
  "my-room": {
    what: "A personal 3D project: a bedroom modeled piece by piece.",
    apps: ["Blender"]
  },
  "flower-on-field": {
    what: "A personal experiment with light and movement in 3D.",
    apps: ["Blender", "Feather 3D"]
  },
  "running-thru-laptop": {
    what: "A personal experiment: one 9-second camera run, animated in 3D.",
    apps: ["Blender", "Feather 3D"]
  }
};

const LOGOS = {
    "Feather 3D": '<img src="../about/feather.png" alt="">',
  "Procreate": "<img src=\"data:image/webp;base64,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\" alt=\"\">",
  "Illustrator": "<svg viewBox=\"0 0 256 250\" aria-hidden=\"true\"><rect width=\"256\" height=\"249.6\" fill=\"#300\" rx=\"42.5\"/><path fill=\"#ff9a00\" d=\"M124.054 149.79h-39.67l-8.072 25.073a2.02 2.02 0 0 1-2.061 1.546H54.158q-1.718 0-1.202-1.89l34.347-98.918q.515-1.545 1.03-3.52c.45-2.292.68-4.62.687-6.955a1.063 1.063 0 0 1 1.202-1.203h27.306q1.2 0 1.374.86l38.983 109.908q.515 1.72-1.03 1.718h-22.326a1.59 1.59 0 0 1-1.717-1.202zm-33.488-21.638H117.7l-.387-1.277l-.621-2.022l-.443-1.42l-.707-2.236l-1.503-4.707l-1.322-4.173l-3.433-10.87a334 334 0 0 1-2.46-8.138l-.628-2.21l-.734-2.613l-1.12-4.05l-.21-.763h-.171a139 139 0 0 1-3.136 12.23l-2.548 8.196l-1.402 4.528l-1.415 4.584q-.383 1.242-.765 2.456l-.76 2.398l-.756 2.342l-.752 2.284l-.748 2.227q-.372 1.1-.743 2.17zm90.501-46.025a12.46 12.46 0 0 1-9.445-3.778a13.6 13.6 0 0 1-3.607-9.789a12.6 12.6 0 0 1 3.864-9.53a13.27 13.27 0 0 1 9.165-3.697l.366.004q6.183 0 9.704 3.692a13.26 13.26 0 0 1 3.52 9.531a13.4 13.4 0 0 1-3.692 9.79a13.18 13.18 0 0 1-9.508 3.79zm-11.85 92.564V92.603q-.001-1.546 1.374-1.546h21.124q1.373 0 1.374 1.546v82.088q0 1.72-1.374 1.718h-20.952q-1.464 0-1.541-1.542z\"/></svg>",
  "Photoshop": "<svg viewBox=\"0 0 256 250\" aria-hidden=\"true\"><rect width=\"256\" height=\"249.6\" fill=\"#001e36\" rx=\"42.5\"/><path fill=\"#31a8ff\" d=\"M57.644 175.035V65.297q0-1.201 1.031-1.202l1.087-.003l1.858-.02l2.582-.051l8.65-.183l9.275-.172q4.893-.085 9.702-.086q13.05 0 21.982 3.263a38.1 38.1 0 0 1 14.34 8.758a33.6 33.6 0 0 1 7.814 12.108a40.2 40.2 0 0 1 2.405 13.824q0 13.741-6.355 22.669a35.9 35.9 0 0 1-16.6 12.756l-.573.21c-6.973 2.601-14.695 3.541-23.164 3.6l-1.316.004l-1.953-.01l-.985-.014l-1.098-.026l-.662-.026l-.402-.021l-.989-.036l-1.209-.025l-1.82-.013l-.405-.001v34.263a1.366 1.366 0 0 1-1.546 1.546H58.847q-1.204.001-1.203-1.374M80.84 84.703v35.792q2.23.173 4.12.172h5.668a40.3 40.3 0 0 0 11.533-1.727l.746-.233a18.5 18.5 0 0 0 8.759-5.668q3.228-3.807 3.344-10.492l.005-.499c.09-3.322-.774-6.6-2.491-9.445a16 16 0 0 0-7.47-6.097a31.8 31.8 0 0 0-12.537-2.146l-2.178.006l-1.374.012l-1.311.017l-1.85.036l-1.35.038l-.701.026l-.937.044l-.798.049l-.455.036l-.393.038l-.173.02zm123.93 29.284a40.2 40.2 0 0 0-9.458-3.442l-.76-.164a54.3 54.3 0 0 0-11.009-1.363l-.926-.011a22.2 22.2 0 0 0-6.44.773a5.8 5.8 0 0 0-3.35 2.146a5.4 5.4 0 0 0-.858 2.92a4.56 4.56 0 0 0 1.03 2.747a11.7 11.7 0 0 0 3.235 2.637l.372.197a72 72 0 0 0 7.556 3.52a75 75 0 0 1 16.4 7.814a24.94 24.94 0 0 1 8.416 8.845a23.6 23.6 0 0 1 2.49 10.99a24.7 24.7 0 0 1-4.122 14.169a27.1 27.1 0 0 1-11.936 9.53q-7.556 3.32-18.557 3.432l-.762.004a70 70 0 0 1-13.556-1.188l-.956-.186a46.3 46.3 0 0 1-10.905-3.435a2.22 2.22 0 0 1-1.202-1.89v-18.718a1.01 1.01 0 0 1 .43-.945a.83.83 0 0 1 .944.086a45.9 45.9 0 0 0 13.223 5.238a54.5 54.5 0 0 0 12.537 1.632q6.009 0 8.844-1.546a4.86 4.86 0 0 0 2.834-4.465q0-2.23-2.576-4.293q-1.08-.864-3.097-1.88l-.643-.316l-.686-.323l-.36-.164l-.754-.334l-.393-.17l-.82-.344l-.427-.175l-.886-.355l-.46-.18l-.953-.367l-.997-.373a63 63 0 0 1-15.199-7.728a26.2 26.2 0 0 1-8.071-9.016a23.7 23.7 0 0 1-2.49-10.905a24.6 24.6 0 0 1 3.606-12.88c2.7-4.27 6.576-7.67 11.163-9.788q7.555-3.776 18.89-3.779a83.6 83.6 0 0 1 13.224.945a34.7 34.7 0 0 1 9.206 2.49c.473.136.854.485 1.03.945c.117.419.174.852.172 1.288v17.345c.025.41-.172.803-.515 1.03a1.66 1.66 0 0 1-1.478 0\"/></svg>",
  "After Effects": "<svg viewBox=\"0 0 256 250\" aria-hidden=\"true\"><rect width=\"256\" height=\"249.6\" fill=\"#00005b\" rx=\"42.5\"/><path fill=\"#99f\" d=\"M102.843 149.333H63.172L55.1 174.454a2.02 2.02 0 0 1-1.901 1.547L32.947 176q-1.72 0-1.202-1.89l34.347-98.509l.343-1.035l.114-.354l.23-.74c.114-.382.228-.787.343-1.226c.45-2.291.68-4.62.687-6.955a1.063 1.063 0 0 1 1.202-1.202h27.306q1.2 0 1.374.859l38.983 109.335q.515 1.718-1.03 1.717h-22.326a1.59 1.59 0 0 1-1.717-1.202zm-33.488-21.181h27.134l-.387-1.277l-.621-2.022l-.909-2.896l-1.745-5.467l-1.662-5.254l-3.092-9.789a336 336 0 0 1-2.46-8.138l-.878-3.096l-.948-3.393l-.866-3.147h-.172a139 139 0 0 1-3.136 12.23l-1.16 3.723l-2.79 9l-1.414 4.585q-.383 1.242-.765 2.456l-.76 2.398l-.756 2.342l-.752 2.284l-.748 2.227q-.559 1.65-1.113 3.234m130.518 11.404h-33.831a24.1 24.1 0 0 0 3.263 9.461a17.67 17.67 0 0 0 7.813 6.44a32.6 32.6 0 0 0 13.653 2.676a62 62 0 0 0 11.077-1.216a40.8 40.8 0 0 0 9.523-2.482q.859-.685.86.858v16.315c.028.445-.061.889-.259 1.288c-.196.312-.46.576-.772.773a43.7 43.7 0 0 1-10.64 3.17a75.5 75.5 0 0 1-15.113 1.287q-11.814 0-19.917-3.545l-.52-.233a36.4 36.4 0 0 1-13.394-10.132a39.7 39.7 0 0 1-7.385-13.996A55.1 55.1 0 0 1 142 134.678a54.1 54.1 0 0 1 2.662-16.916a44.2 44.2 0 0 1 7.985-14.597a38.4 38.4 0 0 1 12.88-10.133c5.037-2.46 10.991-3.343 17.86-3.343a38.8 38.8 0 0 1 16.573 3.263a29.2 29.2 0 0 1 11.248 8.495a39 39 0 0 1 6.354 12.107a43.2 43.2 0 0 1 2.061 13.052q0 3.78-.257 6.87l-.153 1.764l-.16 1.674l-.095.848l-.022.179a1.556 1.556 0 0 1-1.545 1.374l-.471.01l-.587.03l-.457.033l-1.068.091l-.938.093q-.383.04-.795.075l-.851.067l-.909.06l-.965.05l-1.022.043l-.533.018l-1.107.03c-1.095.027-2.217-.041-3.368-.125l-1.746-.128a40 40 0 0 0-2.7-.106m-33.831-15.645h23.386l1.992-.013l1.354-.019l.877-.02l.984-.034a6 6 0 0 0 2.49-.825v-1.03a13.7 13.7 0 0 0-.686-3.95a14.03 14.03 0 0 0-13.91-9.79a14.92 14.92 0 0 0-14.169 8.072a24.8 24.8 0 0 0-2.318 7.61\"/></svg>",
  "Premiere Pro": "<svg viewBox=\"0 0 256 250\" aria-hidden=\"true\"><path fill=\"#00005b\" d=\"M45.333 0h165.334C235.733 0 256 20.267 256 45.333v158.934c0 25.066-20.267 45.333-45.333 45.333H45.333C20.267 249.6 0 229.333 0 204.267V45.333C0 20.267 20.267 0 45.333 0\"/><path fill=\"#99f\" d=\"M60.8 175.04V65.28c0-.747.32-1.173 1.067-1.173l1.548-.003l1.198-.01l.845-.016l.9-.023l.967-.034l.515-.021c.96-.04 1.935-.065 2.93-.086l3.055-.064q.521-.012 1.051-.028l1.07-.035q1.44-.052 2.952-.08l3.093-.055l2.141-.047l1.095-.032c2.204-.07 4.361-.094 6.502-.102l3.204-.004c8.747 0 16 1.066 21.974 3.306A38.1 38.1 0 0 1 131.2 75.52a34 34 0 0 1 7.787 12.16c1.6 4.48 2.453 9.067 2.453 13.867q0 13.76-6.4 22.72c-4.267 5.973-10.24 10.453-17.173 13.013c-7.012 2.578-14.721 3.56-23.128 3.623H91.69l-1.187-.012l-.761-.018l-.448-.019l-.402-.024l-.359-.03a16 16 0 0 0-.692-.052l-.52-.023l-.57-.015l-.951-.013l-1.853-.004v34.24c.106.747-.427 1.387-1.174 1.494H62.08c-.853 0-1.28-.427-1.28-1.387m23.253-90.347v35.84l1.254.09a43 43 0 0 0 2.906.124h5.654c4.16 0 8.32-.64 12.266-1.92c3.414-.96 6.4-2.987 8.747-5.654c2.24-2.666 3.307-6.293 3.307-10.986a17.56 17.56 0 0 0-2.454-9.494c-1.737-2.657-4.161-4.727-7.082-5.928l-.384-.152c-3.947-1.6-8.214-2.24-12.587-2.133l-2.466.003l-1.159.007l-1.107.015l-1.051.024q-.769.02-1.47.058a37 37 0 0 0-.688-.028l-.639-.014l-.3-.002l-.566.003l-.514.014l-.238.01l-.437.025l-.384.03l-.173.016l-.303.035zm72.32 6.187h18.667c1.007 0 1.825.666 2.182 1.549l.058.158c.32.853.533 1.706.64 2.666c.213 1.067.427 2.24.533 3.307l.09 1.032c.07.881.124 1.818.124 2.808a39.7 39.7 0 0 1 10.82-8.849l.593-.324c4.907-2.774 10.56-4.16 16.213-4.16c.747-.107 1.387.426 1.494 1.173v21.227c0 .853-.534 1.173-1.707 1.173c-3.584-.1-7.26.173-10.77.903l-.75.164q-4.64.96-8.96 2.88c-2.027.96-3.947 2.24-5.44 3.946v54.4c0 1.067-.427 1.494-1.387 1.494H157.76c-.853.106-1.6-.427-1.707-1.28v-59.52c0-2.56 0-5.227-.106-8l-.064-2.08l-.086-4.16q-.024-1.04-.064-2.08c0-2.454-.213-4.8-.426-7.254c-.107-.533.213-1.066.746-1.173c0-.091.157-.104.269-.04z\"/></svg>",
  "Blender": "<svg viewBox=\"0 0 128 128\" aria-hidden=\"true\"><path d=\"M66.332 70.032c.24-4.242 2.327-7.987 5.485-10.634 3.094-2.602 7.248-4.193 11.809-4.193 4.537 0 8.69 1.59 11.78 4.193 3.163 2.647 5.237 6.392 5.485 10.634.24 4.35-1.523 8.41-4.605 11.417-3.158 3.05-7.627 4.977-12.66 4.977-5.037 0-9.526-1.915-12.664-4.977-3.094-3.006-4.853-7.044-4.606-11.397zm0 0\" fill=\"#235785\"/><path d=\"M39.245 79.002c.028 1.66.564 4.89 1.36 7.404 1.682 5.336 4.537 10.273 8.49 14.599 4.062 4.465 9.074 8.055 14.85 10.61 6.073 2.67 12.665 4.037 19.505 4.037 6.84-.009 13.432-1.4 19.504-4.102 5.776-2.582 10.79-6.168 14.85-10.657 3.974-4.374 6.82-9.307 8.491-14.647a37 37 0 001.595-8.163c.208-2.69.12-5.405-.263-8.12a37.535 37.535 0 00-5.417-14.714c-2.574-4.15-5.916-7.76-9.89-10.813l.012-.004-39.955-30.506c-.036-.028-.068-.056-.104-.08-2.619-2.002-7.044-1.994-9.91.008-2.914 2.031-3.25 5.385-.656 7.496l-.012.008 16.682 13.484-50.789.051h-.068c-4.197.004-8.239 2.739-9.03 6.213-.82 3.521 2.035 6.46 6.412 6.46l-.008.016 25.736-.048L4.58 82.524c-.056.044-.12.088-.176.132C.069 85.95-1.33 91.446 1.4 94.9c2.778 3.522 8.666 3.546 13.047.02L39.505 74.51s-.368 2.758-.336 4.397zm64.56 9.219c-5.168 5.228-12.416 8.21-20.227 8.21-7.831.012-15.079-2.918-20.248-8.142-2.526-2.559-4.377-5.473-5.528-8.591a22.202 22.202 0 01-1.271-9.602 22.446 22.446 0 012.778-9.039c1.507-2.714 3.59-5.18 6.14-7.267 5.033-4.058 11.42-6.28 18.1-6.28 6.709-.008 13.097 2.174 18.13 6.236 2.55 2.075 4.625 4.529 6.14 7.243a22.302 22.302 0 012.774 9.043 22.313 22.313 0 01-1.271 9.598c-1.147 3.142-3.002 6.056-5.533 8.615zm0 0\" fill=\"#e87500\"/></svg>"
};
/* ===================== END OF EDIT BLOCK ===================== */

// Where the two parts go on each page, and their colors.
// intro / end: [selector, position] for insertAdjacentElement. button: pages with no scroll get a button that opens both parts.
const PLACES = {
  "than-trung": { intro: ["#about .in", "afterbegin"], ink: "#f6e6bd" },
  "co-loa": { intro: ["#about .in", "afterbegin"], end: ["#about .in", "beforeend"], ink: "#fbe9c4", startNote: "#title" },
  "xuyen-viet": { intro: ["#about .in", "afterbegin"], end: ["#about .in", "beforeend"], ink: "#2a1a10", startNote: "#title" },
  "newbies-night-2026": { button: [".title", "beforeend"], startNote: ".title", end: ["#show .sheet", "beforeend"], bg: "#fffbe6", ink: "#1b1b1b", endInk: "#fffbe6" },
  "my-room": { button: ["#mast", "beforeend"], bg: "#fffbe6", ink: "#1b1b1b" },
  "merch-store": { intro: ["#intro .go", "beforebegin"], bg: "#fffbe6", ink: "#1b1b1b", card: true },
  "exhibition-2026": { intro: ["#hero", "afterend"], bg: "#fde62f", ink: "#5a1027" },
  "celebrate-mes": { intro: [".ticker", "afterend"], bg: "#eef8c0", ink: "#1b1b1b" },
  "welcome-newbies": { intro: [".ticker", "afterend"], bg: "#ffe3dc", ink: "#1b1b1b" },
  "piece": { intro: [".ticker", "afterend"], bg: "#e6e0fb", ink: "#1b1b1b" },
  "excellence-awards": { intro: [".ticker", "afterend"], bg: "#ffe1dd", ink: "#1b1b1b" },
  "hxnh25": { intro: ["main", "beforebegin"], bg: "#fff3a6", ink: "#111" },
  "flower-on-field": { intro: ["#hero", "beforebegin"], bg: "#12331a", ink: "#fbeedd" },
  "running-thru-laptop": { intro: ["#what", "afterend"], bg: "#f6d9ae", ink: "#1b1b1b" }
};

{
  const me = document.currentScript, id = me.dataset.project, P = PROJECTS[id], at = PLACES[id], fonts = new URL("../exhibition-2026/", me.src);
  const css = document.createElement("style");
  css.textContent = `
@font-face{font-family:"PF Title";src:url(${fonts}barriecito.woff2) format("woff2");font-display:swap}
@font-face{font-family:"PF Body";src:local("Courier New"),url(${fonts}courier-new.woff2) format("woff2");font-display:swap}
.pf{position:relative;z-index:1;box-sizing:border-box;color:var(--pfi);background:var(--pfb,transparent);font:400 16px/1.6 "PF Body","Courier New",Courier,monospace;letter-spacing:0;text-align:left;text-shadow:none;text-transform:none}
.pf *{box-sizing:border-box;margin:0;padding:0}
.pf.band{padding:26px max(24px,calc(50vw - 560px))}
.pf-in{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px 48px;align-items:center}
.pf .pf-h{font:400 26px/1.1 "PF Title",cursive;color:inherit;letter-spacing:0;text-align:left;margin:0 0 8px;-webkit-text-stroke:0;text-shadow:none;background:none;border:0;padding:0;transform:none;max-width:none}
.pf .pf-what{max-width:62ch;font-size:16px;color:inherit;opacity:1;background:none;border:0;padding:0;font-weight:400;width:auto}
.pf .pf-apps{display:flex;flex-wrap:wrap;gap:12px;list-style:none}
.pf .pf-apps li{height:46px;list-style:none}
.pf .pf-apps svg,.pf .pf-apps img{display:block;border:0;border-radius:0;box-shadow:none;max-width:none;height:46px;width:auto}
.pf .pf-apps span{display:grid;place-items:center;height:46px;padding:0 13px;border-radius:9px;background:#1b1b1b;color:#fff;font:400 19px/1 "PF Title",cursive}
.pf .pf-what+.pf-h{margin-top:20px}.pf .pf-what a{color:inherit;text-decoration:underline;text-underline-offset:3px}.pf .pf-what a:hover{text-decoration-thickness:2px}
#about .pf .pf-what+.pf-h{margin-top:24px}
.pf.end{padding-block:40px 46px}
.pf .pf-who{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:20px 28px;border-top:1px solid currentColor;padding-top:22px;max-width:none}
.pf .pf-who dt{font:400 15px/1.4 "PF Body","Courier New",Courier,monospace;color:inherit}
.pf .pf-who dd{font:400 24px/1.25 "PF Title",cursive;color:inherit}
.pf .pf-note:first-child{border-top:1px solid currentColor;padding-top:18px;margin-top:0}
.pf .pf-note{margin-top:20px;font-size:15px;color:inherit;max-width:none}
#about .pf .pf-h{font-size:32px;margin:0 0 8px;text-align:left}#about .pf{margin:0 0 34px}#about .pf.end{margin:46px 0 0;padding:0}
.pf.card{pointer-events:auto;border:1.5px solid #1b1b1b;border-radius:20px 16px 22px 15px;padding:12px 16px;margin-top:6px}
#intro .pf.card{max-width:430px}#intro .pf .pf-in{display:block}#intro .pf .pf-h{font-size:21px;margin-bottom:4px;color:#1b1b1b;-webkit-text-stroke:0}#intro .pf .pf-what{font-size:14.5px;line-height:1.45;margin:0 0 10px;padding:0;border:0;border-radius:0;background:none;width:auto;text-align:left}#intro .pf svg,#intro .pf img,#intro .pf .pf-apps li{height:34px}
#end .pf.card{width:min(560px,calc(100vw - 32px));margin:18px auto 0;padding:14px 20px 16px}#end .pf .pf-who{border:0;padding:0}#end .pf dd{-webkit-text-stroke:0}
#show .pf.end{padding:34px 0 0}
.pf-start{display:block;margin:8px 4px 0;font:400 13.5px/1.45 "PF Body","Courier New",Courier,monospace;text-shadow:0 1px 6px #000,0 0 2px #000}
.pf-btn{pointer-events:auto;display:block;width:max-content;min-height:44px;margin-top:12px;padding:8px 16px;background:#fffbe6;color:#1b1b1b;border:1.5px solid #1b1b1b;border-radius:24px 21px 25px 20px/21px 25px 20px 24px;font:700 15px/1.2 "PF Body","Courier New",Courier,monospace;text-shadow:none;cursor:pointer}
.pf-btn:hover{background:#fbf75a}.pf-btn:focus-visible{outline:3px solid #3373f7;outline-offset:3px}
.pf-box{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:20px;border:0;background:#100a14b8}
.pf-box[open]{display:grid;place-items:center}.pf-box::backdrop{background:none}
.pf-box>div{position:relative;width:min(760px,100%);max-height:100%;overflow:auto;background:#fffbe6;border:1.5px solid #1b1b1b;border-radius:26px 20px 28px 18px;padding:34px clamp(20px,4vw,40px) 36px}
.pf-box .pf-btn{margin:0 0 20px auto}.pf-box .pf.end{padding:30px 0 0}
@media(max-width:700px){.pf-in{grid-template-columns:1fr}.pf .pf-who{grid-template-columns:1fr}.pf .pf-who dd{font-size:21px}.pf .pf-what{font-size:15px}#title .pf-start,.title .pf-start{font-size:12.5px}}
.pf-start.plain{text-shadow:none;margin-left:0}.title .pf-start{color:#fff;opacity:1;font-weight:700;margin-left:0;text-shadow:0 0 3px #000,0 1px 6px #000,0 0 10px #000}
@media(max-height:760px){#intro .pf.card .pf-what{font-size:13.5px}}`;
  document.head.append(css);

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const shell = (cls, ink = at.ink) => { const s = el("section", "pf " + cls + (at.card ? " card" : !at.bg || at.button ? "" : " band")); s.style.setProperty("--pfi", ink); if (at.bg && !at.button) s.style.setProperty("--pfb", at.bg); return s; };
  const intro = () => {
    const s = shell("what"), row = el("div", "pf-in"), text = el("div"), apps = el("ul", "pf-apps");
    [["What it’s for", P.what], ["My role", P.role]].forEach(([title, words]) => {
      if (!words) return;
      const p = el("p", "pf-what");
      words.split(/(\[[^\]]+\]\([^)]+\))/).forEach(t => { const m = t.match(/^\[(.+)\]\((.+)\)$/); if (!m) return p.append(t); const a = el("a", "", m[1]); a.href = m[2]; a.target = "_blank"; a.rel = "noopener"; p.append(a); });
      text.append(el("h2", "pf-h", title), p);
    });
    apps.setAttribute("aria-label", "Made with");
    P.apps.forEach(a => { const li = el("li"); li.title = a; if (LOGOS[a]) { li.innerHTML = LOGOS[a]; li.setAttribute("aria-label", a); } else li.append(el("span", "", a)); apps.append(li); });
    row.append(text, apps); s.append(row); return s;
  };
  const credits = ink => {
    const s = shell("end", ink);
    if (P.credits) { const dl = el("dl", "pf-who"); P.credits.forEach(([role, name]) => { const d = el("div"); d.append(el("dt", "", role), el("dd", "", name)); dl.append(d); }); s.append(dl); }
    if (P.note) s.append(el("p", "pf-note", P.note)); return s;
  };
  const put = ([sel, pos], e) => document.querySelector(sel).insertAdjacentElement(pos, e);

  if (at.intro) put(at.intro, intro());
  if (at.end) put(at.end, credits(at.endInk));
  if (at.startNote) put([at.startNote, "beforeend"], el("small", "pf-start" + (id === "xuyen-viet" ? " plain" : ""), P.note));
  if (at.button) {
    const open = el("button", "pf-btn", "About this project"), box = el("dialog", "pf-box"), sheet = el("div"), shut = el("button", "pf-btn", "Close");
    open.type = shut.type = "button"; box.setAttribute("aria-label", "About this project");
    sheet.append(shut, intro()); if (P.credits || P.note) sheet.append(credits()); box.append(sheet); document.body.append(box); put(at.button, open);
    open.onclick = () => box.showModal(); shut.onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); };
    box.addEventListener("keydown", e => e.stopPropagation()); // the page's own arrow and Esc keys rest while this is open
  }
}
