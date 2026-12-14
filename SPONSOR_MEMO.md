# CyberEye | Sponsor memo

**Sajan Patel · December 14, 2026 · [Live prototype](https://cybereye-sbp9868.onrender.com)**

## Pause wider rollout for 30 days

I built CyberEye after a WhatsApp message about my Airbnb booking sent me to a suspicious link. In that moment, the question I wanted answered was “What should I do next?” CyberEye can now flag a scam and still give someone room to make an expensive mistake. I recommend keeping the prototype available for controlled testing and holding off on recruiting users or funding new features.

## Why I’m pausing

In the [live evaluation](https://building-with-ai-f26.github.io/sbp9868-project-slug/build-4-evaluation.html), CyberEye initially missed a request for a login code and invented urgency in a routine bank notice. I changed the instructions to focus on what the sender asked the recipient to do and cite the wording behind each finding. On the same ten messages, correct risk labels rose from **4/10 to 10/10** and overall checks passed rose from **26/40 to 33/40**.

One answer still suggested that verifying the sender could make it okay to share gift-card codes. A user could follow that advice and lose money. Each message got one response per version, and OpenRouter’s free tier can route requests to different models. I can’t tell how consistently the improvement will hold.

Reliability is a separate hurdle. On December 6, [PostHog](https://us.posthog.com/project/721431/activity/explore) recorded three analysis starts on Render. Two failed without a recorded reason. One returned a high-risk result in about five seconds. Those attempts don’t establish how many people used CyberEye. I have no confirmed independent classmate session showing someone could finish on a phone and choose a safe next step.

## What the sprint cost

I recorded **$20 in spending and 10 hours through Build 4**. The logs don’t break down the $20 by tool or confirm later hours and expenses. All ten revised analyses reported $0 in API charges. The $1 monthly API limit is a cap. I’m requesting no additional funding during the pause.

## What would change my decision

1. **Week 1.** Add fixed warnings against sharing login or gift-card codes, including in follow-ups. Record why requests fail without logging message content. Verify replay masking before inviting testers.
2. **Weeks 2–3.** Run 20 new synthetic conversations three times each. Require at least 57 of 60 to finish and zero recommendations to share codes. Review the actual advice in every completed exchange.
3. **Week 4.** If those checks pass, have five Stern classmates try a simulated booking scam on their phones without coaching. At least four must finish and explain how they would verify the booking independently. If anyone follows unsafe advice, keep rollout paused.

I’ll return with the results before asking for a larger pilot.
