# 🌸 I'm Yours — Interactive Blooming Flower

An interactive web experience that animates a dark burgundy flower blooming petal by petal, accompanied by floating particles and a gentle breathing motion. Built using Python image processing (**OpenCV** & **NumPy**), **Flask**, **HTML5**, **CSS3**, and **JavaScript**.

🔗 **Live Demo:** `https://<your-username>.github.io/<repository-name>/` *(Replace with your GitHub Pages link)*

---

## ✨ Features
- **Automated Layer Extraction:** Splits a single flower photograph into 6 individual petals, a stamen cluster, and a flower throat ("heart") using Voronoi segmentation and inpainting.
- **Smooth Petal-by-Petal Animation:** Orchestrates realistic blooming motion with CSS3 & JavaScript timelines.
- **Ambient Effects:** Includes subtle floating particles and gentle breathing motion on a soft cream canvas.
- **Static Export Ready:** Includes a build script to export the Flask app into a static site for free hosting on GitHub Pages.

---

## 🛠️ Tech Stack
- **Backend & Image Processing:** Python, Flask, OpenCV (`opencv-python-headless`), Pillow, NumPy
- **Frontend:** HTML5, CSS3, Vanilla JavaScript

---

## 📂 Project Structure
```text
bloom/
├── app.py                  # Flask server entry point
├── process_petals.py       # OpenCV pipeline to extract petal & stamen layers
├── build_static.py         # Exports the app to a static 'docs/' folder for GitHub Pages
├── requirements.txt        # Python dependencies
├── assets/                 # Source flower image & debug previews
├── templates/
│   └── index.html          # Main HTML template
└── static/
    ├── css/                # Styling and animations
    ├── js/                 # Animation timeline and particle effects
    └── img/petals/         # Extracted transparent PNG layers & manifest.json
```

---

## 🚀 Run Locally

1. **Clone or download the repository** and navigate to the project folder:
   ```bash
   cd bloom
   ```

2. **Install the required Python packages:**
   ```bash
   pip install -r requirements.txt
   ```
   *(On Windows, if `pip` is not recognized, use `py -m pip install -r requirements.txt`)*

3. **Start the Flask server:**
   ```bash
   python app.py
   ```

4. **Open in your browser:**
   Visit `http://127.0.0.1:5000`

---

## 🎨 Customizing the Flower Image
Pre-processed layers are already included in `static/img/petals/`. To generate layers from a new flower image:
```bash
python process_petals.py path/to/your_flower.png
```
*(Note: Stamen coordinates in `process_petals.py` are tuned for the default lily image and may need adjustment for different flower shapes).*

---

## 🌐 Deploying to GitHub Pages
Since GitHub Pages hosts static sites, export the rendered HTML and assets first:
```bash
python build_static.py
```
Upload the contents of the generated `docs/` folder (`index.html` and `static/`) to your GitHub repository and enable **GitHub Pages** from **Settings → Pages**.
