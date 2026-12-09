// ============================================================
//  EDIT ONLY THIS FILE. Everything on the site comes from here.
// ============================================================

export const profile = {
  name: "Ronak Sharma",
  role: "UGC Creator",
  tagline: "I make content people",
  taglineHand: "actually watch.", // shows in yellow handwriting
  bio: "30M+ views generated. Scroll-stopping UGC for brands that want real attention, not just polished ads.",
  photo: "https://res.cloudinary.com/rbdpzww9/image/upload/v1796798188/CACBF107-5073-4837-9357-D18CC1B87044.png",
  handle: "@techwithronak65",
  instagram: "https://instagram.com/techwithronak65",
  email: "workwithronakk@gmail.com",
};

export const stats = [
  { value: "30M+", label: "Views" },
  { value: "20+", label: "Brands" },
  { value: "500+", label: "Videos" },
];

// NEW BRAND? Paste one line in this list. Order here = order on the site.
// logo: optional. Put the image in /public (e.g. "/logos/brand.png") or use a URL.
//       With no logo, a letter tile is shown.
export const experience = [
  // The first 12 show by default; the rest sit behind "Show all".
  // So put the names you most want seen first.
  { brand: "Picsart", category: "AI & SaaS", logo: "" },
  { brand: "OpusClip", category: "AI & SaaS", logo: "" },
  { brand: "Astra AI", category: "Study apps", logo: "" },
  { brand: "Tarko AI", category: "Study apps", logo: "" },
  { brand: "PURE", category: "Lifestyle", logo: "" },
  { brand: "Culture Circle", category: "Lifestyle", logo: "" },
  { brand: "Viral Fission", category: "Lifestyle", logo: "" },
  { brand: "Kismo", category: "Lifestyle", logo: "" },
  { brand: "Parakeet AI", category: "AI & SaaS", logo: "" },
  { brand: "LockedInAI", category: "AI & SaaS", logo: "" },
  { brand: "Univest", category: "AI & SaaS", logo: "" },
  { brand: "RoboApply", category: "AI & SaaS", logo: "" },
  { brand: "Darwinity", category: "Study apps", logo: "" },
  { brand: "Lytmus", category: "Study apps", logo: "" },
  { brand: "ProLearn", category: "Study apps", logo: "" },
  { brand: "Yope", category: "Lifestyle", logo: "" },
  { brand: "Bump", category: "Lifestyle", logo: "" },
  { brand: "Kixy", category: "AI & SaaS", logo: "" },
  { brand: "Hullawave", category: "AI & SaaS", logo: "" },
  { brand: "Kerfclip", category: "AI & SaaS", logo: "" },
  { brand: "Octupie", category: "AI & SaaS", logo: "" },
  { brand: "Octuedit", category: "AI & SaaS", logo: "" },
];

// ---- VIDEOS ----------------------------------------------------
// ADD A NEW VIDEO: copy the text after "public_id=" from the Cloudinary link you have,
// and paste it inside cld("..."). One new line per video, e.g.
//   https://player.cloudinary.com/embed/?cloud_name=rbdpzww9&public_id=ABC-123
//   ->   { id: 14, ...cld("ABC-123") },
// (A direct link works too: paste what comes after /upload/ without the .mp4)
const CLD = "https://res.cloudinary.com/rbdpzww9/video/upload/";
const cld = (path) => ({
  src: `${CLD}q_auto,w_720/${path}.mp4`, // compressed, loads fast
  fallback: `${CLD}${path}.mp4`, // plain link, used automatically if the first one fails
  poster: `${CLD}so_0,w_480,q_auto/${path}.jpg`,
});

// Videos show in this order. The site shows only the videos, no captions.
export const videos = [
  { id: 1, ...cld("CEBC990A-3EFB-4831-BCBA-728B1F2822C9") },
  { id: 2, ...cld("7E681143-3055-4409-876F-95B7BBAE0627") },
  { id: 3, ...cld("7F67E7DB-77B4-4849-8F35-52ABB02159CB") },
  { id: 4, ...cld("57A492D5-F8F6-45DF-BA04-D0D62BBB6BDE") },
  { id: 5, ...cld("6639002D-1D82-4BF8-84F7-A6EFB3785AE2") },
];

export const services = [
  {
    title: "Talking Head",
    desc: "Face-to-camera videos that build trust and explain your product fast.",
  },
  {
    title: "Text Style",
    desc: "Punchy text-on-screen videos with a result, trendy, quick and converting.",
  },
  {
    title: "Reaction",
    desc: "Genuine reactions and first impressions that feel real, not scripted.",
  },
  {
    title: "Demo and Features",
    desc: "Show the product in use, step by step, with a clear hook and CTA.",
  },
];


const shot = (url) => ({
  thumb: url.replace("/upload/", "/upload/w_300,q_auto,f_auto/"),
  full: url.replace("/upload/", "/upload/w_1000,q_auto,f_auto/"),
});

export const proof = [
  shot("https://res.cloudinary.com/rbdpzww9/image/upload/v1796799360/IMG_2197.jpg"),
  shot("https://res.cloudinary.com/rbdpzww9/image/upload/v1796799361/IMG_2199.jpg"),
  shot("https://res.cloudinary.com/rbdpzww9/image/upload/v1796799361/IMG_2200.jpg"),
  shot("https://res.cloudinary.com/rbdpzww9/image/upload/v1796799361/IMG_2201.jpg"),
  shot("https://res.cloudinary.com/rbdpzww9/image/upload/v1796799361/IMG_2201.jpg"),
];