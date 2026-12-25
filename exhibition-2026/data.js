// One line per canvas, in the order they hung in the real exhibition (two per wooden frame).
// file, name, then six areas to zoom to: [left, top, right, bottom] on a 1080 x 900 grid
// (who I am, One Day, Day One, Turning Point, Process, Message to Day One).
const STORIES = [
  ["kngoc", "Đỗ Khánh Ngọc", [10,5,505,268],[495,5,1075,310],[5,265,605,545],[575,325,1075,605],[5,570,620,830],[425,620,1065,898]],
  ["uyen-ky", "Trương Uyển Kỳ", [20,5,530,305],[15,345,490,625],[20,625,620,890],[625,600,1075,895],[545,275,1070,580],[540,5,1078,275]],
  ["qtuan", "Nguyễn Quốc Tuấn", [10,5,560,300],[10,310,365,620],[20,620,490,880],[570,630,1070,875],[690,230,1070,630],[545,10,1045,305]],
  ["jack", "Huỳnh Võ Thảo Nguyên", [0,5,580,310],[620,15,1070,350],[640,360,1070,645],[590,625,1065,880],[0,535,525,895],[10,315,525,525]],
  ["qcbao", "Đoàn Quốc Bảo", [15,10,545,380],[15,375,420,630],[15,625,440,875],[380,305,725,825],[670,85,1075,860],[545,545,905,895]],
  ["vv", "Võ Tường Vy", [45,10,490,300],[5,305,540,690],[20,570,585,885],[620,550,1075,890],[595,235,1080,555],[575,5,1075,235]],
  ["luca", "Phạm Ngọc Gia Hưng", [15,10,560,305],[40,300,565,640],[20,605,565,895],[635,595,1065,890],[635,305,1070,590],[595,20,1075,295]],
  ["ngoc-anh", "Đoàn Ngọc Anh", [10,5,530,305],[15,340,440,610],[25,580,480,885],[535,570,1040,898],[570,270,1080,620],[550,5,1075,245]],
  ["duong-hoang", "Dương Huy Hoàng", [10,5,615,340],[545,35,1065,405],[690,400,1060,680],[455,620,1070,865],[30,560,430,885],[60,325,550,540]],
  ["tu-tran", "La Tú Trân", [0,5,575,250],[5,260,480,595],[15,490,575,895],[590,480,1075,895],[635,260,1070,535],[480,10,1050,370]],
  ["ngoc-dang", "Nguyễn Ngọc Đang", [10,550,465,890],[25,120,320,535],[285,10,645,335],[455,360,790,850],[695,245,1070,890],[645,5,1070,240]],
  ["bao-tran", "Trần Lâm Bảo Trân", [10,5,500,250],[495,5,1070,250],[530,255,1070,515],[5,265,475,610],[5,555,745,895],[735,510,1078,890]],
  ["thao-minh", "Trần Thị Thảo Minh", [5,5,515,370],[5,455,350,898],[115,355,475,830],[460,5,865,815],[690,70,1055,800],[775,355,1072,898]],
  ["nam-phuong", "Trần Nam Phương", [0,5,545,300],[5,350,290,890],[300,440,660,880],[445,25,810,425],[785,10,1080,465],[715,465,1060,895]],
  ["do-kien", "Đỗ Trung Kiên", [15,5,500,325],[20,380,300,870],[270,340,520,700],[535,275,800,760],[770,235,1078,898],[585,20,1080,240]],
  ["thai-thanh", "Nguyễn Thái Thanh", [25,10,570,280],[5,435,275,875],[275,465,575,845],[575,335,1045,885],[705,25,1065,480],[215,240,585,450]],
  ["banh", "Nguyễn Hoàng Bảo Anh", [5,5,625,350],[20,350,500,635],[60,640,600,885],[620,585,1070,890],[575,335,1075,560],[540,20,1070,285]],
  ["gngox", "Mai Giáng Ngọc", [10,10,560,365],[565,10,1055,350],[695,350,1072,625],[575,645,1078,895],[15,630,530,895],[0,325,470,620]]
];
const STOPS = ["I am", "One Day", "Day One", "Turning Point", "Process", "Message to Day One"];
// Notes read from the photos of the real door, kept in Vietnamese. x and y are percent of the door picture.
const NOTES = [
  ["Happy life ♡", "pink", 14, 47], ["Tích cực! Tự tin! Tỏa sáng!", "lime", 48, 36], ["Hạnh phúc là đc ♥", "yellow", 66, 72],
  ["Học bổng 50%", "lime", 10, 66], ["Có nhiều bạn mới ♥", "yellow", 32, 82], ["Cảm ơn WSU", "pink", 74, 88]
];
// Photos of the exhibition, file and description
const PHOTOS = {
  1: "The folding wooden frames with ten canvases, seen from the side", 2: "A visitor reading Võ Tường Vy’s and Phạm Ngọc Gia Hưng’s canvases",
  3: "Close view of the canvases hanging from strings", 4: "A visitor with a coffee reading Nguyễn Quốc Tuấn’s canvas",
  5: "The intro canvas, with sticky notes along the wooden frame", 6: "Sticky notes covering the frames around the intro canvas",
  7: "A student sticking a note on the message door", 8: "Two event team members next to the message door full of notes", 9: "The message door filling up with notes"
};
