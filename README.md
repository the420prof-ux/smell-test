# Smell Test

A one-page web app: paste a suspicious text or email, get a plain-language verdict (likely scam / suspicious / no strong warning) and the reasons. Runs entirely in the browser; no message is sent anywhere.

Category: Daily life enhancement.

## Run locally
Open `public/index.html` in a browser. No build step. Tests: `node test_rules.js`.

## Deploy
Live: https://smell-test.amplify.app (AWS Amplify Hosting, Gen 3, static site). Deployed with `aws amplifygen3 deploy -e production --prebuilt public`; only the `public/` folder is published. `amplify.jsonc` holds the app settings.

## How it works
Fourteen hand-written rules, each with points, a reason and a safe next step. Score 4+ is high, 2-4 is suspicious. Rules are original to this project.

## Limits
A clue, not a guarantee. English only.

## License
MIT (see LICENSE).

## Built with
AWS Amplify (Gen 3) using the Amplify skill from the Agent Toolkit for AWS (the command `aws agent-toolkit add-skill --skill-name aws-amplify`) and the AWS CLI. Original app, written for the AWS Amplify Your Ideas competition.
