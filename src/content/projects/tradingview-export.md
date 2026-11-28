---
title: From Python Research to TradingView
description: The last stage of my trading research pipeline at Technotankers translates the winning ensembles into Pine Script and proves the translation is exact.
category: PROJECT 03 / TRADINGVIEW DEPLOYMENT
tags: [Python, Pine Script, TradingView, Code Generation, Testing]
cover: ./tradingview-export/cover.svg
showCoverOnPage: false
coverAlt: Large terracotta number 03 and the label Signals on chart, beside candlesticks with terracotta buy and sell markers.
highlights:
  - value: "2"
    label: Pine Script strategies generated for QQQ, one per ensemble logic
  - value: 24 of 24
    label: Parity checks passed against the Python research signals
  - value: 51 of 51
    label: Structural checks passed by the two generated scripts
  - value: "0"
    label: Lines of strategy logic edited by hand
order: 6
group: finance
draft: false
repository: https://github.com/mateoormenocab/quant-research-pipeline
repositoryLabel: Python notebook on GitHub
---

## The Challenge

<div class="split">
<div>

The research ran in Python, but the team watches markets on TradingView. Rewriting each ensemble by hand in Pine Script would be slow, and one small difference, such as a different moving-average formula or a signal one bar early, would show **trades the research never tested**.

The tool needed to turn each frozen winner from Project 2 into a TradingView strategy automatically, and **prove that it computes exactly what the research computed**.

This is the last stage of the three-part pipeline: research, ensembles, export.

</div>
<div>

| Rule | How the export follows it |
| --- | --- |
| Python is the source of truth | Parameters come frozen from Project 2; nothing is re-optimised |
| Same formulas | Each indicator is rebuilt with operations Pine can express |
| Same timing | One bar of delay after combining, as in the backtest |
| Nothing hidden | Native BUY/SELL markers, no visual offsets |
| Proven before written | A script is saved only after it passes every check |

</div>
</div>

## Research & Approach

For each leaderboard winner, the tool:

1. **Translate:** Convert each member strategy into Pine Script using its frozen parameters and replicating the original indicator calculations, rather than relying on potentially different built-in functions.
2. **Combine:** Reproduce the same OR and AND logic used in Project 2.
3. **Execute:** Apply a one-bar delay so that signals generated at the close are executed on the next bar.
4. **Verify:** Check that the replicated Pine logic matches the original Python signals and executed trades, bar by bar.
5. **Export:** Check the script for Pine v6 compatibility, long-only positions, correct execution timing and no artificial offsets before generating the final file.

Each script adds a **table with the research metrics**, so anyone looking at the chart sees where the strategy came from.

![TradingView chart of QQQ on daily bars with the OR ensemble applied: blue BUY and pink SELL markers at each trade, three moving averages, and a table in the top right with the logic, members, parameters, in-sample and out-of-sample Sharpe, out-of-sample return, drawdown, trades, shadow score and sensitivity.](./tradingview-export/7_tradingview_qqq.png)

*The OR ensemble on QQQ daily bars in TradingView.*

<div class="split">
<div>

## Performance & Insights

*QQQ, daily bars, the two Project 2 leaderboard winners.*

### Finding 01

**The translation is exact.** Both scripts passed every parity check: member signals, combined signals and the 80 entries and 81 exits of the OR ensemble matched the Python research bar for bar.

### Finding 02

**The generator is reproducible.** Rebuilt from the clean pipeline, both scripts match the original research exports line for line, apart from the run label and generation date.

### Finding 03

**The chart tells the same story as the research.** On TradingView, the OR ensemble shows its trades with native markers and a table with the research metrics: an out-of-sample Sharpe of 1.44, a 9.4% max drawdown and a shadow score of 84.

</div>
<div>

| Check | OR ensemble | AND ensemble |
| --- | --- | --- |
| Member signals match Python | 3 of 3 | 2 of 2 |
| Combined signals match | Yes | Yes |
| Executed trades match | Yes | Yes |
| Single one-bar delay | Yes | Yes |
| Structural checks | 24 of 24 | 27 of 27 |

*Parity is proved on Yahoo Finance bars. TradingView uses its own price history, so its backtest numbers can differ slightly; that is a data difference, not a translation error.*

</div>
</div>

## What I'd improve next

- Compile the scripts on TradingView automatically, instead of as a manual step.
- Add alerts that send each new BUY or SELL signal to the team.
- Re-run the whole pipeline on a schedule as new data arrives, with the same checks at every stage.
