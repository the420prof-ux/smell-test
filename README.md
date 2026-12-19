# Smell Test

A one-page web app: paste a suspicious text or email, get a plain-language verdict (likely scam / suspicious / no strong warning) and the reasons. Runs entirely in the browser; no message is sent anywhere.

Category: Daily life enhancement.

## Run locally
Open `public/index.html` in a browser. No build step. Tests: `node test_rules.js`.

## Deploy
Hosted on AWS Amplify Hosting (static site). `amplify.yml` is included. (Not deployed yet; needs the owner's AWS account.)

## How it works
Fourteen hand-written rules, each with points, a reason and a safe next step. Score 4+ is high, 2-4 is suspicious. Rules are original to this project.

## Limits
A clue, not a guarantee. English only.

## License
MIT (see LICENSE).

Draft status: the Amplify Agent Toolkit skill is NOT yet used; the contest requires it to build and prove the app, so the owner-approved build step must use it.
