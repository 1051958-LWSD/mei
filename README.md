The Models Engineering Index 2.2 combines various high-quality evaluations to accurately assess language models’ engineering performance. Rather than simply passing tests or brute-forcing problems, the included evaluations measure the maintainability and quality of output for a more meaningful score.

## Index

Higher is better. Whiskers are one standard error.

![Index by model](https://git-aarvin.github.io/mei/out/index.svg)

## Tokens

Tokens used, relative to the typical model at 1×. Fewer is better.

![Relative token usage by model](https://git-aarvin.github.io/mei/out/tokens.svg)

## Cost

Cost to run, relative to the typical model at 1×. Lower is better.

![Relative cost by model](https://git-aarvin.github.io/mei/out/costs.svg)

## Trade-offs

Fewer tokens or lower cost sits further right, so up and to the right is best.

![Index against relative token usage](https://git-aarvin.github.io/mei/out/tokens-to-index.svg)

![Index against relative cost](https://git-aarvin.github.io/mei/out/costs-to-index.svg)

## Table

A dash means the model was not scored on that benchmark. † marks incomplete models.

| Model | Vendor | Index | Error | Scored | Tokens | Cost | Atlas | FrontierCode | FrontierSWE | Vibe |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| opus-5.6 † | Anthropic | 50.77 | ±4.94 | 2/4 | 0.32× | 1.03× | – | 57.6 | – | 80.47 |
| fable-5.2 | Anthropic | 50.27 | ±3.28 | 4/4 | 1.47× | 4.88× | 80.55 | 50.2 | 69.9 | 83.52 |
| sonnet-5.6 † | Anthropic | 49.60 | ±4.32 | 2/4 | 0.51× | 0.64× | – | 52.1 | – | 83.29 |
| astra-6.3 † | OpenAI | 45.66 | ±4.18 | 2/4 | 0.57× | 2.11× | – | 44.1 | – | 85.22 |
| opus-5.5 | Anthropic | 43.50 | ±3.51 | 4/4 | 3.01× | 3.28× | 77.45 | 47.3 | 62.3 | 78.49 |
| neon-4 | Google | 41.83 | ±3.29 | 4/4 | 0.79× | 1.53× | 72.01 | 46.2 | 62.4 | 80.23 |
| sonnet-5.5 | Anthropic | 39.06 | ±3.63 | 4/4 | 4.90× | 3.03× | 68.28 | 42.2 | 61.9 | 80.88 |
| carbon-4 | Google | 37.68 | ±2.98 | 4/4 | 0.93× | 1.48× | 71.45 | 42.6 | 61.2 | 75.77 |
| sol-6.2 † | OpenAI | 34.17 | ±3.67 | 3/4 | 0.46× | 0.52× | 60.48 | 43.8 | – | 79.48 |
| helium † | Google | 31.22 | ±4.39 | 3/4 | 0.40× | 0.43× | – | 37.0 | 55.2 | 74.88 |
| m4 † | MiniMax | 25.95 | ±5.80 | 2/4 | 1.92× | 0.67× | – | – | 38.8 | 76.43 |
| terra-6.1 † | OpenAI | 25.45 | ±4.88 | 2/4 | 1.98× | 0.79× | 57.69 | – | – | 75.52 |
| haiku-5.5 | Anthropic | 23.95 | ±3.42 | 4/4 | 2.75× | 0.38× | 59.43 | 28.9 | 43.8 | 76.59 |
| ergo-1.0 † | Amazon | 19.46 | ±4.21 | 3/4 | 1.69× | 0.70× | 64.51 | – | 31.5 | 68.51 |
| wonder-1.0 | Meta | 19.02 | ±3.75 | 4/4 | 0.21× | 0.97× | 64.83 | 25.3 | 40.2 | 67.09 |
| grok-4.7 | SpaceXSI | 17.67 | ±4.32 | 4/4 | 0.83× | 3.09× | 62.13 | 28.9 | 29.5 | 69.07 |
| k3.1-pro † | Moonshot AI | 17.21 | ±3.78 | 3/4 | 0.65× | 1.13× | 61.11 | 19.9 | – | 71.46 |
| small-2 | Thinking Machines | 13.02 | ±4.05 | 4/4 | 1.39× | 0.24× | 61.89 | 22.6 | 25.1 | 66.83 |
| ember-1.0 † | Meta | 12.19 | ±4.93 | 2/4 | 0.22× | 0.02× | 55.99 | – | – | 63.96 |
| luna-6 † | OpenAI | 8.85 | ±4.00 | 3/4 | 1.43× | 0.09× | 50.80 | 22.7 | – | 65.31 |

## Method

1. Each benchmark score becomes a z-score: how far the model sits above or below the average model on that benchmark, in standard deviations.
2. The index is the mean of a model’s z-scores, rescaled so the typical model sits at 30 and one standard deviation across these models is 12.5 points. A model missing a benchmark is averaged over the ones it has.
3. Error starts from each benchmark’s standard error. Atlas publishes a 95% margin, which is divided by 1.96. Frontier’s comes from a binomial on its task count. FrontierSWE’s published margin, half the spread between its worst and best of five runs, is used as is, falling back to a binomial on its 34 tasks where none is published. Vibe’s published margin is used as is. These are converted to z-score units, combined as a root sum of squares, divided by the number of benchmarks and rescaled the same way.
4. Tokens and cost are compared on a log scale. For each benchmark, take the log of a model’s usage minus the average log across models, then average that over the benchmarks the model has and undo the log. 1× is the typical model, 2× is twice that and so on.

## Caveats

- Errors combine the benchmarks as if they were independent, so they may understate the real uncertainty.
- Scores are relative to this set of models, using fixed averages and spreads. They are not absolute units.
- Incomplete models are missing a benchmark. Their position is less certain and not strictly comparable.

## Credits

- FrontierCode: [Cognition](https://cognition.com/)
- FrontierSWE: [Proximal](https://www.frontierswe.com/)
- SWE Atlas: [Scale](https://scale.com/)
- Vibe Code Bench: [Vals AI](https://www.vals.ai/home)

Made with <3 by [Aarvin Roshin](https://github.com/git-aarvin). Typeset in [Nimbus Sans L](https://open-foundry.com/fonts/nimbus-sans-l).

## License

See [LICENSE.md](LICENSE.md).
