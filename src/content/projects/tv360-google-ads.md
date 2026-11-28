---
title: Cheaper Downloads on Google Ads
description: How an ad-group review helped TV360 by Bitel buy app installs about 15% cheaper on Google Ads while the budget grew.
category: Performance Marketing Analytics
tags: [Google Ads, App Campaigns, Paid Acquisition, Python, Google Sheets]
cover: ./tv360-google-ads/cover.svg
showCoverOnPage: false
coverAlt: TV360 by Bitel and Google Ads logos side by side, separated by a thin vertical line.
highlights:
  - value: −15%
    label: Cost per install, Mar 2025 vs Dec 2024 (March estimated)
  - value: +63%
    label: Installs per day, Feb 2025 vs Dec 2024
  - value: 20% → 84%
    label: Share of spend on the two most efficient ad groups, Jan → Feb 2025
  - value: −29%
    label: Cheapest ad group's cost per install vs the January account average
order: 2
group: business-marketing
draft: false
---

<p class="case-note">To keep TV360's data confidential, results are shown as indexes and percentage changes instead of real spend and install counts. The trends and the decisions are real.</p>

## The Challenge

<div class="split">
<div>

Most of TV360's app installs come from a Google Ads App campaign run by an agency. Through 2024 the budget kept growing, and **every new install got more expensive**: cost per install rose about **47%** from its July–August low to December.

When I joined in January 2025, the question was simple: how do we **keep buying installs at a reasonable cost** while the budget grows?

</div>
<div>

| Index, Dec 2024 = 100 | Cost per install | Spend per day |
| --- | --- | --- |
| May–Sep 2024 | 79 | 58 |
| Dec 2024 | 100 | 100 |

</div>
</div>

## Research & Approach

<div class="split">
<div>

I started by breaking January's results down by ad group, and the gap was huge: the most expensive group paid **about 2.4 times as much per install** as the cheapest.

The two most efficient were **“Dibujitos”**, built around characters from children's movies, and **“Letras”**, a simple design where the word "GRATIS" stands out. TV360 is free to use, and gratis means free, so the ads led with the **platform's strongest argument**.

To find this, I turned the agency's **PDF reports into structured data**, **checked every figure** against its page, and analyzed it in Python and Google Sheets. Then I asked the agency for three changes:

</div>
<div>

![Bar chart of each ad group's cost per install vs the January 3–31, 2025 account average: “Dibujitos” (29% below) and “Letras” (21% below) were the most efficient.](./tv360-google-ads/1_ad_group_cost_per_install.png)

</div>
</div>

| Decision | Why |
| --- | --- |
| Switch off the ad groups above the account average | Three groups cost 28–70% more per install than the account average |
| Move the budget to “Letras” and “Dibujitos” | They bought the cheapest installs at real volume |
| Keep "GRATIS" front and center | Both efficient groups led with it, and the app really is free |

<div class="split">
<div>

## Performance & Insights

*January–March 2025*

Two months after the budget shift, the results were clear:

### Finding 01

**The budget followed the evidence.** “Letras” and “Dibujitos” went from 20% to 84% of spend in a single month.

### Finding 02

**Installs got cheaper while the campaign grew.** Cost per install was 11% below December in February and about 15% below in March, with daily spend over 40% higher.

Against the Q4 2024 average, cost per install was roughly flat in January, about 4% lower in February and about 9% lower in March.

### Finding 03

**More users every day.** Daily installs were 63% above December in February and 68% above in March.

</div>
<div>

![Stacked bar chart: “Letras” and “Dibujitos” went from 20% of Google Ads spend in January 2025 to 84% in February.](./tv360-google-ads/2_budget_shift.png)

![Cost per install by report period as an index (December 2024 = 100), May 2024 to March 2025: it peaked in December, then fell to 95 in January, 89 in February and about 85 in March (estimate).](./tv360-google-ads/3_cost_per_install_timeline.png)

</div>
</div>

| Index, Dec 2024 = 100 | Dec 2024 | Feb 2025 | Mar 2025 |
| --- | --- | --- | --- |
| Cost per install | 100 | 89 | ≈85 |
| Installs per day | 100 | 163 | 168 |
| Spend per day | 100 | 146 | 142 |

*March covers Mar 7–31 (estimate).*

## What I'd do next

- Review results by ad group every month and move budget quickly to the groups that buy installs cheaply.
- Test the message and the design separately. "GRATIS" worked in simple layouts, not everywhere.
- Measure beyond the install. Google Ads counts downloads, not active users, so the next step is tracking activation and retention.
