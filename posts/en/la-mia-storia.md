---
title: "My story: from Minecraft to Software Engineer"
slug: "la-mia-storia"
category: "engineering-leadership"
description: "My journey as a Software Engineer: from my first Minecraft mods to sole technical lead of an international e-commerce platform with over 500,000 products in 40 languages, and on to projects in AI and multi-tenant SaaS."
image: "https://matteocigognini.it/images/posts/la-mia-storia/cover.webp"
author: "cigognini.matteo"
tags: []
date: "2026-11-30"
---

# My story: from Minecraft to Software Engineer

![My story as a Software Engineer](https://matteocigognini.it/images/posts/la-mia-storia/cover.webp)

I like taking a business problem, understanding it inside out and shipping it to production with my own hands: from the idea to the deploy, and then sticking around to keep it running. In this article I tell how I got here and what I've built over eight years of work on one large project.

---

## At a glance

- **8 years** on the same project, as the sole technical lead
- **500,000+ products** in the catalog
- **40 languages** and several European markets, each with its own currency and VAT rates

---

## 2009 – Wanting to know "what's behind it"

I was nine when I discovered **Minecraft** and, soon after, the world of mods. Playing wasn't enough: I wanted to understand how it worked and change it. I spent hours trying and trying again until something worked. That was my first contact with programming logic, and with a habit I still have today: not stopping until I've understood a problem all the way down.

---

## 2014–2019 – Technical education

At **ITIS G. Feltrinelli**, a technical high school, I studied **Computer Science and Telecommunications**, and that's where I realised programming could become a job. In 2017 I earned the **Cisco IT Essentials** certification.

During those years I built my first websites, my first web apps and a few small mobile apps. The harder the challenge, the more fun I had. And in 2018, before I had even graduated, I started working.

---

## 2018 – Today: from a web project to an entire infrastructure

In 2018 I joined a small company in the home-materials e-commerce business. I took over an existing web project and, year after year, rewrote it and grew it until it became **the entire technical infrastructure of an international retailer**.

I was (and still am) the only developer. That means I designed, wrote, deployed and maintained every component myself. Today my role is **Software Engineer & Technical Owner**: I don't just write code, I make the architectural decisions and I'm accountable for how the whole system runs.

### International e-commerce at scale

A catalog of over **500,000 products in 40 languages**, across several European markets with different currencies and VAT rates. The storefront is built with **Next.js and React**, with server-side rendering, caching, multi-market support, technical SEO and structured data. With a catalog this size, optimising queries and caching isn't a detail: it's the difference between a site that holds up and one that falls over.

### A custom-built order management system

The order management system, written in **PHP 8**, covers the full lifecycle of an order: from payment to procurement, from the warehouse to multi-carrier shipping, all the way to invoicing, returns and refunds.

This is where I learned how much precision matters when software handles money: amounts are stored as **integer minor units** to avoid rounding errors, and every order has a full **event timeline** and **audit trail**. Tax and shipping documents are generated automatically.

### Catalog and automation

- Managing and updating a very large, multilingual catalog
- Promotional campaigns and automated emails
- Automated product image processing

### Cloud and infrastructure

I independently run the **REST APIs** and the infrastructure on **AWS**, with constant attention to service continuity: releases go out with no downtime for users.

### Integrations and security

I've integrated online payments, server-side marketing tracking, analytics and reviews, in compliance with **GDPR**. On the security side I apply the good practices an e-commerce business needs: secure session handling and protection against abusive access.

### Quality first

One of the pieces of work I'm proudest of is a **systematic audit of the order flow**: I found and fixed **25 anomalies**, analysing the business impact of each one. It's the kind of work nobody sees from the outside, but it's what separates a system that "works most of the time" from one you can trust.

---

## 2026 – AI and SaaS products

After eight years building software for a single business, I started turning that experience into new products.

### AI assistant for the e-commerce catalog

A **conversational assistant** that lets customers search for products in natural language, built with **Next.js, TypeScript and the OpenAI APIs**. It uses **tool calling** to query the catalog and streams its answers. Conversations are collected and analysed in a dedicated **analytics dashboard**, to understand what customers are really looking for.

### be-shoppy

A **multi-tenant SaaS e-commerce platform**, built with **Laravel 13, Next.js 16, TypeScript and MySQL**. The architecture is **database-per-tenant**, with automatic store provisioning and dynamically registered connections. The admin API and the storefront API are separate, the management panel is written in TypeScript, and the CSV product import detects the separator on its own. In short, it's everything I've learned in eight years of e-commerce, turned into a product.

In my day-to-day work I use tools like **Claude Code** and **Codex**: they let me move faster on the repetitive parts and spend more time on architecture and quality.

---

## How I work

- **Full ownership.** I handle the entire software lifecycle: analysis, development, deployment, monitoring and maintenance.
- **Handling emergencies.** When a critical order or service gets stuck, I step in right away; then I analyse the root cause so it doesn't happen again.
- **Several fronts at once.** I plan and coordinate multiple projects in parallel without letting quality slip.
- **Collaboration.** I work every day with suppliers and logistics partners, with a positive attitude and a genuine wish to help others.

All strictly fuelled by a cup of **coffee** ☕ and the right playlist 🎧.

---

## The technologies I use today

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind, SSR/SSG, i18n, technical SEO
- **Backend:** PHP 8 (CodeIgniter 4, Laravel), Node.js, Express, REST APIs, multi-tenancy
- **Database:** MySQL, PostgreSQL, schema design and migrations
- **Cloud & DevOps:** AWS, nginx, Vercel, Supabase, Docker, Git
- **AI:** OpenAI Responses API, tool calling, streaming, Claude Code, Codex

---

## What's next

The common thread in my story has always been the same: building software that directly drives the business, where payments, invoicing, inventory and logistics have to work without mistakes. The next step is bringing this experience to bigger products and teams, while I keep learning.

If you work on similar projects or just want to chat, [message me on LinkedIn](https://www.linkedin.com/in/cigognini-matteo).
