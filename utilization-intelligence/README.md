# Patient Utilization Intelligence Hub

A payer operations console that turns claims and care data into ranked, owned actions for each role, from care coordinator to executive.

**Live demo:** https://jongarino12.github.io/Product-Hub-Portfolio/utilization-intelligence/

![Action Center: agent findings ranked by urgency, with owners and steps](../assets/ui.jpg)

## Problem

Health plans have plenty of utilization data and too many reports. Care management, prior authorization, quality (HEDIS and Stars), risk adjustment and compliance each work from their own view, so the same member shows up in five places and nobody knows who should act first. Findings arrive as dashboards rather than as work someone owns.

## My role

Independent concept prototype. I defined the users and the problems, designed the agents and the workflows, and built the working prototype. Corvane Health is a fictional payer; the member, claims and cost data are synthetic.

## What I built

One console over a synthetic book of 5,000 members and about 14,800 claims, viewed four ways.

- **Member Utilization:** claims log, risk assessment, care management summary, correlations, forecast risk and an Action Center.
- **Payor Operations:** prior authorization, HEDIS and Stars, care mapping, risk adjustment and a compliance monitor, by line of business (Medicare Advantage, Medicaid, TRICARE, Commercial).
- **Specialty Operations:** utilization for eight care segments, each with a clinical reference.
- **Executive QBR:** quarterly trends, a benchmark tracker and a searchable metric glossary that roll up the same numbers as the other panels.
- **Agents:** Impact Opportunity Evaluator, Anomaly Detector, Engagement Drift, New Enrollment Agent, Gap Closure Velocity and a Compliance Monitor. Each runs named rules and routes its findings to an owner.
- **Roles and My Queue:** a "viewing as" switch for six roles (care coordinator, care manager, compliance analyst, medical director, privacy officer, executive), each with its own queue.

## Key decisions and tradeoffs

- **Agents produce owned work, not alerts.** Every finding has a rule, an urgency, an owner and steps to close it. That limits what an agent can say, but makes each finding something a person can act on today.
- **Rules you can read.** Detection runs on named, documented rules with thresholds shown in an evaluation rubric. They're less clever than a black-box model, but a compliance analyst can audit them.
- **One member set, many views.** The member, line-of-business, specialty and QBR panels all draw on the same synthetic members, and the QBR figures match the panels they summarize. It took more wiring but rules out numbers drifting apart.
- **Disclose what's modeled.** Figures modeled per category rather than drawn from the synthetic records are labeled as such on the page, and small samples are flagged as directional.

## How it was built

One self-contained HTML file with no backend. The synthetic book, agents and charts run in the browser; work state is saved in the browser's local storage. Built with Claude as a coding partner.
