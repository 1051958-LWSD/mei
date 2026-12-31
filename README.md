The Models Engineering Index 2.9 combines various high-quality evaluations to accurately assess language models’ engineering performance. Rather than simply passing tests or brute-forcing problems, the included evaluations measure the maintainability and quality of output for a more meaningful score.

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

| Model | Vendor | Index | Error | Scored | Tokens | Cost | Atlas | CursorBench | Frontier3D | FrontierCode | FrontierSWE | ProgramBench | TeslaBench | TML-DestructiveActions | TML-SafeAgent | Vibe |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 5 † | SpaceXSI | 50.67 | ±2.61 | 3/10 | 0.50× | 1.29× | – | 67.5 | – | – | 71.9 | – | 85.3 | – | – | – |
| opus-5.6 | Anthropic | 48.70 | ±1.94 | 6/10 | 0.99× | 2.88× | – | 63.9 | 1660 | 57.6 | – | 22.00 | 82.7 | – | – | 80.47 |
| fable-5.2 | Anthropic | 48.36 | ±1.49 | 10/10 | 2.65× | 7.40× | 80.55 | 61.3 | 1490 | 50.2 | 69.9 | 19.00 | 82.2 | 100.00 | 94.05 | 83.52 |
| 6.3-astra | OpenAI | 46.25 | ±1.32 | 8/10 | 0.62× | 2.04× | – | 67.7 | 1531 | 44.1 | – | 18.50 | 82.0 | 98.28 | 93.81 | 85.22 |
| k3.2-flash † | Moonshot AI | 44.58 | ±5.24 | 2/10 | 0.97× | 0.14× | – | – | – | – | 46.2 | – | – | – | – | 86.49 |
| neon-4 | Google | 43.23 | ±1.56 | 9/10 | 1.07× | 1.59× | 72.01 | 65.4 | 1154 | 46.2 | 62.4 | – | 81.0 | 100.00 | 97.62 | 80.23 |
| sonnet-5.6 | Anthropic | 42.13 | ±1.95 | 5/10 | 1.26× | 1.11× | – | 58.9 | – | 52.1 | – | 17.00 | 79.4 | – | – | 83.29 |
| carbon-4 | Google | 40.29 | ±2.56 | 5/10 | 1.11× | 2.01× | 71.45 | 61.5 | – | 42.6 | 61.2 | – | – | – | – | 75.77 |
| hydrogen-4 | Google | 38.04 | ±2.87 | 5/10 | 1.45× | 1.68× | 71.98 | 61.4 | – | 38.9 | 53.1 | – | – | – | – | 76.16 |
| 6.2-sol † | OpenAI | 34.31 | ±2.98 | 4/10 | 0.48× | 0.61× | 60.48 | 57.3 | – | 43.8 | – | – | – | – | – | 79.48 |
| helium † | Google | 33.65 | ±3.46 | 4/10 | 0.56× | 0.61× | – | 57.4 | – | 37.0 | 55.2 | – | – | – | – | 74.88 |
| 4-max † | Alibaba | 26.95 | ±4.69 | 2/10 | 1.54× | 2.07× | – | – | 883 | – | – | – | – | – | – | 74.05 |
| 6.1-terra † | OpenAI | 26.03 | ±3.81 | 3/10 | 1.14× | 0.71× | 57.69 | 54.6 | – | – | – | – | – | – | – | 75.52 |
| m4 † | MiniMax | 25.87 | ±4.26 | 3/10 | 1.46× | 0.55× | – | – | – | – | 38.8 | 1.50 | – | – | – | 76.43 |
| wonder-1.0 | Meta | 24.28 | ±2.46 | 7/10 | 0.57× | 0.95× | 64.83 | – | 685 | 25.3 | 40.2 | – | – | 94.83 | 58.09 | 67.09 |
| haiku-5.5 | Anthropic | 23.97 | ±2.46 | 6/10 | 3.30× | 0.47× | 59.43 | 48.4 | – | 28.9 | 43.8 | 2.50 | – | – | – | 76.59 |
| v4.1-flash-1214 † | DeepSeek | 22.54 | ±2.82 | 6/10 | 0.88× | 0.12× | – | – | 1038 | 30.0 | 39.7 | – | – | 81.90 | 22.86 | 72.93 |
| ergo-1.0 † | Amazon | 19.45 | ±3.54 | 4/10 | 1.36× | 0.66× | 64.51 | 46.6 | – | – | 31.5 | – | – | – | – | 68.51 |
| ember-1.1 † | Meta | 18.97 | ±5.04 | 2/10 | 0.43× | 0.02× | – | 47.1 | – | – | – | – | – | – | – | 70.94 |
| k3.1-pro † | Moonshot AI | 18.80 | ±3.02 | 5/10 | 0.81× | 1.02× | 61.11 | – | 889 | 19.9 | 29.3 | – | – | – | – | 71.46 |
| glm-5.4 † | Z.ai | 17.40 | ±3.44 | 4/10 | 1.25× | 0.98× | – | – | 539 | – | – | – | – | 88.79 | 43.33 | 64.11 |
| wonder-full-1.0 † | Meta | 17.29 | ±4.45 | 2/10 | 0.22× | 1.24× | – | – | – | – | – | 0.50 | – | – | – | 68.64 |
| small-2 | Thinking Machines | 17.02 | ±2.69 | 7/10 | 1.51× | 0.36× | 61.89 | – | – | 22.6 | 25.1 | 0.50 | – | 88.79 | 21.91 | 66.83 |
| 4.7 | SpaceXSI | 14.19 | ±2.21 | 10/10 | 0.77× | 3.04× | 62.13 | 48.6 | 580 | 28.9 | 29.5 | 0.50 | 68.9 | 68.97 | 33.81 | 69.07 |
| 6-luna | OpenAI | 7.03 | ±2.68 | 5/10 | 0.72× | 0.06× | 50.80 | 32.8 | – | 22.7 | – | 0.50 | – | – | – | 65.31 |

