---
title: Data-Driven Organic Growth on TikTok
description: How centering content on Peruvian series helped TV360 by Bitel's organic TikTok reach 4.15M views in three months.
category: Marketing & Growth Analytics
tags: [TikTok, Organic Growth, Content Strategy, Competitive Research, Python]
cover: ./tv360-organic-growth/cover.svg
showCoverOnPage: false
coverAlt: TV360 by Bitel and TikTok logos side by side, separated by a thin vertical line.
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
group: business-marketing
draft: false
materials: https://docs.google.com/spreadsheets/d/1i_yfnWEfMTMbnEe857XRcEaQJKxEeHBrZFB_VUPHrlU/edit?usp=sharing
materialsLabel: Google Sheets dashboard
repository: https://github.com/mateoormenocab/tv360-tiktok-analytics
repositoryLabel: Python notebooks on GitHub
links:
  - label: TV360 on TikTok
    url: https://www.tiktok.com/@tv360pe
---

## The Challenge

<div class="split">
<div>

When I joined TV360, Bitel’s streaming platform in Peru, in January 2025, its TikTok had a clear problem: **paid posts** generated millions of views but **almost no engagement**. **Organic posts** weren’t doing much better, with a median of around **1,000 views**. My job was to figure out what kind of content people would actually want to watch without paid promotion.

I saw **significant potential for organic growth** on TikTok and a better use for TV360’s advertising budget. Since the platform was still in its user acquisition phase and belonged to Bitel’s Value Added Services area, with monetization planned for later, I believed that budget would be better allocated to the **Google Ads app download campaign**.

</div>
<div>

| Oct–Dec 2024 | Posts | Views | Median engagement |
| --- | --- | --- | --- |
| Paid | 10 | 17.7M | 0.2% |
| Organic | 19 | 31K | 3.0% |

</div>
</div>

## Research & Approach

<div class="split">
<div>

I started by looking at what worked for the Peruvian broadcasters América Televisión and Latina. Their strongest posts weren’t promos. They were **short scenes** from their own shows.

I wanted to see if the data backed up what I was seeing, so I collected **431 posts** published by competitors in 2024 using the Apify API, classified each one as either a scene clip or a promo, and compared their performance in Python. The data **confirmed** what I had noticed, especially at **Latina**:

TV360 had something similar in its catalogue: Peruvian series that people already knew and loved. So we built our content around its most-watched shows: **Pataclaun, La Gran Sangre and Misterio**. And we didn’t stop at scenes: we also created **top 5 videos and reels with relatable captions**. In total, I made four changes:

</div>
<div>

![Grouped bar charts for América Televisión and Latina, 2024: entertainment clips beat direct promotions in median views and median engagement at both, most clearly at Latina (about 406,000 vs 61,000 views and 6.0% vs 3.5% engagement).](./tv360-organic-growth/1_competitors_clips_vs_promotions.png)

</div>
</div>

| Decision | Why |
| --- | --- |
| Center content on TV360's most-watched Peruvian series | Familiar stories are easier to share |
| Short scenes, tops and reels with captions | The Peruvian broadcasters' best posts were scenes, and captions make them more relatable |
| Cut the TikTok Ads budget and give it to Google Ads downloads | Paid views brought almost no engagement, and the app was still acquiring users |
| Post 5–6 times a week | More chances to find a hit |

## Performance & Insights

*January–March 2025 · 58 organic posts*

<div class="split">
<div class="findings">

### Finding 01

**The account gained momentum.** Organic content generated 4.15 million views, while the account's follower base grew by 80.9% over three months.

### Finding 02

**Peruvian series carried the account.** They made up about a third of our posts but brought in 72% of organic views.

### Finding 03

**People didn't just watch. They reacted.** Series clips had a median engagement rate of 7.3%, compared to 3.5% for everything else. A platform promo, by contrast, reached 848K views with just 0.2% engagement.

### Finding 04

**Hits stopped being rare.** Thirteen organic posts passed 10,000 views, compared to none in the previous quarter.

</div>
<div class="top">

![Bar chart of median views per organic post by content type, January–March 2025: Peruvian series reach 17,130, while every other type stays between 767 and 1,254.](./tv360-organic-growth/3_median_views_by_content_type.png)

</div>
</div>

<div class="split">
<div class="findings">

### Keeping the momentum going

With the content performing well, I asked our marketing assistant to **reply to as many comments as possible** to keep the conversation going and encourage more interaction.

</div>
<div class="findings lift">

### Before & after

| Metric | Oct–Dec 2024 | Jan–Mar 2025 |
| --- | --- | --- |
| Organic posts over 10K views | 0 | 13 |
| Median organic engagement | 3.0% | 4.1% |
| Account followers | 9,727 | 17,600 |

</div>
</div>

### Content Highlights

<div class="reels">
<div class="reel">

[![Cover of the "Al fondo hay sitio" reel, which opens the original TikTok.](./tv360-organic-growth/reel-al-fondo-hay-sitio.jpg)](https://www.tiktok.com/@tv360pe/video/7472913242612911365)

<p class="reel-title">Al fondo hay sitio</p>
<dl class="reel-stats"><div><dt>views</dt><dd>1.02M</dd></div><div><dt>engagement</dt><dd>11.2%</dd></div></dl>

</div>
<div class="reel">

[![Cover of the "Pataclaun" reel, which opens the original TikTok.](./tv360-organic-growth/reel-pataclaun.jpg)](https://www.tiktok.com/@tv360pe/video/7460976899888565509)

<p class="reel-title">Pataclaun</p>
<dl class="reel-stats"><div><dt>views</dt><dd>709K</dd></div><div><dt>engagement</dt><dd>10.8%</dd></div></dl>

</div>
<div class="reel">

[![Cover of the "Misterio" reel, which opens the original TikTok.](./tv360-organic-growth/reel-misterio.jpg)](https://www.tiktok.com/@tv360pe/video/7479257849093295366)

<p class="reel-title">Misterio</p>
<dl class="reel-stats"><div><dt>views</dt><dd>800K</dd></div><div><dt>engagement</dt><dd>8.0%</dd></div></dl>

</div>
</div>

## What I'd do next

- Build the calendar around recognizable series clips, and put brand messages inside them instead of separate promos.
- Judge content by the typical post, not total views. One viral or paid post can make everything look better than it is.
