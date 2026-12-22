# תזונה כחלק מהטיפול

Hebrew courseware for doctors, built with React and Vite.

## Run it on your computer

```
npm install
npm run dev
```

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/screens` | One file for each part of the courseware |
| `src/data` | The texts, questions and answers. Change wording here |
| `src/assets/art` | The pictures from Figma |
| `src/components` | Shared pieces such as buttons, the top bar and pop-ups |
| `src/css` | Colors, fonts and styles |

## The font

The Yarden font is licensed, so it must never be added to this public repository.

- On your computer: put `yarden-regular.woff2` in `public/fonts/`. Git ignores that folder.
- On the published site: the `YARDEN_FONT_BASE64` secret in the repository settings holds the font, and the publish step adds it.

Without the font, everything still works with a regular font.
