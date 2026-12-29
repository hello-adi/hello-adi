# hello-adi.xyz

Personal site for [Aditya](https://hello-adi.xyz) — Space Jam / GeoCities vibes, projects, and digital nostalgia.

Static HTML/CSS/JS on GitHub Pages. No build step.

## Local preview

Use a small static server so `data/projects.json` can load (browsers block `fetch` on `file://`):

```bash
cd hello-adi-main
python3 -m http.server 8080
```

Open http://localhost:8080

## How to add a project

1. Add an image under `images/` (or reuse an existing GIF).
2. Append an object to `data/projects.json`:

```json
{
  "id": "my-new-thing",
  "title": "My New Thing",
  "blurb": "One or two sentences.",
  "image": "images/your-image.gif",
  "imageAlt": "Short description of the image",
  "tags": ["fun", "app"],
  "status": "wip",
  "links": [
    { "label": "GitHub", "url": "https://github.com/hello-adi/…" }
  ]
}
```

**Tags** used by filters: `fun`, `extension`, `app`, `data`, `design`, `cli`, `web`  
**Status:** `live` | `wip` | `prototype`

3. Deploy (push to the Pages branch). No other files required.

## Structure

```
css/          shared tokens, page styles, slim Win95 chrome
js/           audio, hero easter egg, projects renderer
data/         projects.json
images/       GIFs & art
files/        resume, audio
projects/     self-contained project sites (e.g. BR2049)
```

## Pages

| Page | Path |
|------|------|
| Home (orbit) | `index.html` |
| Projects | `projects.html` |
| About | `about.html` |
| Why / Someday | `someday.html` |
| Site map | `sitemap.html` |
| Ideas | `ideas.html` |
| Random (DVD) | `random.html` |

## Contact

- Email: aditya.net09@gmail.com
- GitHub: [hello-adi](https://github.com/hello-adi)
- LinkedIn: [aditya-l](https://www.linkedin.com/in/aditya-l/)
