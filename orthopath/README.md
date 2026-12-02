# OrthoPath

A patient utilization, remote monitoring and preventive care portal that streamlines the care journey between orthopedics and physical therapy.

**Live demo:** https://jongarino12.github.io/Product-Hub-Portfolio/orthopath/

![OrthoPath vision and scope view](../assets/ortho.jpg)

## Problem

Orthopedic patients spend most of their recovery between visits, where nobody is watching. Problems surface late, as missed physical therapy, a stalled recovery or a readmission. Care teams work from alert feeds that don't tell them who to call first, and the monitoring work they do is often never billed.

## My role

Independent concept prototype. I defined the users and the problem, built the market and business case, designed the workflows, and built the working prototype. Patients, practices and scores are synthetic; cited market sources are real.

## What I built

- **Navigator worklist:** one ranked row per patient instead of an alert feed, so the care team knows who to contact next and why.
- **Remote monitoring and billing:** recovery data mapped to billable remote monitoring codes, so the practice is paid for the work between visits.
- **Outcomes, AI models and integrations:** views covering recovery outcomes, the risk models behind the rankings, and how the platform connects to existing systems.
- **The case:** market opportunity, business plan and a source library of 68 cited market sources, plus a guided demo and a practice guide.
- **Synthetic practice:** 240 patients, 3 navigators and 5 surgeons, with a role switch for the care team view.

## Key decisions and tradeoffs

- **Rank people, not alerts.** A single ranked row per patient hides some raw signal detail, but it turns monitoring into a worklist someone can finish.
- **Tie the product to reimbursement.** Mapping recovery data to billing codes adds constraints to what's tracked, but it gives practices a reason to adopt it.
- **Cite the market case.** Every market figure links to its source, so the business case can be checked rather than taken on trust.

## How it was built

One self-contained HTML file with no backend. The synthetic practice, rankings and charts run in the browser. Built with Claude as a coding partner.
