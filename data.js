'use strict';

/*
 * Page data transcribed from the WARM arXiv project 16747 source archive.
 * Keep numerical claims here so the visual sections cannot drift apart.
 */
window.WARM_PAPER = Object.freeze({
  source: Object.freeze({
    project: 'Inscrive #16747',
    file: '389600',
    archive: 'WARM_arxiv (2).pdf',
    published: 'December 2026',
    pdfSha256: 'a318b29f07eec7cde608b4313b4aa47ce4f0a640510bfb1e03e5fbe9dbaeac63'
  }),
  authors: Object.freeze([
    Object.freeze({ name: 'Wenzhan Li', aff: [1, 2], equal: true, lead: true }),
    Object.freeze({ name: 'Haomin Zuo', aff: [1], equal: true }),
    Object.freeze({ name: 'Zijie Zheng', aff: [3] }),
    Object.freeze({ name: 'Zijian Liang', aff: [3, 4] }),
    Object.freeze({ name: 'Zhanhong Tan', aff: [4] }),
    Object.freeze({ name: 'Yujie Chen', aff: [5] }),
    Object.freeze({ name: 'Ruimao Zhang', aff: [1] }),
    Object.freeze({ name: 'Yulan Guo', aff: [1], corresponding: true })
  ]),
  affiliations: Object.freeze({
    1: 'Sun Yat-sen University',
    2: 'Shenzhen Loop Area Institute',
    3: 'Yuling Technology',
    4: 'Tsinghua University',
    5: 'ETH Zurich'
  }),
  benchmarks: Object.freeze({
    real: Object.freeze({
      name: 'Real robot', value: 63, unit: '/80', note: '4 tasks · 20 trials each', scale: 80,
      title: 'Remembering where and when',
      body: 'Across four physical tasks, WARM completed 63 of 80 trials. It reached 15/20 on Return to Plate and Same-Order Retrieval, where an earlier pickup or placement order determines the next correct action.',
      columns: ['Banana to Box', 'Duck to Box', 'Return to Plate', 'Same-Order Retrieval'],
      rows: [
        ['WARM', 63, 17, 16, 15, 15],
        ['π₀.₅', 44, 14, 13, 8, 9],
        ['Fast-WAM', 40, 13, 12, 7, 8]
      ],
      source: 'Figure 4c, Figure 1c, Appendix D'
    }),
    rmbench: Object.freeze({
      name: 'RMBench', value: 86.6, unit: '%', note: '9 tasks · 900 rollouts', scale: 100,
      title: 'Using more than one observation',
      body: 'WARM averages 86.6% across nine RMBench tasks. The four tasks requiring several past observations average 87.3%, compared with 81.5% for MemoryWAM. Battery Try contributes the largest task-level gap, 65% versus 41%.',
      columns: ['Observe and Pick Up', 'Rearrange Blocks', 'Put Back Block', 'Swap Blocks', 'Swap T', 'Battery Try', 'Blocks Ranking Try', 'Cover Blocks', 'Press Button'],
      rows: [
        ['WARM', 86.6, 33, 100, 100, 100, 97, 65, 100, 96, 88],
        ['MemoryWAM', 83.0, 27, 100, 100, 100, 94, 41, 100, 98, 87],
        ['DIM-WAM', 69.8, 13, 99, 98, 96, 97, 48, 87, 56, 34],
        ['EventVLA (VA)', 67.8, 21, 96, 95, 96, 87, 35, 81, 97, 3],
        ['HiMem-WAM', 26.3, 28, 33, 32, 38, 27, 28, 24, 19, 8],
        ['Fast-WAM', 5.9, 0, 0, 0, 0, 7, 20, 26, 0, 0],
        ['π₀.₅', 10.4, 9, 13, 11, 24, 15, 16, 6, 0, 0],
        ['WLA-0', null, null, null, null, null, null, 45, 23, 84, 74]
      ],
      source: 'Table 2, Figure 1c'
    }),
    libero: Object.freeze({
      name: 'LIBERO', value: 99.3, unit: '%', note: '40 tasks · 2,000 rollouts', scale: 100,
      title: 'One policy across four suites',
      body: 'WARM reaches 99.3% mean success across 40 LIBERO tasks and at least 98.8% in every suite, including LIBERO-Long.',
      columns: ['Spatial', 'Object', 'Goal', 'Long'],
      rows: [
        ['WARM', 99.3, 99.2, 100.0, 99.2, 98.8],
        ['WLA-0', 98.6, 99.0, 100.0, 97.8, 97.6],
        ['LingBot-VA', 98.5, 98.5, 99.6, 97.2, 98.5],
        ['HiMem-WAM', 97.7, 98.2, 99.8, 98.4, 94.5],
        ['Motus', 97.7, 96.8, 99.8, 96.6, 97.6],
        ['Fast-WAM', 97.6, 98.2, 100.0, 97.0, 95.2],
        ['π₀.₅', 96.9, 98.8, 98.2, 98.0, 92.4],
        ['π₀', 94.1, 96.8, 98.8, 95.8, 85.2]
      ],
      source: 'Table 1, Figure 1c'
    })
  }),
  ablation: Object.freeze({
    columns: ['PBB', 'RB', 'PB', 'BT', 'Mean'],
    rows: [
      ['Visual-R', 94, 88, 78, 52, 78.0],
      ['Static-R', 96, 90, 82, 56, 81.0],
      ['WARM', 100, 98, 86, 66, 87.5]
    ],
    source: 'Table 3'
  }),
  bank: Object.freeze({
    expansion: Object.freeze({
      columns: ['Base bank', 'Expanded bank', 'Change'],
      rows: [['ReCAP', '161/200', '147/200', '−7.0 pp'], ['WARM', '170/200', '175/200', '+2.5 pp']],
      source: 'Figure 3a, Table B.2'
    }),
    skillRemoval: Object.freeze({
      columns: ['Task', 'Skill', 'WARM', 'Static-R', 'Closed-I', 'WARM − Static-R', 'WARM − Closed-I'],
      rows: [
        ['PB', 'Present', '43/50', '41/50', '33/50', '+4 pp', '+20 pp'],
        ['PB', 'Absent', '68/100', '57/100', '65/100', '+11 pp', '+3 pp'],
        ['BT', 'Present', '33/50', '28/50', '23/50', '+10 pp', '+20 pp'],
        ['BT', 'Absent', '46/100', '37/100', '45/100', '+9 pp', '+1 pp']
      ],
      source: 'Figure 3b, Table B.4'
    })
  }),
  diagnostics: Object.freeze({
    selection: Object.freeze({
      columns: ['PBB', 'PB', 'BT', 'Macro'],
      rows: [
        ['Uniform random', '17.72 / 29.29', '15.67 / 35.62', '13.30 / 33.66', '15.56 / 32.86'],
        ['Historical compatibility', '19.50 / 32.23', '17.50 / 39.77', '15.00 / 37.97', '17.33 / 36.66'],
        ['Predicted compatibility', '23.00 / 38.02', '20.50 / 46.59', '16.50 / 41.77', '20.00 / 42.13'],
        ['Rank + b', '26.50 / 43.80', '23.00 / 52.27', '20.00 / 50.63', '23.17 / 48.90'],
        ['Full selector', '32.00 / 52.89', '28.50 / 64.77', '23.50 / 59.49', '28.00 / 59.05']
      ],
      source: 'Table C.5'
    }),
    gateQuality: Object.freeze({
      columns: ['Condition', 'Applicable median', 'Inapplicable median', 'Applicable rejected', 'Inapplicable rejected'],
      rows: [
        ['Normal', '0.54 [0.26, 0.72]', '0.03 [0.00, 0.15]', '5.5%', '36.4%'],
        ['Random', '0.46 [0.27, 0.64]', '0.00 [0.00, 0.14]', '5.0%', '45.8%'],
        ['Similar', '0.52 [0.33, 0.64]', '0.00 [0.00, 0.09]', '8.3%', '50.5%']
      ],
      source: 'Tables C.7 and C.9'
    }),
    utility: Object.freeze({
      columns: ['Task · Utility', 'Normal', 'Random', 'Similar', 'Similar drop'],
      rows: [
        ['PBB · Learned', '99.3 ± 0.6', '94.3 ± 2.1', '89.0 ± 2.6', '10.3 ± 2.5'],
        ['PBB · Constant', '99.0 ± 1.0', '89.7 ± 2.3', '78.3 ± 3.1', '20.7 ± 2.1'],
        ['PB · Learned', '92.3 ± 2.1', '86.3 ± 2.5', '81.7 ± 2.1', '10.7 ± 2.1'],
        ['PB · Constant', '91.3 ± 2.5', '81.7 ± 3.1', '69.7 ± 2.9', '21.7 ± 1.2'],
        ['Macro · Learned', '95.8 ± 1.2', '90.3 ± 2.1', '85.3 ± 2.0', '10.5 ± 1.3'],
        ['Macro · Constant', '95.2 ± 1.8', '85.7 ± 2.1', '74.0 ± 2.8', '21.2 ± 1.0']
      ],
      source: 'Figure C.2, Table C.9'
    }),
    cost: Object.freeze({
      columns: ['Method', 'Median (ms)', 'p95 (ms)', 'Allocated (GiB)'],
      rows: [['Fast-WAM release', '366.3', '381.8', '23.31'], ['Pooled', '476.5', '501.1', '23.61'], ['Full / WARM', '473.4', '500.3', '23.62']],
      source: 'Appendix C Tables recorded_cost and matched_recorded_cost'
    })
  })
});
