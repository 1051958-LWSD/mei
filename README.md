The Models Engineering Index 2.4 combines various high-quality evaluations to accurately assess language models’ engineering performance. Rather than simply passing tests or brute-forcing problems, the included evaluations measure the maintainability and quality of output for a more meaningful score.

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

A dash means the model was not scored on that benchmark. † marks uncertain models.

| Model | Vendor | Index | Error | Scored | Tokens | Cost | Atlas | FrontierCode | FrontierSWE | ProgramBench | Vibe |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| fable-5.2 | Anthropic | 50.80 | ±2.66 | 5/5 | 1.83× | 6.05× | 80.55 | 50.2 | 69.9 | 19.00 | 83.52 |
| opus-5.6 | Anthropic | 48.56 | ±3.43 | 3/5 | 0.64× | 1.81× | – | 57.6 | – | 22.00 | 80.47 |
| sonnet-5.6 | Anthropic | 45.90 | ±2.93 | 3/5 | 1.07× | 1.17× | – | 52.1 | – | 17.00 | 83.29 |
| astra-6.3 | OpenAI | 44.95 | ±2.86 | 3/5 | 0.73× | 2.96× | – | 44.1 | – | 18.50 | 85.22 |
| neon-4 | Google | 43.56 | ±3.18 | 4/5 | 1.04× | 2.07× | 72.01 | 46.2 | 62.4 | – | 80.23 |
| carbon-4 | Google | 39.61 | ±2.91 | 4/5 | 1.22× | 2.00× | 71.45 | 42.6 | 61.2 | – | 75.77 |
| sol-6.2 | OpenAI | 34.23 | ±3.61 | 3/5 | 0.60× | 0.70× | 60.48 | 43.8 | – | – | 79.48 |
| helium | Google | 33.06 | ±4.19 | 3/5 | 0.53× | 0.59× | – | 37.0 | 55.2 | – | 74.88 |
| terra-6.1 † | OpenAI | 25.75 | ±5.21 | 2/5 | 2.51× | 1.01× | 57.69 | – | – | – | 75.52 |
| v4.1-flash-1214 † | DeepSeek | 25.37 | ±5.86 | 2/5 | 2.06× | 0.15× | – | – | 39.7 | – | 72.93 |
| m4 † | MiniMax | 25.25 | ±3.89 | 3/5 | 1.48× | 0.56× | – | – | 38.8 | 1.50 | 76.43 |
| haiku-5.5 | Anthropic | 25.11 | ±2.70 | 5/5 | 3.61× | 0.53× | 59.43 | 28.9 | 43.8 | 2.50 | 76.59 |
| ember-1.1 † | Meta | 22.16 | ±9.11 | 1/5 | 0.40× | 0.01× | – | – | – | – | 70.94 |
| ergo-1.0 † | Amazon | 21.98 | ±4.32 | 3/5 | 2.14× | 0.89× | 64.51 | – | 31.5 | – | 68.51 |
| wonder-1.0 | Meta | 21.98 | ±3.68 | 4/5 | 0.28× | 1.31× | 64.83 | 25.3 | 40.2 | – | 67.09 |
| 4.7 | SpaceXSI | 19.61 | ±3.40 | 5/5 | 0.77× | 4.19× | 62.13 | 28.9 | 29.5 | 0.50 | 69.07 |
| k3.1-pro | Moonshot AI | 18.45 | ±3.40 | 4/5 | 0.85× | 1.53× | 61.11 | 19.9 | 29.3 | – | 71.46 |
| wonder-full-1.0 † | Meta | 17.08 | ±4.02 | 2/5 | 0.23× | 1.26× | – | – | – | 0.50 | 68.64 |
| small-2 | Thinking Machines | 16.29 | ±3.19 | 5/5 | 2.53× | 0.39× | 61.89 | 22.6 | 25.1 | 0.50 | 66.83 |
| luna-6 | OpenAI | 11.76 | ±3.04 | 4/5 | 0.77× | 0.07× | 50.80 | 22.7 | – | 0.50 | 65.31 |

## Method

1. Each benchmark score becomes a z-score: how far the model sits above or below the average model on that benchmark, in standard deviations.
2. The index is the mean of a model’s z-scores, rescaled so the typical model sits at 30 and one standard deviation across these models is 12.5 points. A model missing a benchmark is averaged over the ones it has.
3. Error starts from each benchmark’s standard error. Atlas publishes a 95% margin, which is divided by 1.96. Frontier’s comes from a binomial on its task count. FrontierSWE’s published margin, half the spread between its worst and best of five runs, is used as is, falling back to a binomial on its 34 tasks where none is published. ProgramBench’s and Vibe’s published standard errors are used as is. These are converted to z-score units, combined as a root sum of squares, divided by the number of benchmarks and rescaled the same way.
4. Tokens and cost are compared on a log scale. For each benchmark, take the log of a model’s usage minus the average log across models, then average that over the benchmarks the model has and undo the log. 1× is the typical model, 2× is twice that and so on.

## Caveats

- Errors combine the benchmarks as if they were independent, so they may understate the real uncertainty.
- Scores are relative to this set of models, using fixed averages and spreads. They are not absolute units.
- Uncertain models are scored on under half of the benchmarks for a metric. Their position is less certain and not strictly comparable.

## Credits

- FrontierCode: [Cognition](https://cognition.com/)
- FrontierSWE: [Proximal](https://www.frontierswe.com/)
- SWE Atlas: [Scale](https://scale.com/)
- ProgramBench: [Vals AI](https://www.vals.ai/benchmarks/programbench)
- Vibe Code Bench: [Vals AI](https://www.vals.ai/home)

Made with <3 by [Aarvin Roshin](https://github.com/git-aarvin). Typeset in [Nimbus Sans L](https://open-foundry.com/fonts/nimbus-sans-l).

## License

See [LICENSE.md](LICENSE.md).
