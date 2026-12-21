The Models Engineering Index 2.3 combines various high-quality evaluations to accurately assess language models’ engineering performance. Rather than simply passing tests or brute-forcing problems, the included evaluations measure the maintainability and quality of output for a more meaningful score.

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
| fable-5.2 | Anthropic | 51.35 | ±3.08 | 4/4 | 1.93× | 6.59× | 80.55 | 50.2 | 69.9 | 83.52 |
| opus-5.6 † | Anthropic | 47.20 | ±4.52 | 2/4 | 0.42× | 1.42× | – | 57.6 | – | 80.47 |
| sonnet-5.6 † | Anthropic | 47.03 | ±3.81 | 2/4 | 0.67× | 0.89× | – | 52.1 | – | 83.29 |
| astra-6.3 † | OpenAI | 44.53 | ±3.65 | 2/4 | 0.75× | 2.93× | – | 44.1 | – | 85.22 |
| neon-4 | Google | 42.90 | ±3.11 | 4/4 | 1.04× | 2.07× | 72.01 | 46.2 | 62.4 | 80.23 |
| carbon-4 | Google | 39.03 | ±2.84 | 4/4 | 1.22× | 2.00× | 71.45 | 42.6 | 61.2 | 75.77 |
| sol-6.2 † | OpenAI | 33.78 | ±3.52 | 3/4 | 0.60× | 0.70× | 60.48 | 43.8 | – | 79.48 |
| helium † | Google | 32.64 | ±4.09 | 3/4 | 0.53× | 0.59× | – | 37.0 | 55.2 | 74.88 |
| m4 † | MiniMax | 28.35 | ±5.66 | 2/4 | 2.44× | 0.85× | – | – | 38.8 | 76.43 |
| haiku-5.5 | Anthropic | 26.13 | ±3.27 | 4/4 | 3.61× | 0.51× | 59.43 | 28.9 | 43.8 | 76.59 |
| terra-6.1 † | OpenAI | 25.49 | ±5.09 | 2/4 | 2.51× | 1.01× | 57.69 | – | – | 75.52 |
| ergo-1.0 † | Amazon | 21.81 | ±4.22 | 3/4 | 2.14× | 0.89× | 64.51 | – | 31.5 | 68.51 |
| wonder-1.0 | Meta | 21.81 | ±3.60 | 4/4 | 0.28× | 1.31× | 64.83 | 25.3 | 40.2 | 67.09 |
| grok-4.7 | SpaceXSI | 20.16 | ±4.14 | 4/4 | 1.09× | 4.17× | 62.13 | 28.9 | 29.5 | 69.07 |
| k3.1-pro † | Moonshot AI | 19.62 | ±3.73 | 3/4 | 0.85× | 1.53× | 61.11 | 19.9 | – | 71.46 |
| small-2 | Thinking Machines | 16.10 | ±3.89 | 4/4 | 1.83× | 0.32× | 61.89 | 22.6 | 25.1 | 66.83 |
| ember-1.0 † | Meta | 11.93 | ±5.14 | 2/4 | 0.27× | 0.03× | 55.99 | – | – | 63.96 |
| luna-6 † | OpenAI | 10.15 | ±3.96 | 3/4 | 1.87× | 0.12× | 50.80 | 22.7 | – | 65.31 |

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
