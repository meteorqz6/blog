---
title: "DND Cohort 14 Frontend Retrospective"
series: moyeorak
seriesOrder: 1
date: "2026-11-21T06:13:34.799Z"
description: "Over eight weeks at DND Cohort 14, I built Moyeorak, a service for settling a meeting's time and place, with designers and backend developers. This post covers why I applied, how planning, development, and Demo Day went, what I regret, and why I'm still working on it on my own."
cover: "./cover.png"
---

## Introduction
From January to February 2026, I spent eight weeks as a frontend developer in DND Cohort 14, an IT club. Two designers, two backend developers, and two frontend developers formed a team and built a service called **Moyeorak**.

The program is over, but Moyeorak isn't. The parts I couldn't polish during the program kept bothering me, so I'm now improving the service on my own and building a Moyeorak design system. I plan to document this work as the **[Moyeorak] series**.

This first post looks back on DND Cohort 14: why I applied, how I spent the eight weeks, and what I learned while building a service with my teammates.

## DND and why I applied

### What DND is

[DND](https://dnd.ac/) is a nonprofit IT club where developers and designers who want to try a side project, students and working professionals alike, form teams and build a web or app service in eight weeks. It was founded in 2019 to share the tech talks, seminars, and side-project opportunities concentrated in the Seoul metropolitan area with people outside it, and its slogan is "**Joy in projects, opportunity for all**."

> **Program** Jan 5 – Feb 28, 2026 (8 weeks)\
> **Role** Frontend developer\
> **Team** 2 designers, 2 backend, 2 frontend

### Working with designers

The biggest reason I applied was that **I wanted to build a service from start to finish together with designers**.

Most of my earlier team projects were split among developers only. As the frontend developer building the screens, I naturally ended up handling the design too. I had to decide everything myself, from the screen layout to colors, spacing, and the shape of every button.

The screens I built worked fine, but even after finishing them, something always felt missing. I couldn't answer questions like "Is this really good design?" or "Will users find this screen easy to use?" with any confidence.

I figured designers would know far more about this than I did. I wanted to work through these questions with them and learn which flows feel natural to users and which screens look good and are easy to use.

## The service we built: Moyeorak
![Moyeorak service cover](./figure-01.png)

**Moyeorak** is a web service for settling a meeting's time and place in one go. There's no app to install: anyone can join from their phone just by opening a shared link. The name plays on *moyeora* ("gather up" in Korean), and we chose it to capture, in a bright and friendly way, the idea of people gathering to decide on a time and place together.

### Why is setting up one meeting so hard?

Anyone who has organized a get-together knows the scene. Someone asks "When should we meet?" in the group chat, and everyone replies with the days that do and don't work, each in their own format: "The 13th and 15th work for me, but not the 12th or 18th." Collecting those scattered replies to find a day that works for everyone ends up being one person's job. And once a date is finally set, you have to start over to decide where to meet. It's the point where the coordinating wears you out more than the meetup itself.

Everyone on the team had been through this, so we quickly found common ground. But the fact that we related to it didn't make it a problem for many people. We decided to check for ourselves whether people really run into this, and why it happens.

#### Survey: Does everyone really have this problem?

We surveyed **53 people** about the difficulties they face when organizing a get-together. **94.3%** said they had struggled to coordinate the time and place, so nearly everyone found the process frustrating.

The reasons they gave were the time it takes and its inefficiency, members' passive participation, the difficulty of reaching a result everyone is happy with, and a fragmented process.

What stood out most was how people take part. **77.4%** said they tend not to share their opinions actively while coordinating. Far more people went along with the majority than spoke up.

![Survey results on the difficulties of organizing a get-together](./figure-02.png)

#### Interviews: Why don't people speak up?

The survey confirmed the problem was common, but numbers alone couldn't tell us why people participate so passively. So we dug deeper through interviews.

> When I'm not close with the group, I'm careful about complaining because it might look like I'm blaming someone.\
> — University student, 25

> Living far away is my own circumstance, so it feels awkward to raise it as an official issue.\
> — University student, 26

The real reason for passive participation wasn't laziness but **psychological pressure**. It was hard to break the mood set by whoever spoke first, and people felt self-conscious even mentioning their own circumstances.

What surprised us was the other side of the story. The people who step up to organize felt pressure too. They got confused when opinions weren't sorted out, worried that someone might be unhappy, and spent a lot of time comparing venue options and asking everyone again. **Coordinating wasn't just hard for the quiet members; it was hard for everyone in the group.**

#### Defining the problem

From the research, we narrowed the problem down to two points.

1. Voting on times, finding a midpoint, and searching for places are scattered across different services, which makes the process tedious.
2. When decisions happen only after someone speaks up, that structure itself puts pressure both on the people who voice opinions and on those who go along.

### How we decided to solve it
![Three problems and the direction we took for each](./figure-03.png)

Our solutions also started from what we found in the research.

- **Scattered steps → a one-stop process**: Connect everything from confirming the time to choosing the place in a single flow.
- **The pressure to speak up → data-driven suggestions**: Each person only enters when they're free and where they're coming from, and the service suggests the result. Even if nobody steps forward, the data everyone entered speaks for their circumstances.
- **The hassle of finding a place → curated places**: Show study rooms, meeting rooms, restaurants, and cafés near the midpoint right away, so no one has to search separately.

What Moyeorak aimed for was planning get-togethers in a way that's objective, efficient, and fun.

### Key features

> The screens below show the service as it was at the DND Cohort 14 final presentation. The UI and UX writing have changed since then as I kept improving it, and I'll cover that work later in the **[Moyeorak] series**.

**1. Create a meeting and share the link**

Enter a few details to create a meeting, then invite your teammates by sharing it on KakaoTalk or copying the link.

![Screen for creating a meeting and inviting members with a link](./figure-04.png)


**2. Add your availability and see the best times**

Invited members add the times they're free by tapping or swiping down on the timetable. Once everyone has added theirs, the service lists time slots in order of how many people can make it, and for each slot you can see who can and can't come.

![Screen for adding available times on the timetable](./figure-05.png)

![Best times sorted by how many people are available](./figure-06.png)


**3. Find a midpoint**

After the time is set, each person enters their starting point, and the service suggests three midpoint candidates based on everyone's location. For each candidate, you can check the average travel time and each person's route, and open a map app for detailed directions. You can also start finding a midpoint on its own, without coordinating a time first.

![Screen for entering starting points to find a midpoint](./figure-07.png)

![Midpoint candidates with each person's travel time and route](./figure-08.png)


**4. Browse nearby places**

The service shows places near each midpoint candidate by category: study rooms, meeting rooms, restaurants, and cafés. Pick one you like to see its details right away in a map app.

![Places near the midpoint, shown by category](./figure-09.png)

## How the eight weeks went

Planning took two weeks, the designs took another four weeks to arrive, and we crammed building the screens into the last two weeks.

### Two weeks of planning

At our first meeting, we set ground rules and roles. I took charge of submitting the team's assignments, and each of us wrote down a goal for DND. Mine was "build a polished product, get real users, and improve the service based on them."

Once we had picked a topic, we each shared frustrating experiences of making plans. I talked about times when someone suggested a place and a few people had already said yes, so even if I didn't like it, I found it hard to say so and just agreed. I also mentioned that when I meet my friends, we each write down our nearest subway station, ask GPT to pick three midpoints, and vote on one. That later became the feature that shows three midpoint candidates.

The planning stage was more fun than I expected. It was my first time hearing directly from people through surveys and interviews and revising our plan based on what they said, and it felt very different from deciding "it'd be nice to have this feature" among ourselves in team meetings.

After the research results came in, we narrowed down the features. At first we wanted a lot: time voting, priorities for each time slot, calendar integration, place reviews, and more. But the most common thing people said in the survey was that it had to be "quick and hassle-free," and interviewees told us that too many features would actually make them stop using it, so we started cutting features one by one.

### Four weeks until the designs arrived

From week 3, the designers started working on the design system and wireframes. With no screens to build yet, we frontend developers did whatever we could in the meantime.

During planning, we had already agreed on frontend development conventions: the package manager and linter, folder structure, file naming rules, branching strategy, and a rule that every PR needed at least one approval before merging. We started with React, TypeScript, Vite, Tailwind CSS, and Storybook, and added TanStack Query, React Hook Form, and Zod as development went on.

I set up Tailwind CSS, installed Storybook, and turned the fonts and colors the designers had organized into code. Since the design system was still being built, I updated the code whenever something changed.

In team meetings, we mostly went through the finished wireframes together and talked a lot. One topic was how to tell participants apart without a login. We decided to issue a unique value for each browser, store it, and use it together with the meeting ID. I took this on and implemented the functions for issuing UUIDs and managing meeting sessions.

So that we could hook up the backend API as soon as it was defined, I also set up the axios instance and the API call code at this point.

Honestly, I was anxious throughout these four weeks. I was doing what I could, but week after week went by without a single finished screen, and with all the remaining work being pushed back, I started to think we wouldn't finish everything we had planned.

### The last two weeks

In week 7, we built the design system components. I took the header, tab menu, number stepper, text field, and timetable. We only started building the actual screens in week 8. That was the hardest stretch of the eight weeks: there was a lot to do and only one week left.

That week, I built the landing page, meeting creation, and the screen for editing the timetable's date range, and connected them to the API. Then I moved on to place coordination and built adding, editing, and deleting starting points. I worked until dawn on Demo Day and pushed the last bug fix right before our presentation.

Even so, I couldn't finish everything. We presented without fixing some issues, such as not being able to lower a meeting's headcount, and availability that people had added disappearing from the screen after the time range was edited. The Moyeorak I saw at Demo Day was much less polished than I had hoped.

Looking back, the goal I wrote in week 1, "build a polished product, get real users, and improve the service based on them," was too big for eight weeks. The same went for the scope we set during planning. Finishing time coordination, midpoint finding, and nearby place recommendations all within eight weeks was, realistically, too much.

We did prioritize our features, but only during planning. While the schedule slipped, we never revisited those priorities, and we never drew a line like "this, at least, has to be finished and shown at Demo Day." If we had readjusted our priorities to fit the time left and decided what we absolutely had to finish, I think the result might have been a little different.

Still, the lesson is clear. When a schedule doesn't go as planned, what you need is to decide quickly what to finish first. On my next team project, I want to decide up front what must be finished, and check that scope again every time the schedule slips.

## What working with designers was like

The screens the designers made were clearly different from the ones I used to make alone. That's obvious, but I only learned exactly how they differed by implementing them myself.

First, every state had its own design. Even the text field I implemented looked different when empty, while typing, and when showing an error, and even the character count was specified. When I built things alone, I added error messages at most, but I had never built anything with clear rules for each state.

Empty screens were the same. Finding a midpoint needs at least two starting points, so when only one person has entered theirs, a character appears with a message saying at least two starting points are needed. Had only developers built it, we would probably have added some kind of message anyway. But I can't say for sure that the screen would have looked consistent with the rest.

What created that consistency was the character and the brand. A character named Moraki came out of the puzzle-piece logo, and it appeared the same way on the invitation, completion, and empty screens. Because these screens came from one shared standard rather than being designed one by one, every screen felt like part of the same service.

We didn't really have any miscommunication during the collaboration. We settled each screen by going through the wireframes together, with developers asking questions and the designers answering, and whenever the design changed, we updated the code right away.

That said, I still haven't answered the question I had when I applied: "Is this really good design?" I watched good work up close and even implemented it myself, but I still find it hard to explain why it's good. I thought I'd pick it up naturally by working with designers, but it seems I'll have to study UI and UX myself to understand it.

## A project that ended but isn't over

At Demo Day, we asked people from other DND Cohort 14 teams to try Moyeorak and leave feedback. Three comments stuck with me.

- When adding or editing availability, a light tap on the timetable didn't select anything; you had to press and hold, which was confusing.
- It would be nice to have something like an image to share with everyone once the time or place is confirmed.
- It would be nice to get a notification once everyone has entered their availability or starting point.

The first came from the timetable I built. The other two were features we had discussed during planning and put off. We had decided to share results as copied text for now and make an image later, and we had lowered the priority of notifications because they were hard to implement. The features we had pushed back came up again from people who actually used the service.

I didn't reach the goal I set in week 1 within the eight weeks, and the unpolished parts kept bothering me. That's why I've kept working on Moyeorak on my own since the program ended. Right now I'm reworking the UI and UX writing and building a Moyeorak design system. I also haven't applied the feedback from Demo Day yet, so I plan to work through it one item at a time.

I'll document this work, piece by piece, in the [Moyeorak] series.

## Wrapping up

DND Cohort 14 was eight weeks full of firsts. I revised a plan based on what people told us, built a service from start to finish with designers, and learned what I don't know.

I want to thank my teammates for the eight weeks we spent together.
