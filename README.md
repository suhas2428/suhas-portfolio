# Suhas C: portfolio and three project demos

Four static sites. No build step.

| Folder | What it is |
| --- | --- |
| `/` | Portfolio: opening film in WebGL, live service demos, editing timeline, contact form |
| `/finwise/` | FinWise AI: expense tracker with a text classifier and month-end forecast, all in the browser |
| `/fraud/` | Credit card fraud detection: scikit-learn models exported to JavaScript |
| `/busx/` | BusX AI: voice-first bus booking for blind and low-vision travellers (sample timetable) |

## Run it

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080. BusX needs Chrome or Edge for the microphone.

## Put it online with GitHub Pages

Settings, Pages, Deploy from a branch, choose `gh-pages` and `/ (root)`, Save.
The site will be at https://suhas2428.github.io/suhas-portfolio/

## Retrain the fraud model

```bash
pip install numpy pandas scikit-learn
python ml/fraud.py
```

All payments are simulated. On 18,000 held-out payments with the alert line at 35, the model is 99.6% accurate, catches 88% of fraud, and 93% of its alerts are real fraud.

## Change things

- Project links: the three `<a class="pj" href="...">` lines in `index.html`
- Services, certificates, skills and contact address: `index.html` and the lists near the end of `main.js`
- Photo: `assets/suhas.webp`. The dots in the opening film are sampled from it in `assets/points.js`
