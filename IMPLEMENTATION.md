# Implementation

## What I Did and Why

The primary goal was to transform a prototype into a production-ready system. I replaced standard console logs with a structured logging system and implemented correlation IDs for every request. This makes it much easier to trace a single action through the backend when debugging in a production environment like Datadog. I also added a centralized error class to ensure the API always returns a predictable response format, which simplifies how the frontend handles failures.

I implemented a rate limiter to prevent token-burning abuse and added a "fail-fast" config validator so the app won't even start if an environment variable is missing. One of the most important technical additions was the abort mechanism for the streaming endpoint. By using an AbortController, the server stops the OpenAI request immediately if the user closes their browser, which prevents us from paying for tokens that aren't being used. I also used generator functions for the stream to keep memory consumption low and stable, rather than buffering large strings in RAM.

For the user experience, I used skeleton loaders for post which is my view makes a page and loading time a bit more natural, also implemented a streaming competitor analysis. This uses Server-Sent Events to show the data as it arrives, making the app feel much faster and more interactive. I also reworked the layout so users can see their original inputs and the competitor research side-by-side with the results, which reduces the mental effort required to verify if the AI actually followed their instructions.

I additionally implemented centralized error logging to keep request details with the error for easier troubleshooting. To avoid passing third party errors to the users I created some errors transformations. Cause was introduced to have original error information which is used for logging only and never exposed to the end user.

## Tradeoffs Made

I chose to stick with native HTML5 validation instead of pulling in a heavy form library. While libraries like React Hook Form are great for complex cases, they add a lot of extra JavaScript for the user to download. For a task like this, native validation is faster, keeps the bundle small, and is more accessible. I also set image analysis to "low detail" mode to strike a balance between getting enough visual context and keeping the API response snappy and cost-effective.

## What I'd Do With More Time

If I had more time, my first priority would be adding a proper authentication layer. This would allow us to save user history and set more granular usage limits based on user tiers. I would probably implement a button on each post that uses web search to find current trending hashtags specifically for that platform.
I would add integration tests on the backend and also in the UI. This would ensure as product grows any change is detected and if something is missed, failing test would inform about it.
As current version supports free form. I would probably research prompt sanitization topic in depth to have proper guardrails.
Since I barely used tailwind in past, probably would look how to cleanup styles. Also would add animations in some places to improve UX.

## Tools Used

I used a combination of Claude Code and Gemini to help with some details.
