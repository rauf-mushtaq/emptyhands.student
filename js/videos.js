// Karate videos for students: kihon, the syllabus kata performed by Hirokazu Kanazawa Sensei
// (Shotokan, SKIF), and kumite. Shown on the Karate videos page; the group marked home is also a row
// on Home. Each one opens on YouTube (the phone's YouTube app or browser), so nothing from YouTube
// loads inside the app. id: the YouTube video id; t: start this many seconds in; jp: the name in
// Japanese, for the card.
import { STUDENT_URL } from './config.js';

const KANAZAWA = 'Hirokazu Kanazawa Sensei, Shotokan (SKIF)';
export const VIDEO_GROUPS = [
  {
    title: 'Kihon',
    by: 'Hirokazu Kanazawa Soke',
    videos: [
      { name: 'Kihon Master Class', jp: '基本', id: 'iIszWiOD9_s' },
    ],
  },
  {
    title: 'Essential Syllabus Kata from Red to Black Belt',
    by: KANAZAWA,
    home: true,
    videos: [
      { name: 'Heian Shodan', jp: '平安初段', id: 'lZyI9mtk924' },
      { name: 'Heian Nidan', jp: '平安二段', id: '_ZPODff5Vew' },
      { name: 'Heian Sandan', jp: '平安三段', id: '28T1JbwbjuE' },
      { name: 'Heian Yondan', jp: '平安四段', id: 'qxw4Guoogu0' },
      { name: 'Heian Godan', jp: '平安五段', id: 'dkCHEv5y51A' },
      { name: 'Tekki Shodan', jp: '鉄騎初段', id: 'Cx0Qwnxq0q4' },
      { name: 'Bassai-Dai', jp: '抜塞大', id: 'EryYYUXvojw' },
      { name: 'Kanku-Dai', jp: '観空大', id: '2rrBRdMmYyA' },
    ],
  },
  {
    title: 'Essential Syllabus Kata for 2nd Dan Black Belt',
    by: KANAZAWA,
    videos: [
      { name: 'Enpi', jp: '燕飛', id: 'vsOt9sMtgeA' },
      { name: 'Bassai-Sho', jp: '抜塞小', id: 'ki17srZIQHI', t: 31 },
      { name: 'Kanku-Sho', jp: '観空小', id: 'WOFf0xWEoUM' },
      { name: 'Jiin', jp: '慈陰', id: 'HzRfPqm6Ycc', t: 35 },
      { name: 'Jion', jp: '慈恩', id: 'cQdAZ94OkNA' },
      { name: 'Jitte', jp: '十手', id: 'XivYh0vSMCQ' },
    ],
  },
  {
    title: 'Kumite',
    videos: [
      { name: 'Gohon Kumite', jp: '五本組手', id: '93LJZc-PcPQ' },
      { name: 'Sanbon Kumite', jp: '三本組手', id: '6GBmwnQDyec' },
      { name: 'Kihon Ippon Kumite', jp: '基本一本組手', id: 'L0wu2Xo87Qg' },
      { name: 'Jiyu Ippon Kumite', jp: '自由一本組手', id: 'izcMJpd8XFQ' },
    ],
  },
];
export const videoUrl = v => `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}${v.t ? `&t=${v.t}s` : ''}`;

// Videos and their cover pictures that play inside the app. The phone apps don't carry these files
// (mobile/build.mjs leaves them out to keep the apps small), so there they stream from the live app.
export const mediaUrl = path => (window.Capacitor ? STUDENT_URL : '') + path;

// Yudansha: clips from our students' black belt gradings, played inside the app (files in assets/video).
// Karate students only: the Yudansha tile on Home and the Yudansha page.
export const YUDANSHA_VIDEOS = [
  { name: 'Leila', grading: 'Nidan grading', jp: '二段', length: '30 s',
    file: 'assets/video/yudansha-leila-nidan.mp4', poster: 'assets/img/yudansha/yudansha-leila-nidan.jpg' },
  { name: 'Rauf', grading: 'Shodan grading', jp: '初段', length: '30 s',
    file: 'assets/video/yudansha-rauf-shodan.mp4', poster: 'assets/img/yudansha/yudansha-rauf-shodan.jpg' },
  { name: 'Dhillon', grading: 'Nidan grading', jp: '二段', length: '30 s',
    file: 'assets/video/yudansha-dhillon-nidan.mp4', poster: 'assets/img/yudansha/yudansha-dhillon-nidan.jpg' },
];

// Tai Chi videos for Tai Chi students, played inside the app (files in assets/video). Shown on the Tai Chi
// videos page and as a row on Home for students in the Tai Chi class.
export const TAICHI_VIDEOS = [
  {
    name: 'MDA Foundation Form', jp: '太極拳', file: 'assets/video/mda-foundation-form.mp4', poster: 'assets/img/taichi/mda-foundation-form.jpg',
    length: '3 min 8 s', style: 'Yang style · MDA',
    about: 'The whole Foundation Form from start to finish, drawn from a recording of the form. Follow along at your own pace: the gold trails show the path of the hands, and the red trace follows the Dantian, the centre of the body.',
  },
];
