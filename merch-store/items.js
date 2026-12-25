// Edit the names and descriptions of the merch here.
// Each shelf lists the items that hang on it, in the order the arrows go through them.
const SHELVES = [
  { id: "wear", name: "Wear", color: "#e9437f", ink: "#fff", items: ["lanyard", "bandana_01", "bandana_02"] },
  { id: "phone-case", name: "Phone case", color: "#3373f7", ink: "#fff", items: ["phonecase"] },
  { id: "stationery", name: "Stationery", color: "#ee7030", ink: "#1b1b1b", items: ["calendar", "stickersheet", "sticker_01", "sticker_02", "sticker_03", "sticker_04"] },
  { id: "puzzle", name: "Puzzle", color: "#55ad35", ink: "#1b1b1b", items: ["puzzle", "puzzleplayed"] },
  { id: "blind-box", name: "Blind box", color: "#e8ff94", ink: "#1b1b1b", items: ["horse_1", "horse_2", "horse_3", "horse_4", "horse_5", "horse_6", "horse_7", "horse_8", "blindbox"] }
];
const ITEMS = {
  lanyard: ["Seaphony lanyard", "A lanyard and card sleeve for Western Sydney University's Welcome Newbies Campaign 2024. A manta ray, a jellyfish and their friends float around the sleeve."],
  bandana_01: ["Grumpy Christmas bandana", "A very annoyed Christmas tree and its army of snowmen."],
  bandana_02: ["Masterpiece bandana", "Made for Newbies’ Night 2025. Five little characters gather around one picture frame: “Shine as One, Rise as All”."],
  phonecase: ["Snack time phone case", "A full table of cakes, cookies and cameras. Made for a special friend."],
  calendar: ["2026 calendar", "A ring-bound desk calendar starring an angel and a little devil, with drawings all through the year."],
  stickersheet: ["Sticker sheet", "One sheet full of cats, jokes and bold lettering in English and Vietnamese."],
  sticker_01: ["BFF sticker", "Two scruffy white cats, arm in arm."],
  sticker_02: ["Khí Vũ Thượng Tôi sticker", "Vietnamese moms' weapon."],
  sticker_03: ["Tặng cậu trái tim sticker", "“Giving you my heart”, says the cat with sparkling eyes."],
  sticker_04: ["In your shade sticker", "A small pink friend on a swing, under one very big tree."],
  puzzle: ["Food lover’s jigsaw", "Noodles, curry, fries and ice cream. My favorite food ever."],
  puzzleplayed: ["The jigsaw, nearly done", "The same puzzle, out of its box. Only five pieces to go!"],
  blindbox: ["Blind Borse box", "Which horse did you get? Eight plush keychains are waiting, one inside each box. A funny farewell gift."],
  horse_1: ["Hórse líu lo", "The singing one. Getting on people's nerves."],
  horse_2: ["Mã đáo thành cong", "The lucky one. Manifesting for good things."],
  horse_3: ["Hórse vâm", "The strong one. Big arms, bigger grin."],
  horse_4: ["Hórse hít", "The relaxed one. Lying down, taking a breathe."],
  horse_5: ["Hórse bạc", "The card player. Me every Tet Holiday."],
  horse_6: ["Đơn vản là Hórse", "The classic one."],
  horse_7: ["Hórse hoảng", "The panicking one. Ủa em? - Excuse me?"],
  horse_8: ["Fát-á** Hórse", "The fat-*ss one. It’s all in the back view."]
};
// Where the “All projects” button goes when this page is linked from the homepage.
const HOME_LINK = "";
