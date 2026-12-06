The Models Engineering Index 2.0 combines various high-quality evaluations to accurately assess language models’ engineering performance. Rather than simply passing tests or brute-forcing problems, the included evaluations measure the maintainability and quality of output for a more meaningful score.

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

| Model | Vendor | Index | Error | Scored | Tokens | Cost | Atlas | Frontier | Vibe |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| fable-5.2 | Anthropic | 51.38 | ±3.57 | 3/3 | 1.40× | 5.07× | 80.55 | 50.2 | 83.52 |
| opus-5.5 | Anthropic | 44.43 | ±3.63 | 3/3 | 2.86× | 5.48× | 77.45 | 47.3 | 78.49 |
| neon-4 | Google | 42.11 | ±3.64 | 3/3 | 0.76× | 1.39× | 72.01 | 46.2 | 80.23 |
| sonnet-5.5 | Anthropic | 38.44 | ±3.66 | 3/3 | 4.66× | 5.08× | 68.28 | 42.2 | 80.88 |
| carbon-4 | Google | 36.64 | ±3.80 | 3/3 | 0.88× | 1.65× | 71.45 | 42.6 | 75.77 |
| hydrogen-4 | Google | 35.31 | ±3.87 | 3/3 | 0.98× | 1.21× | 71.98 | 38.9 | 76.16 |
| sol-6.2 | OpenAI | 33.87 | ±3.89 | 3/3 | 0.44× | 0.52× | 60.48 | 43.8 | 79.48 |
| astra-6.2 | OpenAI | 33.40 | ±3.79 | 3/3 | 0.34× | 1.76× | 60.46 | 44.2 | 78.57 |
| terra-6.1 † | OpenAI | 25.16 | ±5.22 | 2/3 | 1.97× | 1.37× | 57.69 | – | 75.52 |
| haiku-5.5 | Anthropic | 23.44 | ±3.67 | 3/3 | 2.62× | 0.38× | 59.43 | 28.9 | 76.59 |
| ergo-1.0 † | Amazon | 20.28 | ±5.36 | 2/3 | 1.36× | 0.49× | 64.51 | – | 65.97 |
| wonder-1.0 | Meta | 17.57 | ±3.97 | 3/3 | 0.20× | 0.67× | 64.83 | 25.3 | 67.09 |
| ember-1.0 † | Meta | 10.91 | ±5.28 | 2/3 | 0.22× | 0.01× | 55.99 | – | 63.96 |
| luna-6 | OpenAI | 7.07 | ±4.27 | 3/3 | 1.36× | 0.12× | 50.80 | 22.7 | 65.31 |

## Method

1. Each benchmark score becomes a z-score: how far the model sits above or below the average model on that benchmark, in standard deviations.
2. The index is the mean of a model’s z-scores, rescaled so the typical model sits at 30 and one standard deviation across these models is 12.5 points. A model missing a benchmark is averaged over the ones it has.
3. Error starts from each benchmark’s standard error. Atlas publishes a 95% margin, which is divided by 1.96. Frontier’s comes from a binomial on its task count. Vibe’s published margin is used as is. These are converted to z-score units, combined as a root sum of squares, divided by the number of benchmarks and rescaled the same way.
4. Tokens and cost are compared on a log scale. For each benchmark, take the log of a model’s usage minus the average log across models, then average that over the benchmarks the model has and undo the log. 1× is the typical model, 2× is twice that and so on.

## Caveats

- Errors combine the benchmarks as if they were independent, so they may understate the real uncertainty.
- Scores are relative to this set of models, using fixed averages and spreads. They are not absolute units.
- Incomplete models are missing a benchmark. Their position is less certain and not strictly comparable.

## Credits

- FrontierCode: [Cognition](https://cognition.com/)
- SWE Atlas: [Scale](https://scale.com/)
- Vibe Code Bench: [Vals AI](https://www.vals.ai/home)

Made with <3 by [Aarvin Roshin](https://github.com/git-aarvin). Typeset in [Nimbus Sans L](https://open-foundry.com/fonts/nimbus-sans-l).

## License

See [LICENSE.md](LICENSE.md).
