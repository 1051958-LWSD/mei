The Models Engineering Index 2.5 combines various high-quality evaluations to accurately assess language models’ engineering performance. Rather than simply passing tests or brute-forcing problems, the included evaluations measure the maintainability and quality of output for a more meaningful score.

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

| Model | Vendor | Index | Error | Scored | Tokens | Cost | Atlas | CursorBench | FrontierCode | FrontierSWE | ProgramBench | Vibe |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| fable-5.2 | Anthropic | 51.07 | ±2.39 | 6/6 | 2.33× | 6.87× | 80.55 | 61.3 | 50.2 | 69.9 | 19.00 | 83.52 |
| opus-5.6 | Anthropic | 49.25 | ±2.81 | 4/6 | 0.91× | 2.38× | – | 63.9 | 57.6 | – | 22.00 | 80.47 |
| astra-6.3 | OpenAI | 48.19 | ±2.31 | 4/6 | 0.66× | 3.17× | – | 67.7 | 44.1 | – | 18.50 | 85.22 |
| neon-4 | Google | 45.66 | ±2.74 | 5/6 | 1.10× | 2.25× | 72.01 | 65.4 | 46.2 | 62.4 | – | 80.23 |
| sonnet-5.6 | Anthropic | 45.37 | ±2.38 | 4/6 | 1.23× | 1.37× | – | 58.9 | 52.1 | – | 17.00 | 83.29 |
| carbon-4 | Google | 40.97 | ±2.52 | 5/6 | 1.15× | 2.09× | 71.45 | 61.5 | 42.6 | 61.2 | – | 75.77 |
| sol-6.2 | OpenAI | 34.84 | ±2.94 | 4/6 | 0.50× | 0.64× | 60.48 | 57.3 | 43.8 | – | – | 79.48 |
| helium | Google | 34.57 | ±3.43 | 4/6 | 0.58× | 0.63× | – | 57.4 | 37.0 | 55.2 | – | 74.88 |
| terra-6.1 | OpenAI | 27.23 | ±3.84 | 3/6 | 1.17× | 0.78× | 57.69 | 54.6 | – | – | – | 75.52 |
| m4 † | MiniMax | 26.94 | ±4.29 | 3/6 | 1.49× | 0.57× | – | – | – | 38.8 | 1.50 | 76.43 |
| v4.1-flash-1214 † | DeepSeek | 26.63 | ±6.48 | 2/6 | 2.10× | 0.17× | – | – | – | 39.7 | – | 72.93 |
| haiku-5.5 | Anthropic | 25.16 | ±2.42 | 6/6 | 3.42× | 0.48× | 59.43 | 48.4 | 28.9 | 43.8 | 2.50 | 76.59 |
| wonder-1.0 | Meta | 22.17 | ±3.99 | 4/6 | 0.28× | 1.27× | 64.83 | – | 25.3 | 40.2 | – | 67.09 |
| ergo-1.0 | Amazon | 20.93 | ±3.55 | 4/6 | 1.40× | 0.72× | 64.51 | 46.6 | – | 31.5 | – | 68.51 |
| 4.7 | SpaceXSI | 20.13 | ±3.07 | 6/6 | 0.78× | 3.91× | 62.13 | 48.6 | 28.9 | 29.5 | 0.50 | 69.07 |
| ember-1.1 † | Meta | 20.06 | ±5.17 | 2/6 | 0.45× | 0.02× | – | 47.1 | – | – | – | 70.94 |
| k3.1-pro | Moonshot AI | 18.67 | ±3.71 | 4/6 | 0.86× | 1.47× | 61.11 | – | 19.9 | 29.3 | – | 71.46 |
| wonder-full-1.0 † | Meta | 17.38 | ±4.56 | 2/6 | 0.23× | 1.28× | – | – | – | – | 0.50 | 68.64 |
| small-2 | Thinking Machines | 16.48 | ±3.45 | 5/6 | 2.54× | 0.37× | 61.89 | – | 22.6 | 25.1 | 0.50 | 66.83 |
| luna-6 | OpenAI | 8.29 | ±2.68 | 5/6 | 0.74× | 0.06× | 50.80 | 32.8 | 22.7 | – | 0.50 | 65.31 |

## Method

1. Each benchmark score becomes a z-score: how far the model sits above or below the average model on that benchmark, in standard deviations.
2. The index is the mean of a model’s z-scores, rescaled so the typical model sits at 30 and one standard deviation across these models is 12.5 points. A model missing a benchmark is averaged over the ones it has.
3. Error starts from each benchmark’s standard error. Atlas publishes a 95% margin, which is divided by 1.96. CursorBench 4.1 does not publish a standard error or task count, so it is omitted from the error sum while still counted in the benchmark average. Frontier’s comes from a binomial on its task count. FrontierSWE’s published margin, half the spread between its worst and best of five runs, is used as is, falling back to a binomial on its 34 tasks where none is published. ProgramBench’s and Vibe’s published standard errors are used as is. These are converted to z-score units, combined as a root sum of squares, divided by the number of benchmarks and rescaled the same way.
4. Tokens and cost are compared on a log scale. For each benchmark, take the log of a model’s usage minus the average log across models, then average that over the benchmarks the model has and undo the log. 1× is the typical model, 2× is twice that and so on.

## Caveats

- Errors combine the benchmarks as if they were independent, so they may understate the real uncertainty.
- Scores are relative to this set of models, using fixed averages and spreads. They are not absolute units.
- Uncertain models are scored on under half of the benchmarks for a metric. Their position is less certain and not strictly comparable.

## Credits

- CursorBench 4.1: [Cursor](https://cursor.com/cursorbench)
- FrontierCode: [Cognition](https://cognition.com/)
- FrontierSWE: [Proximal](https://www.frontierswe.com/)
- SWE Atlas: [Scale](https://scale.com/)
- ProgramBench: [Vals AI](https://www.vals.ai/benchmarks/programbench)
- Vibe Code Bench: [Vals AI](https://www.vals.ai/home)

Made with <3 by [Aarvin Roshin](https://github.com/git-aarvin). Typeset in [Nimbus Sans L](https://open-foundry.com/fonts/nimbus-sans-l).

## License

See [LICENSE.md](LICENSE.md).
