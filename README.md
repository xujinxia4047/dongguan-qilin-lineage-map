# Dongguan Qilin Dance · Transmission Lineage Map

An interactive, source-coded prototype mapping three representative Qilin Dance inheritance bases in Dongguan: **Liuwu Village (Zhangmutou)**, **Qingxi**, and **Shitanpu (Tangxia)**.

The project combines a force-directed ECharts graph with a concise reading panel, node-level source notes, and a short transmission timeline. It was built as a digital-heritage / data-visualisation portfolio project for Jinxia Xu.

![Preview of the Transmission Lineage Map](assets/preview.png)

## Live prototype

Once GitHub Pages is enabled:

- Demo: `https://xujinxia4047.github.io/dongguan-qilin-lineage-map/`
- Repository: `https://github.com/xujinxia4047/dongguan-qilin-lineage-map`

## What the graph shows

- 3 representative inheritance bases
- 7 core inheritors named in the 2026 thesis
- 3 documented training models
- 2 school teacher-training links under the 1+1+1 programme
- 1 Qilin-head craft node
- 1 collective next-generation node

## What it does not claim

This is deliberately **not** a complete family tree or a definitive register of every inheritor. The current dataset only includes relationships that are explicitly supported by the fieldwork/thesis or the Qilin-head craft source:

- base affiliation for core inheritors
- named training models
- school teacher-training links
- the Qilin-head craft practice

It does **not** invent direct master–disciple links where the source only names a core inheritor. Any future node or edge should have a citable source.

## Run locally

No build step is required. Open `index.html` in a browser, or run a tiny local server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
.
├── index.html
├── styles.css
├── app.js
├── data.js
├── assets/
│   ├── echarts.min.js
│   └── preview.png
├── SOURCES.md
├── LICENSE
└── README.md
```

## Update the data

Edit `data.js`:

1. Add a node to `nodes` with `id`, `categoryName`, `displayName`, `name`, `zh`, `base`, `role`, `description`, `evidence`, and `size`.
2. Add a link to `links` with `source`, `target`, `relation`, `kind`, and optionally a new `kind` colour in `app.js`.
3. Add a timeline entry to `timeline` if the date is documented.
4. Update `SOURCES.md` with the source that supports the new node or edge.

## Sources and evidence

See [`SOURCES.md`](SOURCES.md) for the current node/edge source notes and limitations.

Primary source:

- Jinxia Xu, 2026 undergraduate thesis on Qilin Dance inheritance bases in Dongguan (fieldwork and interviews, 2025–2026), especially Table 1.1 and section 1.3.1.
- Field-research source on Zhangmutou Qilin-head craft for the craft node.

## Publish to GitHub Pages

1. Create a new public repository on GitHub named `dongguan-qilin-lineage-map`.
2. From this folder:

```bash
git init -b main
git add .
git commit -m "Create Qilin Dance transmission lineage map prototype"
git remote add origin https://github.com/xujinxia4047/dongguan-qilin-lineage-map.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → main / root**.
4. Open `https://xujinxia4047.github.io/dongguan-qilin-lineage-map/` and verify it in an incognito window.

## Credits

Built by Jinxia Xu as a digital-heritage / data-visualisation prototype. Graph rendering uses [Apache ECharts](https://echarts.apache.org/) (Apache-2.0); a local minified copy is bundled in `assets/`.