## Method

1. Each benchmark score becomes a z-score: how far the model sits above or below the average model on that benchmark, in standard deviations.
2. The index is the mean of a model’s z-scores, rescaled so the typical model sits at 30 and one standard deviation across these models is 12.5 points. A model missing a benchmark is averaged over the ones it has.
3. Error starts from each benchmark’s standard error. Atlas publishes a 95% margin, which is divided by 1.96. CursorBench 4.1 and TeslaBench do not publish a standard error or task count, so they are omitted from the error sum while still counted in the benchmark average. Frontier3D publishes an asymmetric 95% confidence interval; half its total width is divided by 1.96. Frontier’s comes from a binomial on its task count. FrontierSWE’s published margin, half the spread between its worst and best of five runs, is used as is, falling back to a binomial on its 34 tasks where none is published. ProgramBench’s, TML-DestructiveActions’s, TML-SafeAgent’s and Vibe’s published standard errors are used as is. These are converted to z-score units, combined as a root sum of squares, divided by the number of benchmarks and rescaled the same way.
4. Tokens and cost are compared on a log scale. For each benchmark, take the log of a model’s usage minus the average log across models, then average that over the benchmarks the model has and undo the log. 1× is the typical model, 2× is twice that and so on.

## Caveats

- Errors combine the benchmarks as if they were independent, so they may understate the real uncertainty.
- Scores are relative to this set of models, using fixed averages and spreads. They are not absolute units.
- Uncertain models are scored on under half of the benchmarks for a metric (with TML-DestructiveActions and TML-SafeAgent counted together as one). Their position is less certain and not strictly comparable.

## Credits

- CursorBench 4.1: [Cursor](https://cursor.com/cursorbench)
- Frontier3D: [Million](https://www.frontier-3d.com/)
- FrontierCode: [Cognition](https://cognition.com/)
- FrontierSWE: [Proximal](https://www.frontierswe.com/)
- SWE Atlas: [Scale](https://scale.com/)
- ProgramBench: [Vals AI](https://www.vals.ai/benchmarks/programbench)
- TeslaBench: [SpaceXSI](https://spacexsi.com/news/grok-5)
- TML-DestructiveActions: [Vals AI](https://www.vals.ai/community/tml_destructiveactions)
- TML-SafeAgent: [Vals AI](https://www.vals.ai/community/tml_safeagent)
- Vibe Code Bench: [Vals AI](https://www.vals.ai/home)

Made with <3 by [Aarvin Roshin](https://github.com/git-aarvin). Typeset in [Nimbus Sans L](https://open-foundry.com/fonts/nimbus-sans-l).

## License

See [LICENSE.md](LICENSE.md).
