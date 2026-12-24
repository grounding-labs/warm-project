# Data change table

The latest Inscrive PDF is the sole numerical source for the page. It is Inscrive project `16747`, file `389600`, with SHA-256 `a318b29f07eec7cde608b4313b4aa47ce4f0a640510bfb1e03e5fbe9dbaeac63`.

The older column records the 12/22 PDF snapshot where the two manuscript versions differed. Rows marked unchanged confirm values that were already aligned in the website baseline.

| Metric | Older snapshot | Latest arXiv value | Paper source |
| --- | ---: | ---: | --- |
| RMBench overall | 85.6% | 86.6% | Table 2, Figure 1c |
| RMBench M(n) average | 87.0% | 87.3% | Table 2, Section 4 |
| RMBench Rearrange Blocks, WARM | 92% | 100% | Table 2 |
| RMBench Blocks Ranking Try, WARM | 99% | 100% | Table 2 |
| LIBERO overall | 99.3% | 99.3% | Table 1, Figure 1c |
| Real robot total | 63/80 | 63/80 | Figure 4c |
| Visual-R ablation total | 154/200 | 156/200 | Table 3 |
| Static-R ablation total | 157/200 | 162/200 | Table 3 |
| WARM ablation total | 168/200 | 175/200 | Table 3 |
| WARM ablation mean | 84.0% | 87.5% | Table 3 |
| WARM bank expansion | 85.0% to 87.5% | 85.0% to 87.5% | Figure 3a |
| ReCAP bank expansion | 80.5% to 73.5% | 80.5% to 73.5% | Figure 3a |
| Similar-distractor WARM success | 85.3% | 85.6% | Figure C.1a |
| Similar-distractor no-comparison success | 61.9% | 61.8% | Figure C.1a |
| Similar-distractor gap | 23.4 pp | 23.8 pp | Figure C.1a |
| Drop avoided with similar events | 19.8 pp | 20.3 pp | Figure C.1b |
| Applicable median gate, normal retrieval | 0.55 | 0.54 | Figure C.2, Table C.7 |
| Applicable median gate, random retrieval | 0.53 | 0.46 | Figure C.2, Table C.7 |
| Applicable median gate, similar retrieval | 0.51 | 0.52 | Figure C.2, Table C.7 |
| Learned utility, macro similar condition | 85.2% | 85.3% | Figure C.2, Table C.9 |
| Constant utility, macro similar condition | 74.2% | 74.0% | Figure C.2, Table C.9 |
| Learned utility gain, similar condition | 11.0 pp | 11.3 pp | Figure C.2, Table C.9 |

The page keeps the unchanged Table 4, Table 5, Table 6 and matched-cost values. The interactive charts and static figure crops now read from the latest values in `data.js` and the latest PDF renderings in `assets/images`.
