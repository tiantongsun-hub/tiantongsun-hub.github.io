# Tiantong Sun

[Research homepage](https://tiantongsun-hub.github.io/) · [FUSE](https://tiantongsun-hub.github.io/fuse.html) · [MATH500 note](https://tiantongsun-hub.github.io/math500.html)

Static HTML, CSS and JavaScript for GitHub Pages. All interactive examples run in the browser. The two locally hosted Lato Latin fonts are distributed under the [SIL Open Font License](Lato-LICENSE.txt).

## Worked examples

- [Same direction, triple the weight](https://tiantongsun-hub.github.io/fuse.html?x=12&y=9#demo). Drag B, use the coordinate sliders or choose one of three presets. The two-axis calculation specializes the public five-client example to orthonormal references.
- [Clean MNIST](https://tiantongsun-hub.github.io/fuse.html?dataset=1&metric=0&compare=4#results). The table shows a numerical difference only when both methods report all five seeds.
- [Eight draws at temperature 0.25](https://tiantongsun-hub.github.io/math500.html?item=25&t=0.25&rule=either&k=8#coverage). Change the grading rule to compare coverage under the archived labels and an order-insensitive check on two problems.

The address bar records the current example so that the selected comparison can be shared.

## Research materials

- The [FUSE server implementation](https://github.com/tiantongsun-hub/fuse-qffl) contains the PyTorch aggregation code, example and tests.
- The benchmark table in `fuse.html` and `fuse-results.csv` follows [Table 1 of FUSE](https://arxiv.org/pdf/2610.20264#page=6). Empty values denote unavailable results. The seed count is specific to each entry.
- The MATH500 note compares archived correctness counts under two scoring rules. It contains aggregate counts only.
- The HUST transcript is an interim record from March 2025.

## Preview

From the site directory, run `python -m http.server 8512 --bind 127.0.0.1` and open [the preview](http://127.0.0.1:8512/).

## Design references

The concise academic introduction and illustrated paper list draw on the homepages of [Michael Y. Li](https://michaelyli.github.io/), [Shengguang Wu](https://danielwusg.github.io/) and [Perry Dong](https://pd-perry.github.io/). The figures here illustrate my research. The FedPix examples come from our method diagram.
