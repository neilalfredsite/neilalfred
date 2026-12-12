/* ==========================================================================
   SITE CONFIG — the only file you should need to edit day-to-day.
   Change text, links, and image paths here. The layout will never move.
   Save the file and refresh the browser to see your changes.
   ========================================================================== */

window.SITE_CONFIG = {

  // ---------------------------------------------------------------------
  // SITE META (browser tab title + search engine description)
  // ---------------------------------------------------------------------
  meta: {
    title: "Neil — Shorts & Reels Editor",
    description: "I create engaging and affordable YouTube Shorts for the health, entertainment, and gaming trivia niches.",
  },

  // ---------------------------------------------------------------------
  // PROFILE / HERO
  // ---------------------------------------------------------------------
profile: {
  name: "Neil Alfred",
  title: "Video Editor & Thumbnail Designer",
  tagline: "Creating engaging videos and eye-catching thumbnails for content creators.",
  bio: "I edit short-form and long-form videos, including Shorts, Reels, vlogs, and gaming content. My editing style includes clean cuts, zooms, memes, sound effects, and creative edits that keep viewers entertained. I also design eye-catching thumbnails to help your content stand out.",

  photo: "assets/profile/profile.svg",
  darkPhoto: "assets/profile/profile2.svg",

  favicon: "assets/profile/profile.svg",
  darkFavicon: "assets/profile/profile2.svg",

  cvFile: "assets/cv/Neil-Alfred-CV.pdf",
  location: "Philippines",
  availability: "Available now → Ready to start immediately.",
},
  // ---------------------------------------------------------------------
  // CONTACT — edit these and every button/link/icon on the site updates.
  // Leave a value empty ("") to automatically hide that contact method.
  // ---------------------------------------------------------------------
  contact: {
    email: "hi.neilalfred@gmail.com",
    // phone: "+63 917 000 0000",           // shown as text and used for tel: links
    facebook: "https://www.facebook.com/profile.php?id=61592370851884",
    discordUsername: "neilalfred_",             // shown with a one-click Copy button
    whatsappUsername: "contact.neilalfred",
    telegramUsername: "hi_neilalfred",
    // discord: "https://discord.gg/your-discord-invite", 
    // whatsapp: "https://wa.me/639170000000",       // full wa.me link with country code, no +
    // viber: "viber://chat?number=%2B639170000000", // viber deep link
    // telegram: "https://t.me/alexrivera",
  },

  // ---------------------------------------------------------------------
  // PROMO BANNER — set enabled: false to hide it without deleting content
  // ---------------------------------------------------------------------
  promo: {
    enabled: false,
    title: "Lowball Promo",
    description: "Book any package this month and get a free 30-second highlight reel, cut and delivered within 48 hours.",
    price: "Starting at ₱8,500",
    buttonText: "Claim This Offer",
    buttonLink: "#contact",
    background: {
      type: "image",       // "image" or "color"
      image: "assets/promo/promo-bg.svg",
      color: "#2F5FFF",    // used only when type is "color"
    },
  },

  // ---------------------------------------------------------------------
  // SERVICES
  // ---------------------------------------------------------------------
services: [
    {
    title: "Long-Form Video Editing",
    description: "Entertaining YouTube vlogs and gaming videos with clean cuts, zooms, funny memes, and creative effects.",
    icon: "monitor-play",
  },
  {
    title: "YouTube Shorts Editing",
    description: "Long-form footage cut down into fast, hook-first Shorts built for retention and the algorithm.",
    icon: "clapperboard",
  },
  {
    title: "Social Media Management",
    description: "Strategic brand management with post scheduling, high-engagement captions, and optimized hashtags.",
    icon: "chart-line", // Better than "music"
  },
  {
    title: "Hook & Caption Writing",
    description: "The first 2 seconds decide the scroll. I write and time hooks, text overlays, and captions to hold viewers.",
    icon: "pen-nib", // Better represents writing
  },
  {
    title: "Text-to-Speech (TTS)",
    description: "Need a voiceover? I can generate natural-sounding AI voices when a voice actor isn't available.",
    icon: "microphone-lines", // More modern than "mic"
  },
  {
    title: "Thumbnail Design",
    description: "Scroll-stopping thumbnails designed in both 16:9 (YouTube long-form) and 9:16 (Shorts/Reels) formats to maximize click-through.",
    icon: "palette",
  },
],

  // ---------------------------------------------------------------------
  // TESTIMONIALS
  // ---------------------------------------------------------------------
  testimonials: [
  {
    quote: "Neil consistently made fun and engaging gaming facts and trivia Shorts with catchy hooks, smooth pacing, and clean edits. Each video was made to keep viewers hooked and watching until the very end.",
    name: "AmaraShortTV",
    role: "Gaming Facts & Trivia Creator",
  },
  {
    quote: "Really enjoyed working together! The edits were clean, engaging, and a great fit for our fitness and healthy lifestyle content. Communication was always smooth, revisions were handled quickly, and the final videos consistently turned out great. Definitely a great experience overall!",
    name: "Med1c1ne",
    role: "Fitness & Healthy Lifestyle Creator",
  },

   {
    quote: "The Gacha Life thumbnails turned out really good! The characters looked great, the colors stood out, and each thumbnail caught your attention. He understood what we wanted and did a great job bringing our ideas to life. We were really happy with how everything turned out.",
    name: "MrBipBapp",
    role: "Gacha Life Entertainment Creator",
  },
  ],

  // ---------------------------------------------------------------------
  // PORTFOLIO PROJECTS — add as many as you like, in any order.
  // videoType: "youtube" | "vimeo" | "upload"
  //   - youtube/vimeo: paste the full watch/share URL into videoSrc
  //   - upload: put the .mp4 file path (e.g. "assets/videos/my-clip.mp4")
  // ---------------------------------------------------------------------
projects: [
{
  id: "DRVNGE-shorts1",
  title: "CH13: Rest Stop",
  thumbnail: "https://drive.google.com/thumbnail?id=1TQQA905KT9Ow6mKgBbVosAyG5ClPSMfk&sz=w1280",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/1TQQA905KT9Ow6mKgBbVosAyG5ClPSMfk/view?usp=drive_link",
  category: "Gaming",
},

{
  id: "itskukuyt-short-14",
  title: "Roblox - Animal Hospital",
  thumbnail: "https://i.ytimg.com/vi/4mzLeFYrLYU/maxresdefault.jpg",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/1CzWLrspVut_nnDqJ-vCWJlszaoOkTorF/view?usp=sharing",
  category: "Gaming",
},

{
  id: "itskukuyt-short-23",
  title: "Roblox - Verity",
  thumbnail: "https://i.ytimg.com/vi/LzX2eyuceyg/maxresdefault.jpg",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/1sEPpBA77NoSP_RdPM4J3Xw5wBENdLbVh/view?usp=sharing",
  category: "Gaming",
},
{
  id: "itskukuyt-short-10",
  title: "Roblox - The House of Creation",
  thumbnail: "https://i.ytimg.com/vi/9S4oqQVanLc/maxresdefault.jpg",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/1UR-Ir9fwxXcEInPCekWiYiWnPQ-OaahY/view?usp=sharing",
  category: "Gaming",
},

{
  id: "itskukuyt-outlast",
  title: "Outlast",
  thumbnail: "https://i.ytimg.com/vi/BpaVK4JKwMs/maxresdefault.jpg",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/1z3ERPTrXrg0KNPubNSWuiPqNpiB3cgjr/view?usp=sharing",
  category: "Gaming",
},


{
  id: "unkindlynx-short-7",
  title: "Roblox - Animal Hospital",
  thumbnail: "https://drive.google.com/thumbnail?id=1kG2VUocMNJZ9P4I6XaJs0xY4dOnKBLh2&sz=w1200",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/1kG2VUocMNJZ9P4I6XaJs0xY4dOnKBLh2/view?usp=sharing",
  category: "Gaming",
},

{
  id: "unkindlynx-short-16",
  title: "Shift At Midnight",
  thumbnail: "https://i.ytimg.com/vi/TtVmFAbyKJ8/maxresdefault.jpg",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/16NXeIjJVIxwNRQ-GyWwtVwyF2POiRXtT/view?usp=sharing",
  category: "Gaming",
},

{
  id: "med1c1ne-short-17",
  title: "Banana Benefits",
  thumbnail: "https://i.ytimg.com/vi/HIHp8kR72Xg/maxresdefault.jpg",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/1DIlTe5ByHVNZcAfb9_s2XHnVRawUOPDC/view?usp=drive_link",
  category: "Health & Fitness",
},

{
  id: "med1c1ne-short-short-12",
  title: "Saitama Workout",
  thumbnail: "https://i.ytimg.com/vi/a_vc-VDCtO4/maxresdefault.jpg",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/17jggNCbZuuzgykMLKQozpLVsp2cS2ye0/view?usp=sharing",
  category: "Health & Fitness",
},

{
  id: "med1c1ne-short-short-32",
  title: "Workout Trivia",
  thumbnail: "https://i.ytimg.com/vi/PAaBISvMYPQ/maxresdefault.jpg",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/1L7mmO54ArBt6cRszjOnENizR18HLbr4h/view?usp=sharing",
  category: "Health & Fitness",
},


{
  id: "amarashorttv_short-80",
  title: "Stardew Valley Guide",
  thumbnail: "https://drive.google.com/thumbnail?id=1r7YpGUltECdwOd82Iu3f1k7_eIy3QgFO&sz=w1200",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/1iAhx-7oBj-y4DfhhqmzrNUhouf5d7XWg/view?usp=sharing",
  category: "Gaming",
},

{
  id: "amarashorttv_short-pvz15",
  title: "PVZ Fusion Showcase",
  thumbnail: "https://i.ytimg.com/vi/McAD4OdRkek/maxresdefault.jpg",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/1XW0Dg9OrTRr7_ozY-51tB4w5KsQOLHQv/view?usp=sharing",
  category: "Gaming",
},

{
  id: "amarashorttv-short-4",
  title: "Superpower",
  thumbnail: "https://drive.google.com/thumbnail?id=1s9RbuQiiR3iVCjfvXvaRJy9RFSvY39aG&sz=w1200",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/19Ul-S38V6GNJJntJAh1K77YH-tRtbINb/view?usp=drive_link",
  category: "Entertainment",
},


{
  id: "amarashorttv-short-17",
  title: "Spongebob Trivia",
  thumbnail: "https://i.ytimg.com/vi/sesCozVmi5s/maxresdefault.jpg",
  videoType: "gdrive",
  videoSrc: "https://drive.google.com/file/d/111TddOQMDkUfPG1Z6HYoWICQEJQHo-HS/view?usp=sharing",
  category: "Entertainment",
},


],

  // ---------------------------------------------------------------------
  // THUMBNAIL SHOWCASE — separate from video projects above.
  // orientation: "16:9" (YouTube landscape) | "9:16" (Shorts/Reels)
  // Add/remove/reorder freely — the grid updates automatically and keeps
  // each image's real aspect ratio (no cropping/distortion).
  // ---------------------------------------------------------------------
  thumbnails: [


 {
  image: "assets/thumbnails/32.png",
  title: "Fleshbound",
  category: "Gaming",
  orientation: "16:9",
},


 {
  image: "assets/thumbnails/31.png",
  title: "Airport Contraband",
  category: "Gaming",
  orientation: "16:9",
},

 {
  image: "assets/thumbnails/30.png",
  title: "CH13: Rest Stop",
  category: "Gaming",
  orientation: "16:9",
},


 {
  image: "assets/thumbnails/29.png",
  title: "Meccha Chameleon",
  category: "Gaming",
  orientation: "16:9",
},

{
  image: "assets/thumbnails/28.png",
  title: "Midnight Postman",
  category: "Gaming",
  orientation: "16:9",
},

{
  image: "assets/thumbnails/27.png",
  title: "PS2 The Incredibles",
  category: "Gaming",
  orientation: "16:9",
},
    
{
  image: "assets/thumbnails/26.png",
  title: "Shift at Midnight",
  category: "Gaming",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/25.png",
  title: "Pokemon",
  category: "Gaming",
  orientation: "16:9",
},

{
  image: "assets/thumbnails/1.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/2.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/3.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/4.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/5.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/6.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/7.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/8.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/9.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/10.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/11.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/12.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/13.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/14.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/15.png",
  title: "Gacha Life Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/16.png",
  title: "Stardew Valley Channel",
  category: "Gaming",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/17.png",
  title: "Stardew Valley Channel",
  category: "Gaming",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/18.png",
  title: "Riddle Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/19.png",
  title: "Riddle Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/20.png",
  title: "Riddle Channel",
  category: "Entertainment",
  orientation: "16:9",
},
{
  image: "assets/thumbnails/21.png",
  title: "Riddle Channel",
  category: "Entertainment",
  orientation: "16:9",
},
    // {
    //   image: "assets/thumbnails/thumb-3.svg",
    //   title: "Fitness Short — Vertical Thumbnail",
    //   category: "Health",
    //   orientation: "9:16",
    // },
  ],
};