---
title: TV360 by Bitel - Growing on TikTok
description: How a locally focused content strategy helped TV360 by Bitel, a streaming platform, build organic reach on TikTok. The analysis covers 58 organic posts that generated 4.15M views between January and March 2025, alongside 80.9% growth in account followers from December to March.
category: Marketing & Growth Analytics
tags: [TikTok, Organic Growth, Content Strategy, Competitive Research, Python]
cover: ./tv360-organic-growth/cover.svg
showCoverOnPage: false
coverAlt: Bar chart of TV360 by Bitel's total TikTok followers (account level), from 9.7K in December 2024 to 13.9K in January, 15.4K in February and 17.6K in March 2025, a net increase of 80.9%.
highlights:
  - value: 4.15M
    label: Organic TikTok views, Jan–Mar 2025
  - value: +80.9%
    label: Account followers growth, Dec 2024 → Mar 2025 (all account activity)
  - value: 72%
    label: Of organic views came from Peruvian series clips
  - value: 7.3% vs 3.5%
    label: Median engagement, Peruvian series vs. other organic posts
order: 1
draft: true
materials: https://docs.google.com/spreadsheets/d/1i_yfnWEfMTMbnEe857XRcEaQJKxEeHBrZFB_VUPHrlU/edit?usp=sharing
# repository: add the GitHub URL once the notebook is published
---

## The Challenge

TV360 is Bitel's streaming platform in Peru. Before 2025, its TikTok presence relied mostly on paid distribution: between October and December 2024, ten paid posts generated 17.7M views but a median engagement rate of just 0.2%, while 19 organic posts reached a median of about 1,000 views each.

Paid reach was buying visibility, not attention. The business question for my tenure (January–March 2025) was how to build organic content that people would actually watch, share and comment on, without depending on media spend.

**[To confirm: your role and responsibilities at TV360/Bitel.]**

## Research & Strategy

*Original work · January–March 2025 · qualitative*

**[To complete: which competitors or reference accounts you reviewed, what you looked for, and the patterns you found.]**

The research pointed to one content decision: make short clips from the Peruvian series in the TV360 catalogue a core content line, alongside K-drama, movies, platform promotion and community content. The hypothesis was that local stories would feel familiar and shareable in a way generic platform promotion did not. **[To confirm: is this the reasoning you used at the time?]**

## Performance & Insights

Between January 2 and March 16, 2025, the account published 58 organic posts that reached **4.15M views**.

- **Peruvian series drove most of the attention.** They were 21 of 58 posts (36%) but generated 72% of organic views.
- **The typical post performed far better.** Median views per post: 17,130 for Peruvian series vs. 1,230 for the other 37 organic posts.
- **People engaged, not just watched.** Median engagement rate: 7.3% for Peruvian series vs. 3.5% for other organic content.

| Organic posts | Posts | Total views | Median views | Median engagement |
| --- | --- | --- | --- | --- |
| Oct–Dec 2024 | 19 | 31,396 | 1,036 | 3.0% |
| Jan–Mar 2025 | 58 | 4,148,697 | 1,430 | 4.1% |

Over the same period, total followers grew from 9,727 (December 2024) to 17,600 (March 2025), a net increase of 80.9%. This is an account-level figure that includes all activity, paid and organic, so it cannot be attributed to the organic strategy alone.

## Technical Approach

*Retrospective work · 2026 · quantitative*

The original decisions were based on qualitative research. In 2026 I rebuilt the evidence with a retrospective benchmark of **431 publications** analysed in Python.

**[To complete: which accounts and period the 431 posts cover, how they were collected, and the main benchmark result.]**

Method notes for the TV360 figures above:

- Engagement rate = (likes + comments + shares) ÷ views.
- Medians describe the typical post and reduce the influence of a few viral videos.
- Paid and organic posts are analysed separately. Paid status for October–December 2024 is estimated from view volume.

## Project Resources

- **Google Sheets** — post-level performance data, pivot tables and account growth, with notes on definitions and limitations.
- **Python notebook** — the 431-post benchmark. It will be linked here once it is published on GitHub.
