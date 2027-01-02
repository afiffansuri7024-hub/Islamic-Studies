# Islamic Studies Grade 9 — Interactive Notes

Interactive Grade 9 Islamic Studies revision portal prepared by **Tr Afif Fansuri**, featuring 9 complete topics with individual colour themes, active recall mode (*Key points only*), flashcards, interactive quizzes, progress tracking, light/dark mode, and downloadable PDF notes.

## Topics Included
1. **Chapter 3** — The Qur'an – The Unique Book
2. **Chapter 9** — Hadeeth Two — Speaking Good
3. **Chapter 12** — Hadeeth Five — The Signs of Hypocrisy
4. **Chapter 13** — Prerequisites for Salaah
5. **Chapter 14** — The Format of the Prophet's Salaah
6. **Chapter 15** — Sawm or Siyaam (Fasting)
7. **Fiqh** — Hajj and Umrah
8. **Fiqh** — Marriage in Islam (Al-Nikah)
9. **Overview** — Overview of Madhhabs in Islam

## Project Structure
```
├── index.html          # Main entry point
├── style.css           # Styling, themes, dark mode & print layout
├── data.js             # Structured notes data for all 9 topics
├── app.js              # Interactive logic (flashcards, quiz, recall mode, progress)
├── pdfs/               # Printable PDF notes for each topic
│   ├── Grade9-quran-notes.pdf
│   ├── Grade9-speech-notes.pdf
│   ├── Grade9-hypocrisy-notes.pdf
│   ├── Grade9-prereq-notes.pdf
│   ├── Grade9-salaah-notes.pdf
│   ├── Grade9-sawm-notes.pdf
│   ├── Grade9-hajj-notes.pdf
│   ├── Grade9-marriage-notes.pdf
│   └── Grade9-madhhab-notes.pdf
└── README.md
```

## How to Publish on GitHub Pages
1. Create a new **Public** repository on GitHub (e.g., `grade9-islamic-studies`).
2. Upload all files and the `pdfs/` folder directly to the root of your repository.
3. Go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes and open your live link at:
   `https://<username>.github.io/<repository-name>/`
