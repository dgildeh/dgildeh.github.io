---
title: "The Need for Autonomous Monitoring"
date: "2019-12-20T09:00:00-08:00"
permalink: "/2019/12/20/the-need-for-autonomous-monitoring/"
description: "Monitoring today is extremely human driven. The only thing we’ve automated with monitoring to date is the ability to watch for metrics and events and send us an alert when something goes wrong. Everything else requires a lot of manual effort from expert operators that intuitively know and understand the system being monitored."
image: "/imgs/blogs/the-need-for-autonomous-monitoring/1984-dashboard.jpg"
categories:
  - "blog"
tags:
  - "monitoring"
  - "observability"
  - "machine learning"
---

Monitoring today is extremely human driven. The only thing we’ve automated with monitoring to date is the ability to watch for metrics and events and send us an alert when something goes wrong. Everything else required: deploying collectors, configuring dashboards and alerts, and troubleshooting and resolving incidents, requires a lot of manual effort from expert operators that intuitively know and understand the system being monitored.

![The manual monitoring cycle, which takes days: set up agents, exporters and parsers, configure alert rules for known symptoms, get alerted or otherwise detect an incident, manually search logs for root cause, resolve the incident, then tune alerts and build dashboards](/imgs/blogs/the-need-for-autonomous-monitoring/manual-monitoring-cycle.jpg)

## Today’s monitoring tools need to be told what to look for

The challenge is, as we leap into Cloud, Kubernetes, and Microservices, the ability for any single person in the organization to understand how it all works and what to look for is becoming impossible. Some organizations combat this by pushing monitoring down to the teams that own and run their own microservices in production. This way, we split up and push the problem down to the teams that actually wrote the software running in our environments.

![Playlist, search, streaming and social teams each monitoring their own microservice, all connected through the cloud](/imgs/blogs/the-need-for-autonomous-monitoring/microservice-teams.jpg)

However, even these teams can be overwhelmed by all the different failure modes their service can have interacting with all the other services they rely on in the wider environment. Being able to monitor the latency of your service and alert if it goes up is a good start, but generally results in hours of manual troubleshooting across multiple tools and teams to find the root cause.

The result is we end up with a lot of blind spots in our alerts, as we can only setup alerts for the failure modes we can think of, catching us off guard too late when a new failure mode occurs and we didn’t catch it until the service was down and our users were affected. I believe the “great” Donald Rumsfeld said it best:

![Donald Rumsfeld, February 2002: “Reports that say that something hasn’t happened are always interesting to me, because as we know, there are known knowns; there are things we know we know. We also know there are known unknowns; that is to say we know there are some things we do not know. But there are also unknown unknowns; the ones we don’t know we don’t know”](/imgs/blogs/the-need-for-autonomous-monitoring/rumsfeld-unknown-unknowns.jpg)

The other result is our Mean-Time-To-Resolution (MTTR) is going up, because we now need to search even more metrics and logs, across multiple services and teams, to figure out what the problem is so we can resolve it.

## Observability Is A Step Forward, But Not Enough

When I started in this space 6 years ago, the primary monitoring tools were Nagios and increasingly, Graphite. As containers and microservices appeared, we saw the need for new views of our environment, resulting in tracing becoming an important tool, and the need to collect overwhelmingly more data, all labeled correctly so we could easily search and make sense of it all.

This resulted in a new wave of monitoring tools that could handle the increasingly large volume of metrics, logs and traces we had to collect, run analytics queries at scale, and presented new views of our environments to help us humans make sense of it all.

