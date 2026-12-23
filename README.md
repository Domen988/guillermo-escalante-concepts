# Guillermo Escalante: website

Static website in English and Slovenian, with one page (and one link) for each branch of his work.

- `source/build.py`: all texts, captions, photo groups and photo credits. Change them there, then run `python3 source/build.py` (needs Pillow). It writes every `index.html`.
- `assets/site.css`, `assets/site.js`: look and behaviour
- `assets/comment.js`: comment mode for feedback. Add `?comment` to any address to open it.
- `concepts.html`: the three concepts from stage 1 (`neuron.html`, `epic.html`, `suitcase.html`)

Before launch: remove the `robots` tag from `source/build.py`, remove `assets/comment.js` and its script tag, delete the concepts, and set the final address in `BASE`.

Artworks and texts © Guillermo Escalante. Photos © their photographers.
