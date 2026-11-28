---
title: Combining Strategies Without Overfitting
description: The second stage of my trading research pipeline combines trend-following strategies on QQQ, checks their performance on later data and compares their timing with chance.
category: PROJECT 02 / ENSEMBLE RESEARCH
tags: [Python, vectorbt, Ensembles, Permutation Testing, Trend Following]
cover: ./ensemble-selection/cover.svg
showCoverOnPage: false
coverAlt: Large terracotta number 02 and the label Strategy ensemble, beside seven lines that converge into a single teal node.
highlights:
  - value: "364"
    label: Ensembles backtested on QQQ, 298 OR and 66 AND
  - value: "84%"
    label: Random-timing shadows beaten by the leading OR ensemble
  - value: "1.44 vs 1.39"
    label: Out-of-sample Sharpe of that ensemble vs buy & hold
  - value: −9.4% vs −22.8%
    label: Out-of-sample max drawdown, ensemble vs buy & hold
order: 5
group: finance
draft: false
repository: https://github.com/mateoormenocab/quant-research-pipeline
repositoryLabel: Python notebook on GitHub
next:
  slug: tradingview-export
  label: "Project 3: Strategy Export to TradingView"
---

## The Challenge

<div class="split">
<div class="fill">

Project 1 gave every strategy its best in-sample parameters on QQQ. No single strategy, chosen on in-sample data alone, beat buy & hold out-of-sample on a risk-adjusted basis.

The next question was **whether combining them helps**: two or three trend signals together might enter earlier, exit faster, or avoid each other's false starts.

Combining also multiplies the number of tests, and with hundreds of ensembles some will look good by chance. I wanted to see **how the timing compared with chance**.

</div>
<div class="fill">

| Setting | Value |
| --- | --- |
| Strategies combined | 12 trend-following strategies from Project 1 |
| OR ensembles | 1 to 3 members; any member can open or close a trade |
| AND ensembles | Pairs; in the market only while both members are |
| Ranking | In-sample Sharpe; top 25 per logic tested further |
| Shadow test | 50 random timings per ensemble |
| Out-of-sample gates | Sharpe ≥ 0.8, ≥ 7 trades, within ±40% of in-sample |

*Same asset, windows, costs and execution rules as Project 1.*

</div>
</div>

## Research & Approach

<div class="split">
<div>

I wanted to find out whether combining trend-following strategies could produce **better results than running them individually**. I tested two ways of combining signals: OR and AND.

The research process follows five steps:

1. **Test:** Backtest every possible combination of the 12 strategies, using their best in-sample parameters from Project 1.
2. **Rank:** Sort the ensembles by in-sample Sharpe ratio and take the top 25 from each logic for further testing.
3. **Shadow test:** For each shortlisted ensemble, compare its out-of-sample Sharpe with 50 randomly timed trade schedules. The shadow score is the percentage it beats. There is no minimum score to qualify.
4. **Validate:** Use the validation period to check which ensembles meet the quality criteria. Among those that pass, the highest in-sample Sharpe wins for each logic.
5. **Stress-test:** Move each member’s parameters by around three steps, one at a time, to see how stable the winning ensemble is.

</div>
<div>

![Histogram of the out-of-sample Sharpe ratios of 50 random-timing shadows of the TEMA OR EMA_DUAL OR STC_REGIME ensemble, spread from about 0.3 to 1.8, with the real ensemble's Sharpe of 1.44 marked to the right of most of them.](./ensemble-selection/5_shadow_test.png)

</div>
</div>

| Decision | Why |
| --- | --- |
| Use only Project 1's in-sample parameters | No ensemble member is re-tuned on new data |
| Shuffle the timing of trades, not the returns | Shuffled returns keep the same Sharpe, so that test proves nothing |
| Keep OR and AND as separate experiments | They express different ideas; there is no cross-logic winner |
| Let out-of-sample data reject, never rank | Gates remove weak ensembles; in-sample Sharpe still orders them |

<div class="split">
<div>

## Performance & Insights

*Backtests with costs on QQQ, out-of-sample March 2023 – August 2026.*

### Finding 01

**Combining strategies beat any single one in-sample.** The leading OR ensemble, TEMA OR EMA_DUAL OR STC_REGIME, reached an in-sample Sharpe of 1.38, above the best single strategy's 1.19.

### Finding 02

**Its timing beat random timing.** It outperformed 84% of its 50 shadows out-of-sample, a strong score. Of the top 25 OR ensembles, 18 passed every quality gate; of the AND pairs, only 3.

### Finding 03

**It beat buy & hold on risk-adjusted terms.** Out-of-sample its Sharpe was 1.44 against 1.39, with a 9.4% max drawdown against 22.8%. It trailed in total return, and most of its strength came in the first year (Sharpe 2.65, then 0.70 and 0.67). None of its 10 parameters was flagged HIGH in the sensitivity test.

</div>
<div>

![Growth of 1 for the TEMA OR EMA_DUAL OR STC_REGIME ensemble on QQQ against buy & hold, 2018–2026, log scale with drawdown below: the ensemble stays ahead through the 2022 decline and ends level with buy & hold, with drawdowns under 10% out-of-sample.](./ensemble-selection/6_ensemble_equity.png)

</div>
</div>

| | OR ensemble | Buy & hold |
| --- | --- | --- |
| Out-of-sample Sharpe | 1.44 | 1.39 |
| Out-of-sample max drawdown | −9.4% | −22.8% |
| Out-of-sample total return | 84% | 143% |
| In-sample Sharpe | 1.38 | 0.67 |
| Shadow score | 84 of 100 | – |

*The AND leader, TEMA AND MACD, scored 62 on the shadow test with an out-of-sample Sharpe of 0.86. The out-of-sample gates use that window to accept or reject, so it is not fully untouched.*

## What to expect in Project 3

- **Export to TradingView:** the leaderboard ensembles are translated into Pine Script, so the team can see and monitor them on TradingView.
- **Parity check:** an independent re-implementation of what the Pine code computes must reproduce the Python signals exactly, before anything is exported.
- **Python stays the source of truth:** the TradingView backtest is for viewing, not for new decisions.