This trend continues, and I’m excited to see advancements from the CNCF with their [OpenTelemetry project](https://opentelemetry.io/) and other initiatives that may finally allow all software vendors to standardize how we collect and label our monitoring data.

Observabilities natural endpoint is to provide a “single pane of glass”, an aspiration I’ve heard from many users over the years in the monitoring space. By having all your metrics, logs and traces in one system you can more easily correlate and search between them to find the root cause.

While this is all needed in the monitoring space and will make it easier for teams to search and troubleshoot what’s going on, it will still rely heavily on human operators telling the monitoring tool what to look for and searching for the root cause. It will still miss all those “unknown unknowns” we weren’t looking for until they express themselves in a way that starts having a larger impact on the service.

## Stop Staring at the Single Pane of Glass

With so much time and investment required to setup and continuously tune your monitoring tools, it does feel a little like we’re becoming slaves to them.

They’re effectively like young babies, that don’t understand the environment they’re in, so we need to constantly guide them. When something goes wrong, they continue to nag us with alerts, and annoyingly wake us up in the middle of the night when something goes wrong. And as “parents” we then have to spend ages trying to figure out the root cause to finally get them to stop crying.

![A baby crying in a cot, surrounded by monitoring dashboards showing 142 alerts](/imgs/blogs/the-need-for-autonomous-monitoring/crying-baby.jpg)

To catch the “unknown unknowns” I’ve seen teams put panels of dashboards around the office so everyone can do basic pattern recognition on the key metrics and hopefully detect something is wrong before their service is impacted.

![A crowd staring up at a giant monitoring dashboard in a scene from 1984](/imgs/blogs/the-need-for-autonomous-monitoring/1984-dashboard.jpg)

If you imagine monitoring in 5 years, do you really imagine that the future of monitoring is going to be us staring at dashboards and constantly configuring the monitoring tool to tell it what to look for? I don’t and believe there is a better way.

## Enter Autonomous Monitoring

Autonomous monitoring at its core uses Machine Learning to automatically detect incidents and correlate them to the root cause, completely unsupervised. This means you just point your stream of metrics, logs and traces to the monitoring tool, and it will figure out when you have an incident and show you all the information you need on one screen to resolve that incident quickly.

No more configuring alerts and dashboards to tell the monitoring tool what to look for, no more searching across multiple tools and GB’s of logs to try and identify the root cause. The monitoring tool does this for you increasing your rate of incident detection and substantially reducing your MTTR.

![The autonomous monitoring flow, which takes minutes: set up agents and exporters, get alerted, display the incident with root cause, resolve the incident](/imgs/blogs/the-need-for-autonomous-monitoring/autonomous-monitoring-flow.png)

Gartner came up with the category of AIOps in 2017, which is defined as Artificial intelligence for IT operations (AIOps), an umbrella term for the use of big data analytics, machine learning (ML) and other artificial intelligence (AI) technologies to automate the identification and resolution of common information technology (IT) issues.

On the surface this sounds very similar to Autonomous Monitoring, but in practice from what we’ve seen, all the vendors in the space are essentially Band-Aids on top of current monitoring tools. They can take all the output alerts from your existing monitoring tools and use ML to reduce the noise and correlate them. They essentially are a filter to cover up the root cause – that your monitoring tool isn’t fit for purpose in a noisy, dynamic environment.

Autonomous Monitoring is deeper than that. It doesn’t sit on top of other monitoring tools, which still need configuration to be told what to monitor. It collects the raw metrics, logs and traces directly from the environment, and runs ML on top of that data to automatically detect incidents and root causes – without any human supervision.

## Can It Actually Work?

Every field is getting disrupted by Machine Learning right now, and the hype around the promises it will deliver have never been higher. As a result, a lot of monitoring vendors have jumped on the bandwagon with promises that basically haven’t been delivered. I believe, at least in the monitoring space, we are definitely in what Gartner calls the “trough of disillusionment” when it comes to using ML with monitoring, because we’ve seen so many bad examples of it now.

Baron Schwartz from VividCortex did a [great talk](https://www.youtube.com/watch?v=4MocfHoZDrw) a few years ago on why he believes we’re fooling ourselves with promises of machine learning and anomaly detection being able to take over from humans. And for years I also believed the same thing, until recently.

There are two major challenges to overcome. Firstly, to be able to detect incidents completely unsupervised, the ML needs to work across every single metric, log and trace as they’re ingested in real time. This presents a huge scaling problem for most environments today, as this can result in billions of samples per environment each day. As a result, the existing solutions allow you to apply anomaly detection algorithms to specific metrics, but this still requires a human to setup alert rules telling the system what to look for.

Secondly, because most solutions today do anomaly detection on specific events or metrics defined in an alert rule, they alert at a very granular level. At the level of a single metric or alert, things can get very noisy, and this results in users who tried the existing approaches getting spammed by their monitoring system and coming to the conclusion that ML anomaly detection doesn’t work.

However, after the “trough of disillusionment” comes the “slope of enlightenment”.

I’ve been consulting on Product Strategy with Zebrium recently. Zebrium is a streaming log analysis tool that looks at streams of logs across your environment, and applies fast and performant anomaly detection across every stream as it’s ingested. Like I said before, this can be noisy. However, they then do another level of anomaly detection across all the anomalies, looking for bursts of anomalies to detect an incident, and then use the anomalies in every log stream to find the root cause.

This approach is working really well in testing and with initial customers, reliably detecting incidents, including “unknown unknowns”, and the root cause with around 70% accuracy. While this still has some way to go, you can imagine it eventually becoming good enough to detect an incident as soon as it happens, along with its root cause, without any alert rules or dashboards telling it what to look out for, one day realising the vision of autonomous monitoring.

![How Zebrium works: raw log streams go through an automated parser, then anomaly detection on event types, pattern recognition on the anomalies, and root cause analysis, before an incident is raised. User feedback on incidents goes back into the pattern recognition.](/imgs/blogs/the-need-for-autonomous-monitoring/zebrium-incident-detection.svg)
