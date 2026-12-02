# Luby — First-Run Guide & Test Drive

*Follow this start to finish on your phone the first time you open Luby. Each step tells you what to do and what you should see. Mark each one:*

- ✅ = worked as described
- ⚠️ = worked but looked off / confusing
- ❌ = broke or didn't match
- ✍️ = jot a note next to anything that surprised you

*The AI bits (coaching, recipes, meal plan, food scan, chat) call Google Gemini, so expect a 2–5 second wait with a spinner — that's normal, not a hang.*

---

## 0. Sign in (the important first one)

1. - [ ] Open **Luby** from your app drawer. You should see a violet/purple gradient screen, a bobbing sparkle mascot, the title **"Luby"**, and the tagline *"Your health & wellness companion"*.
2. - [ ] Tap **"Sign in to get started"**. Your **system browser** should open on the Authentik login page (not an in-app popup).
3. - [ ] Sign in with your Authentik credentials. The browser should close on its own and drop you **back inside Luby**, now showing the main dashboard.

> 🔎 **First-run check:** This is the GrapheneOS sign-in path we rebuilt (Authentik PKCE). If it bounces, hangs on the browser, or doesn't return to the app — that's the #1 thing to capture.

---

## 1. First look — the Home dashboard (empty)

4. - [ ] You should land on the **Home** tab. Along the bottom you should see a row of tabs: **Home · Luby · Coach · Plan · Eat · Food · Water · Move · Fast**.
5. - [ ] At the very top — what does the title say? It should say your app name. ✍️ **Note whether it says "Luby" or "Vitality"** (we think it wrongly says "Vitality").
6. - [ ] You should see a friendly mascot card: *"Hey there! I'm Luby."* and five stat cards: **Calories, Hydration, Movement, Protein, Sugars** — all at 0 for now.
7. - [ ] Lower down: charts (**Nutrient Balance, Hydration, Movement**), a **Weight Loss Likelihood** ring, and a **Recent Activity** box reading *"No activities logged yet."* Empty is expected — we'll fill it in.

---

## 2. Log your first meal (manual)

8. - [ ] Tap the **Food** tab. Heading should read **"Log a Meal"**.
9. - [ ] Type a meal name (placeholder shows *"e.g. Avocado Toast"*) and fill in some numbers — Calories, Protein, etc.
10. - [ ] Tap **"Log Meal"**. You should feel a **haptic buzz**, the form should clear, and the meal should appear under **"Today's Meals"** with the time.

---

## 3. Scan food with the camera (AI + permission)

11. - [ ] On the Food tab, tap **"Scan Food"** (camera icon) — or the floating camera button bottom-right.
12. - [ ] First time, Android should ask for **camera permission**. Grant it. (If you deny, there's a **"Choose from Gallery"** fallback.)
13. - [ ] Take a photo of any food (or pick one from the gallery). You should see *"Analyzing Nutrition…"* with a spinner.
14. - [ ] After a couple seconds it should **close the scanner and add a new entry** to Today's Meals with macros filled in by the AI. ✍️ Note how accurate the macros look.

---

## 4. Water

15. - [ ] Tap the **Water** tab. Big droplet, *"Daily Goal: 2,500 ml"*.
16. - [ ] Tap a quick-add button (**+250 / +500 / +750 / +1000 ml**). The total should jump up, the progress bar should fill, and the amount should appear in the **Hydration Log** below.

---

## 5. Movement

17. - [ ] Tap the **Move** tab. Fill in an activity (placeholder *"e.g. Running, Yoga"*), a duration, and pick an **intensity** (Low/Medium/High).
18. - [ ] Tap **"Log Activity"**. It should appear under **"Recent Movement"** with the time.

---

## 6. Fasting timer

19. - [ ] Tap the **Fast** tab. With no fast running you should see **"Ready to Fast?"** and two options: **16:8 Protocol** and **18:6 Protocol**.
20. - [ ] Tap **16:8 Protocol**. A live **HH:MM:SS timer** should start counting and an **"End Fast"** button should appear.
21. - [ ] (Optional) Tap **"End Fast"** — it should move into **"Fasting History"** below. Or leave it running and come back later.

---

## 7. Daily coaching plan (AI)

22. - [ ] Tap the **Coach** tab. Heading **"Daily Coaching"**. It may auto-generate, or tap the **refresh** icon (top-right). You should see *"Crafting your personalized plan…"*.
23. - [ ] When it loads: a **"Today's Focus"** line, then two columns — **Healthy Eating** and **Movement Support** — each with a few checklist-style steps. ✍️ Does the advice feel relevant to what you actually logged today?

---

## 8. Meal planner + shopping list (AI)

24. - [ ] Tap the **Plan** tab. Heading **"Health Planner"**. Tap **"Generate AI Plan"** (button shows *"Generating…"*).
25. - [ ] Under **"Weekly Menu"** you should get day cards (Mon–Sun) each with **Breakfast / Lunch / Dinner**.
26. - [ ] Switch to the **"Shopping List"** tab inside the planner. It should be populated with items + categories. Tap a few to **check them off** (they strike through; the counter at top updates).

---

## 9. Recipes (AI search)

27. - [ ] Tap the **Eat** tab. Heading **"Health Recipes"**.
28. - [ ] In the search box type something like **"high protein"** or **"vegan"** and submit. You should see *"Finding the perfect recipes…"* then a grid of recipe cards with calorie badges.
29. - [ ] Tap one recipe → it should open a detail view with image, macros, **ingredients**, and **instructions**, plus a **"Back to Recipes"** button.

---

## 10. Chat with Luby (AI)

30. - [ ] Tap the **Luby** tab (or the floating chat button). A modal opens titled **"Luby Assistant"** — *"Always here for you"*.
31. - [ ] Type a question like *"What should I eat for dinner?"* and send. You should see a typing indicator, then a reply that ideally reflects your day's logs. ✍️ Does it know your context?

---

## 11. Voice call (⚠️ off since 2026-12-02)

> **Off for now.** Voice used to fetch the model key into the app; that route was removed (DD-5), and voice
> waits for a server-side relay. "Start Call" shows a notice that voice is off and chat still works.
> The steps below describe the old behaviour and are kept for the rebuild.

32. - [ ] In the Luby Assistant modal, tap the **phone icon** to switch to **Call** mode. You should see a big mascot and a **"Start Call"** button.
33. - [ ] Tap **"Start Call"**. ✍️ **Capture exactly what happens** — mic permission prompt? *"Luby is listening…"*? Does it actually respond to your voice, or does it stall / error? Either outcome is the test result.

---

## 12. Back to Home — does it all add up?

34. - [ ] Tap **Home**. The five stat cards (Calories, Hydration, Movement, Protein, Sugars) should now reflect everything you logged.
35. - [ ] The **charts** should show today's data and the **Weight Loss Likelihood** ring should show a score with a tip. The **AI Insight** box at the top should show a one-line suggestion.

---

## Wrap-up — your verdict

- **Did sign-in just work?** (the big one)
- **Anything ❌ broken or ⚠️ off?** (list step numbers)
- **The "Vitality" vs "Luby" title** — which did you see?
- **Voice call** — what actually happened?
- **Would you open it again tomorrow?** (Morag's real test)

---

*Maintained by: /springboard luby session 2026-06-15. This guide doubles as the v1 first-run acceptance-test script — capture results inline, and we turn the ❌/⚠️ items into a fix list.*
