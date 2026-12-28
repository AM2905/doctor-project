export const GOALS = [
  { title: "שירותי התזונה בצה״ל", text: "הכרות עם השירותים הקליניים והגורמים המטפלים", art: "brush-blue", at: [223.5, 264, 185, 178] },
  { title: "מתי להפנות?", text: "מהם הקריטריונים לייעוץ תזונתי", art: "brush-red", at: [43.7, 273.5, 184.5, 165] },
  { title: "תהליך ההפניה", text: "איך מפנים מטופל ואיך קובעים תור", art: "brush-green", at: [226.7, 437, 184, 162] },
  { title: "הערכה ראשונית", text: "אילו שאלות חשוב לשאול במפגש הרפואי", art: "brush-yellow", at: [43.7, 438.5, 184, 163] },
  { title: "דגלים אדומים", text: "אילו ממצאים מחייבים פעולה מיידית", art: "brush-pink", at: [226.3, 599.3, 186.5, 192] },
  { title: "איש הקשר שלכם", text: "למי תוכלו לפנות לייעוץ מקצועי ולשאלות", art: "brush-purple", at: [40.3, 599.3, 186.5, 192] },
];

export const PLASTERS = [
  { text: "עצירות", color: "#b3dfcd", ring: "#84c7ab", icon: "icon-intestine", y: 308 },
  { text: "מחלות מטבוליות", color: "#ffd59b", ring: "#dca55a", icon: "icon-drop", y: 400 },
  { text: "חשד להפרעת אכילה", color: "#b1defa", ring: "#4a9acc", icon: "icon-head", y: 492 },
  { text: "עודף משקל", color: "#b3c2f2", ring: "#677dc5", icon: "icon-scale", y: 584 },
  { text: "אנמיה וחסרים תזונתיים", color: "#b3e5f2", ring: "#61b3c8", icon: "icon-tube", y: 676 },
];

export const POPULATIONS = [
  { text: "אלרגיות למזון", art: "person-allergy", label: [270, 468, 136, 40], labelArt: "label-wide" },
  { text: "חולי צליאק", art: "person-celiac", label: [38, 472, 116, 40], labelArt: "label-medium" },
  { text: "חרדים", art: "person-haredi", label: [172, 623, 92, 40], labelArt: "label-narrow" },
  { text: "טבעונים", art: "person-vegan", label: [304, 746, 92, 40], labelArt: "label-narrow" },
  { text: "לוחמות", art: "person-fighter", label: [38, 746, 116, 40], labelArt: "label-medium" },
];

export const KNOWLEDGE = [
  { title: "טיפול קליני", text: "השמנה, סכרת, מחלות מערכת העיכול, חסרים תזונתיים, הפרעות אכילה, הריון וניתוחים בריאטריים" },
  { title: "תזונה וכשירות מבצעית", text: "פיזולוגיה של מאמץ ותזונת לוחמים בשגרה ובלחימה" },
  { title: "מענה תזונתי", text: "תזונה מוסדית במטבחי הבסיסים ומענה לטבעונים, חולי צליאק, אלרגיים, חרדים ולוחמות" },
];

export const COATS = [
  { title: "רפואה מונעת לכלל המשרתים", text: "קידום בריאות ביחידות, איסוף נתונים אפידמיולוגיים - שקילה בקליטה ובביקור רפואי, ווידוא מענה הזנה מיטבי לכלל האוכולוסיות", y: 175 },
  { title: "אחריות קלינית", text: "התייחסות להרגלי אכילה ולמצב התזונתי במהלך המפגש הרפואי\nזיהוי בעיות תזונתיות והפניה לתזונאי/ת", y: 502 },
];

export const DUTIES = [
  { title: "מעקב רפואי", text: "לבצע מעקב בהתאם להוראות ענף הרפואה", y: 460, height: 120 },
  { title: "הכרות עם הזכויות", text: "לוודא שהמשרת מכיר את הזכויות שלו בתחום ההזנה", y: 590, height: 120 },
  { title: "תיאום מול הלוגיסטיקה", text: "לגבי מענה ההזנה הנדרש במצבים מיוחדים ובמהלך תהליכי בירור רפואי", y: 720, height: 144 },
];

export const APPLE_SLICES = [
  "מדידת משקל, bmi ואחוזי שומן",
  "הגדרת יעדים לאורח חיים בריא ומאוזן",
  "בניית תוכנית תזונתית המותאמת למצב הרפואי ולתנאי השירות",
  "מעקב קבוע ורציף ומסגרת תומכת",
  "כתובת לשאלות והתייעצות מקצועית של הרופא המטפל",
];

// The files are in public/guidelines. A document without a `link` is shown as
// "coming soon" until it gets one.
const FOLDER = `${import.meta.env.BASE_URL}guidelines/`;
export const GUIDELINES = [
  { title: "הנחיות לטיפול בלוחמות", link: `${FOLDER}fighters-iron.pdf` },
  { title: "הנחיות לאוכלוסיה טבעונית", link: `${FOLDER}vegan.docx` },
  { title: "הנחיות לטיפול בהפרעות אכילה" },
  { title: "הנחיות לטיפול בחיילים עם צליאק" },
];
