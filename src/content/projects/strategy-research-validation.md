---
title: Finding the Best Trend-Following Strategy
description: A QQQ demo of the research tool I built at Technotankers to compare 14 technical strategies and test their performance on later data.
category: PROJECT 01 / STRATEGY RESEARCH
tags: [Python, vectorbt, TA-Lib, Grid Search, Trend Following]
cover: ./strategy-research-validation/cover.svg
showCoverOnPage: false
coverAlt: Large terracotta number 01 and the label Parameter search, beside a grid of teal squares that brighten toward one outlined setting.
highlights:
  - value: "14"
    label: Technical strategies in the library, 13 of them trend-following
  - value: "5,209"
    label: Parameter sets backtested on QQQ in this example
  - value: "67"
    label: Assets covered by the original research tool
  - value: "8"
    label: Economic metrics per backtest, from return and drawdown to profit factor
order: 4
group: finance
draft: false
repository: https://github.com/mateoormenocab/quant-research-pipeline
repositoryLabel: Python notebook on GitHub
next:
  slug: ensemble-selection
  label: "Project 2: Ensemble Selection with Shadow Tests"
---

<p class="case-note">I refactored the original research code for recruiters. This version follows QQQ through all three stages, from the first backtest to the TradingView export.</p>

## The Challenge

<div class="split">
<div class="fill">

At Technotankers, I support trading decisions across stocks, ETFs and crypto. I wanted to follow the logic of a systematic CTA fund: **which trend-following strategy works best for each asset, and with which parameters?**

Testing one indicator and one setting at a time was slow and made it easy to overfit. I built a research tool that **tests every strategy across a full grid of parameters**, ranks them, and checks their performance on unseen data.

This is Project 1 of a three-part pipeline. Project 2 combines the strategies into ensembles, and Project 3 exports them to TradingView.

</div>
<div class="fill">

| Setting | Value |
| --- | --- |
| Assets | QQQ (Nasdaq-100 ETF) for this demo |
| Timeframe | Daily bars |
| Start date | January 1, 2018, the same for every asset |
| Split | First 60% to choose, last 40% to check |
| Costs | 0.05% fee + 0.05% slippage per trade |
| Execution | Signal at the close, trade at the next bar |
| Positions | Long or flat, no leverage |

*The configuration cell shows the strategies and settings used for QQQ.*

</div>
</div>

## Research & Approach

<div class="split">
<div>

Following the CTA approach, I focused on trend-following, with **13 of the 14 strategies** built around that idea (see chart for the full list). I built the research tool in Python, using vectorbt to test thousands of parameter combinations and TA-Lib to calculate the indicators.

The research process follows four steps:

1. **Test:** Run every parameter combination on in-sample data, from a single configuration for fixed rules to 4,880 combinations for TEMA.
2. **Rank:** Sort the results by Sharpe ratio while tracking returns, drawdown, Sortino, trade count, win rate and profit factor.
3. **Validate:** Take the five best configurations and see how they perform on unseen data.
4. **Stress-test:** Check whether the best out-of-sample candidate holds up when its parameters change slightly. If moving a parameter one step changes its in-sample Sharpe by more than 40%, the result is flagged as fragile.

I chose **daily bars** to reduce market noise and give trends more time to develop. Starting in 2018 also meant testing across very different market conditions, including the 2020 COVID crash and the 2022 bear market.

</div>
<div>

![Bar chart of the best in-sample Sharpe ratio of each of the 14 strategies on QQQ, next to its out-of-sample Sharpe: TEMA leads in-sample at 1.19, while SMA200_REGIME and STC_REGIME have the highest out-of-sample Sharpe, at 1.45 and 1.40.](./strategy-research-validation/2_strategies_QQQ.png)

</div>
</div>

| Decision | Why |
| --- | --- |
| Rank by Sharpe ratio, not total return | Rewards return per unit of risk, so one lucky run does not win |
| Require at least 2 trades a year | A setting that barely trades cannot be judged |
| Carry the top 5 to the out-of-sample check | Shows whether the ranking holds on new data |
| Test sensitivity around the chosen parameters | A setting that breaks one step away is luck, not a signal |
| Pass every strategy's in-sample best to Project 2 | Later results help assess each strategy; the parameters passed on stay fixed |

<div class="split">
<div>

## Performance & Insights

*Backtests with costs on QQQ, 2018–2026.*

### Finding 01

**The in-sample leader held up.** TEMA(4,143,106) returned 134% in-sample with a 17.8% max drawdown, against 87% and 35.1% for buy & hold. Out-of-sample its top 5 stayed between 1.00 and 1.16 Sharpe. The sensitivity test centred on the strongest of those five out-of-sample: across 77 neighbouring settings, the worst change was −33%.

### Finding 02

**The sensitivity test caught a fragile result.** STC_REGIME had the second-best out-of-sample Sharpe (1.40), but one step in a single parameter cut its in-sample Sharpe by 72%. It was flagged HIGH, so its out-of-sample score is not taken at face value.

### Finding 03

**A simple trend rule did best on new data.** Shown as an example chosen after seeing the out-of-sample results, SMA200_REGIME beat buy & hold on risk-adjusted terms: a Sharpe of 1.45 vs 1.39, with a 13.6% max drawdown against 22.8%. It was also stable: with a 180 or 220-day average instead of 200, its Sharpe changed by 7% at most.

</div>
<div>

![Line charts of TEMA's in-sample and out-of-sample Sharpe on QQQ as each of its three moving-average periods moves alone around the tested setting: both stay roughly between 1.0 and 1.2 near the chosen values.](./strategy-research-validation/4_sensitivity.png)

![Growth of 1 for SMA200_REGIME(200) on QQQ against buy & hold, 2018–2026, log scale with drawdown below: the strategy stays in cash through most of the 2022 decline and tracks buy & hold with shallower drawdowns out-of-sample.](./strategy-research-validation/3_equity_QQQ.png)

</div>
</div>

| Out-of-sample, Mar 2023 – Aug 2026 | SMA200_REGIME | Buy & hold |
| --- | --- | --- |
| Total return | 123% | 143% |
| Annual return | 26.2% | 29.5% |
| Max drawdown | −13.6% | −22.8% |
| Sharpe ratio | 1.45 | 1.39 |
| Sortino ratio | 2.12 | 2.07 |

*SMA200_REGIME traded only 4 times out-of-sample, so its trade statistics rest on few trades.*

## What to expect in Project 2

- **Ensembles:** the in-sample best of each trend-following strategy is combined, in groups of up to three where any one can open or close a trade, and in pairs that must agree.
- **Shadow tests:** the top 25 per logic are compared with 50 alternative trade schedules. The shadow score shows how often the ensemble’s timing earned a higher out-of-sample Sharpe.
- **Quality gates:** out-of-sample checks reject weak ensembles, while the in-sample Sharpe still decides the ranking.
