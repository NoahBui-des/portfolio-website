/* ============================================================
   EDIT HERE — change text, images and projects in this block only.
   Images: put a file path or URL in the "src" fields (e.g. "images/poster.jpg").
   Project items: "Caption|aspect ratio|image path". Ratio and path are optional.
   ============================================================ */
const SITE = {
  email: "berryjamjam.forwork@gmail.com",
  phone: "+84 971 561 565",
  heroCharacter: "",         // optional cut-out of your cartoon character for the header
  resumeImage: "resume/cv-2026.png", // path to your A4 CV image, e.g. "images/cv.jpg"
  resumeDownload: "https://drive.google.com/file/d/15vFIN538WxIGW1tIdO3b2lgN_dWmy6s9/view?usp=sharing" // your CV as a PDF; the CV picture opens it
};

// Project builder: id, title, date/subtitle, items, extra fields
const P = (id, title, date, items, x = {}) => Object.assign({
  id, title, date, items, cover: "",
  about: "", mood: "", typeface: "", elements: "",
  palette: ["#e9437f", "#fbf75a", "#3373f7", "#55ad35"]
}, x);

const CATS = [
 { id:"social", pct:30, work:"Board Game illustrations", tag:"Board Games", tx:"#e8a800", color:"#fbf75a", ink:"#1b1b1b", name:"Engaging & Social",
   intro:"I love talking, connecting, and playing around with people. And nothing does this better than playing board games together. Thus, I am working on board game projects with my mates — those who are not only interested in playing board games but also in creating high-quality and engaging games for the community.",
   projects:[
    P("game-than-trung","Death Curse: Midnight Vigil","A board game inspired by Vietnamese horror folk stories",["Main board (big)|4/3","Sub board|4/3","Cards|1/1","Tokens & markers|1/1","Rulebook|3/4","Cultural reference 1 (real photo)|4/3","Cultural reference 2 (real photo)|4/3","Cultural reference 3 (real photo)|4/3"],{cover:"than-trung/cover.webp", coverRatio:"20/13", coverWide:1.9, coverShape:"polygon(.4% .6%,35% 0,68% .8%,100% 0,99.5% 34%,100% 67%,99.6% 100%,66% 99.3%,32% 100%,0 99.4%,.5% 65%,0 32%)", page:"than-trung/index.html",
       about:"Game components: cards, tokens, markers, 1 big main board, 1 sub board and 1 rulebook. The reference slots at the end are for real images of Vietnamese culture that inspired the game."}),
    P("game-co-loa","Cổ Loa - The Turning Citadel","A board game inspired by the legend of King An Dương Vương, Mị Châu, and Trọng Thủy",["Rotating main board — 4 concentric round tiles|1/1","Sub board|4/3","Cards|1/1","Mica mini standees (~4 cm)|1/1","Tokens|1/1","Rulebook|3/4"],{cover:"co-loa/cover.webp", coverRatio:"20/13", coverWide:1.9, coverShape:"polygon(.4% .6%,35% 0,68% .8%,100% 0,99.5% 34%,100% 67%,99.6% 100%,66% 99.3%,32% 100%,0 99.4%,.5% 65%,0 32%)", page:"co-loa/index.html"}),
    P("game-xuyen-viet","Check-in Vietnam","A souvenir you can play",["Card back|3/4","Card set 1|4/3","Card set 2|4/3","Box|1/1"],{cover:"xuyen-viet/cover-checkin.webp", coverRatio:"20/13", coverWide:1.9, coverShape:"polygon(.4% .6%,35% 0,68% .8%,100% 0,99.5% 34%,100% 67%,99.6% 100%,66% 99.3%,32% 100%,0 99.4%,.5% 65%,0 32%)", page:"xuyen-viet/index.html"})
   ]},
 { id:"human", pct:45, work:"Stage Visuals, Campaigns & Events", tag:"Campaigns & Events", tx:"#ee7030", color:"#ee7030", ink:"#fff", name:"Human-centered, playful & dynamic",
   intro:"Working at a thriving international university, I always planned and executed my work with a human-centered approach, delivering dynamic and playful visuals that capture the diverse and creative energy of an international campus.",
   projects:[
    P("newbies-night-2026","Newbies’ Night 2026 - WSU House Party","Western Sydney University · Stage Visuals",["3D stage LED — set 1|16/9","3D stage LED — set 2|16/9","3D stage LED — set 3|16/9","More LED scenes (10+)|16/9"],
      {cover:"newbies-night-2026/cover.webp", coverRatio:"20/13", coverWide:1.9, coverShape:"polygon(.4% .6%,34% 0,67% .8%,100% 0,99.4% 34%,100% 66%,99.5% 100%,66% 99.3%,32% 100%,0 99.4%,.6% 65%,0 32%)", page:"newbies-night-2026/index.html"}),
    P("exhibition-2026","Welcome Week 2026 - Every One Day Starts With Day One","Western Sydney University · Mini Exhibition",["Exhibition canvas — 20 A2 canvases, 20 students’ journeys|4/3","Exhibition view|4/3"],
      {cover:"exhibition-2026/img/intro.avif", coverRatio:"6/5", coverWide:1.5, coverShape:"polygon(.5% 0,34% .8%,67% 0,100% .6%,99.3% 34%,100% 67%,99.5% 99.4%,66% 100%,33% 99.2%,0 100%,.7% 65%,0 32%)", page:"exhibition-2026/index.html"}),
    P("celebrate-mes","Women's Day 2025 - Celebrate MEs","Western Sydney University · A Hybrid Campaign",["Key Visual poster|3/4","Exhibition canvas — 13 A2 canvases, 13 women on campus|4/3","Photo backdrop|4/3","Interactive drawing corner|4/3","A4 leaflet around campus|3/4"],
      {cover:"celebrate-mes/img/kv.webp", coverRatio:"6/5", coverWide:1.5, coverShape:"polygon(0 .7%,36% 0,69% .9%,100% .2%,99.4% 35%,100% 68%,99.3% 100%,64% 99.2%,31% 100%,.6% 99.4%,0 66%,.7% 32%)", page:"celebrate-mes/index.html"}),
    P("welcome-newbies-25","Welcome Newbies 2025","Western Sydney University · An Online Email Campaign",["Key Visual poster|3/4","Email designs|3/4","Email designs|3/4"],
      {cover:"welcome-newbies/img/kv.avif", coverRatio:"4/5", coverShape:"polygon(0 .8%,34% 0,68% 1%,100% .2%,99.3% 36%,100% 70%,99.2% 100%,62% 99.2%,30% 100%,.7% 99.3%,0 64%,.8% 30%)", page:"welcome-newbies/index.html"}),
    P("welcome-week-2025","Welcome Week 2025 – PIECE","Western Sydney University · A Welcome Campaign",["Key Visual poster|3/4","Photo backdrop (4×5 m)|5/4","A6 notebook leaflet|3/4","Email designs|3/4"],
      {about:"Newbie Passport: a playful checklist of the PIECE theme that turns Welcome Week into an adventure across different “towns”.", typeface:"Chunky display type + typewriter body", palette:["#9b1f3f","#e9437f","#fbf75a","#cdbfe8"],
       cover:"piece/cover.webp", coverRatio:"4/5", coverShape:"polygon(.6% .3%,40% .9%,71% 0,99.6% .7%,100% 33%,99.2% 66%,100% 99.4%,66% 100%,33% 99.2%,0 100%,.8% 62%,0 30%)", page:"piece/index.html"}),
    P("khen-thuong-2025","Collaborators Excellence Awards 2025","Western Sydney University · An Awards Ceremony",["Key Visual poster|3/4","Social posts|1/1","OOH LED|16/9","Merchandise|4/3"],
      {cover:"excellence-awards/img/kv.webp", coverRatio:"4/5", coverShape:"polygon(.5% 0,37% .8%,70% .1%,100% .7%,99.3% 34%,100% 67%,99.4% 99.5%,65% 100%,32% 99.3%,0 100%,.8% 65%,0 31%)", page:"excellence-awards/index.html"}),
    P("hxnh25","Hội Xuân Nguyễn Huệ 2025","Nguyễn Huệ High School, HCMC · A Highschool Music Show",["Key Visual poster|3/4","Social posts|1/1","Lanyard|3/4"],{about:"Another student project I used to work on: the Hội Xuân Nguyễn Huệ 2025 minishow for Nguyen Hue High School in Ho Chi Minh City.",
       cover:"hxnh25/img/key-visual.avif", coverRatio:"4/5", coverShape:"polygon(.4% .6%,35% 0,67% .8%,100% 0,99.2% 32%,100% 65%,99.5% 100%,68% 99.3%,34% 100%,0 99.4%,.7% 67%,0 33%)", page:"hxnh25/index.html"})
   ]},
 { id:"emotional", pct:15, work:"Photo and Video production", tag:"Photo & Video", tx:"#3373f7", color:"#3373f7", ink:"#fff", name:"Emotional & contemplative",
   intro:"Besides my colorful self, I sometimes take time to dive into a world full of emotions and contemplation, reflected through the “Photo Story” and “Video” projects below. One invites me to ponder how we, as humans, cannot help but love and long to be loved; the other gently reminds me of how profound the smallest things can be.",
   projects:[
    P("photo-story","Photo Story","A Story about Love and Loss",["Photo 1|4/5","Photo 2|4/5","Photo 3|4/5","Photo 4|4/5","Photo 5|4/5","The story (text)|4/5"],
      {cover:"love-story/img/cover.avif", coverRatio:"32/25", coverWide:1.6, coverShape:"polygon(.4% .6%,35% 0,68% .8%,100% 0,99.3% 33%,100% 66%,99.4% 100%,67% 99.3%,33% 100%,0 99.4%,.7% 66%,0 32%)", page:"love-story/index.html"}),
    P("video-story","Video Story","A 5-minute video highlighting a cultural gem of Vietnam",["Video / poster frame|16/9","Still 1|16/9","Still 2|16/9","Still 3|16/9"],
      {cover:"video-story/img/cover.avif", coverRatio:"16/9", coverWide:2.2, coverShape:"polygon(.3% .5%,35% 0,68% .8%,100% 0,99.5% 34%,100% 67%,99.6% 100%,66% 99.3%,32% 100%,0 99.4%,.5% 65%,0 32%)", page:"video-story/index.html"})
   ]},
 { id:"messy", pct:10, work:"Experimental", tag:"Experimental", tx:"#55ad35", color:"#55ad35", ink:"#fff", name:"Lộn xộn (messy) & experimental",
   intro:"Lastly, welcome to my messy, experimental gallery — a small corner where I play around with my creativity, featuring designs crafted with love and born to be gifted to my dearest ones.",
   projects:[
    P("merch-store","Merch that I designed","Merch designed for university events and as gifts for friends",["Lanyard NBN24|3/4","Bandana NBN25|1/1","Mary — Bandana|1/1","Mary — lịch sổ còng|4/3","Mary — Bộ xếp hình|1/1","Mary — Sticker|1/1","Mary — Ốp|1/1","Blind borse|1/1"],
      {cover:"merch-store/cover.webp", coverRatio:"6/5", coverWide:1.5, coverShape:"polygon(0 .7%,36% 0,69% .9%,100% .2%,99.4% 35%,100% 68%,99.3% 100%,64% 99.2%,31% 100%,.6% 99.4%,0 66%,.7% 32%)", page:"merch-store/index.html"}),
    P("my-room","My Art Space","Personal 3D Project · Made with Blender",["Final render|16/9","Detail 1|1/1","Detail 2|1/1"],
      {cover:"my-room/cover.webp", coverRatio:"20/13", coverWide:1.9, coverShape:"polygon(.4% .6%,35% 0,68% .8%,100% 0,99.5% 34%,100% 67%,99.6% 100%,66% 99.3%,32% 100%,0 99.4%,.5% 65%,0 32%)", page:"my-room/index.html"}),
    P("flower-on-field","Thriving","Personal 3D Project · Made with Blender and Feather 3D",["Final render|16/9","Detail 1|1/1","Detail 2|1/1"],
      {cover:"flower-on-field/poster.avif", coverRatio:"16/9", coverWide:2.2, coverShape:"polygon(0 .6%,34% 0,67% .8%,100% .2%,99.4% 33%,100% 66%,99.5% 100%,65% 99.3%,33% 100%,.5% 99.4%,0 67%,.5% 33%)", page:"flower-on-field/index.html"}),
    P("running-thru-laptop","Running","Personal 3D Project · Made with Blender and Feather 3D",["Final render|16/9","Detail 1|1/1","Detail 2|1/1"],
      {cover:"running-thru-laptop/img/desk.webp", coverRatio:"16/9", coverWide:2.2, coverShape:"polygon(0 .6%,33% 0,66% .8%,100% .2%,99.5% 35%,100% 66%,99.5% 100%,65% 99.3%,31% 100%,.4% 99.4%,0 67%,.5% 33%)", page:"running-thru-laptop/index.html"})
   ]}
];
// A project with its own finished page: add page:"folder/index.html" to its P(...) line. cover, coverRatio and coverShape set its poster on the homepage; coverWide makes a landscape poster wider, so it stands as tall as the others.
// Pictures for the Welcome Week scroll-down page. They start with crops of your design; to use sharper originals,
// put a file path here, e.g. ww_poster: "images/poster.png". Keys:
// ww_poster, ww_ph1, ww_ph2, ww_scene, ww_pp_grp, ww_spread, ww_reg, ww_em_a, ww_em_b, ww_em_c
const PAGE_IMAGES = {};
/* ===================== END OF EDIT BLOCK ===================== */
