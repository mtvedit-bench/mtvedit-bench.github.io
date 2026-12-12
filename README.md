# MTVEdit-Bench

Project page for **MTVEdit-Bench: Benchmarking Editability and Audio-Visual Quality in Multi-Turn Video Editing** by Lovart Research.

[Project page](https://mtvedit-bench.github.io/)

## Local preview

Serve the repository root with a local HTTP server. No build step is required. Enable HTTP byte-range support for video seeking. Paper and figure links point to the published site.

## Explore the examples

Each model starts from the same source (turn 0) and applies subsequent instructions to its own previous output. Choose an example by name, switch turns with the thumbnails or arrow keys, and use the speaker controls to listen to one track at a time. Use the 2 × 2 view for larger frames or split view to compare MTVEdit with another model or the reference. The URL records the example, turn, view, and selected split-view comparison (`baseline=source`, `h3`, or `pika`). Older split links default to H3–Pika.

- [Lettering](https://mtvedit-bench.github.io/?case=normal-bench-000124) shows the ten-turn loop from Figure 4.
- [Wooden animals](https://mtvedit-bench.github.io/?case=normal-h3-000196&turn=5&view=split&baseline=h3) compares MiniMax-H3 and MTVEdit on a forward chain.
- [Rabbit](https://mtvedit-bench.github.io/?case=keep-h3-000113&view=split) shows the fixed Keep instruction.

In all six examples under **Local edits**, all three models passed the local edit check at every turn. We selected the five Keep examples for high MTVEdit fidelity to the decoded turn-0 reference. These examples illustrate individual trajectories. The interactive plots report the full evaluation groups in the paper.

## Browse the benchmark

[Explore all seven chain types](https://mtvedit-bench.github.io/#chains) with a source video and the original turn instructions from [MTVEdit-Bench](https://huggingface.co/datasets/lovartai/MTVEdit-Bench). Each `<Picture 1>` opens the reference for that particular turn. The [local loop](https://mtvedit-bench.github.io/?chain=000124#chains) also links to the three models’ ten-turn outputs.

## Read the results

[Table 1](https://mtvedit-bench.github.io/#benchmark-comparison) groups image and video editing benchmarks. The [Results](https://mtvedit-bench.github.io/#results) benchmark selector updates the plots and both tables together. The default view plots ten turns on MTVEdit-Bench-H3.

[Summary statistics](https://mtvedit-bench.github.io/#summary-statistics) reports editing performance, final-turn quality, and changes from turn 1 for three models (Table 3). The [jointly successful chains](https://mtvedit-bench.github.io/#joint-success) comparison reports mean quality changes for chains where both H3–Pika and MTVEdit passed every edit (Table 4).

Both tables show five- and ten-turn results for the selected benchmark. A blue marker identifies the chain length selected for the plots. Key findings follow the selected benchmark and chain length. The turn slider and mobile metric picker affect only the plots. Keep shows findings and a ten-turn fidelity summary relative to turn 0.

## Files

- `index.html` contains the text, resource links, and a placeholder for the BibTeX entry.
- `assets/cases.js` lists the original instructions, example IDs, and pre-export Keep scores. Each directory under `assets/media/` contains a reference clip, ten MP4 outputs per model, and stills. Video and stereo audio streams are copied without re-encoding.
- `assets/chains.js` and `assets/benchmark/` contain the seven dataset examples. The browser copies use H.264 at the original 1080p and 24 fps, with all source frames, the original stereo AAC stream, and unmodified reference PNGs. They are for viewing only.
- `assets/results.js` provides the per-turn means, all-turn success rates, and jointly successful subsets for Figures 5 and 6 and Tables 3 and 4. `assets/charts.js` renders them.
- `assets/site.js` handles synchronized playback. The gallery loads the current reference and the three outputs for the selected turn.
- `assets/MTVEdit-Bench.pdf` is the report. `assets/images/` contains the paper figures and project artwork. The Inter license accompanies the font under `assets/fonts/`.
