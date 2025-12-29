# GitHub Copilot Instructions – Project Guide

## Purpose

This repository uses **GitHub Copilot Custom Instructions** to standardize how Copilot generates code, suggestions, and fixes for our Playwright E2E automation framework.

The goal is simple:
- Reduce inconsistent Copilot output
- Prevent architectural violations
- Align AI-generated code with existing project standards

This file explains **what the Copilot instructions are**, **why they exist**, and **how to use them correctly**.

---

## What Is `copilot-instructions.md`

The file:

contains **rules and guidance specifically for GitHub Copilot Chat in VS Code**.

GitHub Copilot automatically reads this file and uses it as **persistent context** when:
- generating test code
- suggesting fixes
- explaining existing code
- helping debug flaky tests

Think of it as:
> Coding standards, but for AI instead of humans.

---

## What This File Is NOT

To avoid confusion:

- ❌ Not a replacement for README
- ❌ Not runtime configuration
- ❌ Not used by Playwright directly
- ❌ Not enforcing rules via tooling or CI

This file **does not change test behavior**.  
It only influences **Copilot’s responses**.

---

## Why We Use Copilot Instructions

Without instructions, Copilot tends to:
- write Playwright code directly inside test specs
- ignore existing Page Object Models
- invent new patterns or helpers
- refactor files beyond the scope of the request

With instructions:
- Copilot follows Page Object + Factory patterns
- Generated code matches existing naming and logging styles
- Suggestions are more consistent across engineers
- Less manual cleanup after accepting Copilot output

In short: **less noise, more signal**.

---

## When Copilot Instructions Apply

Copilot Instructions are used when:
- Using **Copilot Chat** in VS Code
- Asking Copilot to:
  - write or extend tests
  - fix or debug tests
  - explain project code
  - suggest improvements

They are **not guaranteed** to affect:
- inline autocomplete suggestions
- Copilot used outside VS Code

---

## How to Use Copilot Correctly in This Repo

### 1. Do NOT restate project rules in every prompt

You do **not** need to say:
- “use Page Object Model”
- “don’t hardcode selectors”
- “follow our architecture”

Those rules are already defined in `copilot-instructions.md`.

Focus your prompt on **what you want**, not **how the framework works**.

---

### 2. Be explicit about intent and scope

Good prompt:
> “Add a new Luxcrime checkout test for failed payment using existing page objects.”

Bad prompt:
> “Can you improve this test?”

Copilot follows instructions better when the task boundary is clear.

---

### 3. Trust the rules, but review the output

Copilot is still an assistant, not an authority.

Always:
- review generated code
- confirm selectors and assertions
- ensure changes match test intent

The instructions reduce risk, they do not eliminate it.

---

## Can I Change `copilot-instructions.md`?

Yes, but treat it like shared configuration.

Guidelines:
- Changes should reflect **actual architecture**, not future ideas
- Avoid personal preferences unless agreed by the team
- Prefer small, intentional updates over frequent rewrites

If unsure, discuss changes before merging.

---

## Common Questions

### “Does this affect CI or production?”
No. This file only affects Copilot behavior in the editor.

### “What if I don’t use Copilot?”
No impact. You can ignore it safely.

### “Can Copilot still make mistakes?”
Yes. This file reduces mistakes, it does not prevent them entirely.

---

## Summary

- `copilot-instructions.md` standardizes AI behavior
- It helps Copilot respect our Playwright architecture
- It reduces inconsistent or destructive suggestions
- It is safe, non-intrusive, and editor-only

If you use Copilot in this repo, **you benefit automatically**.

---

## Related Files

- `.github/copilot-instructions.md` – rules for Copilot
- `playwright.config.js` – test runtime configuration
- `/pages` – Page Object Model
- `/tests` – test specifications

---

If something feels unclear or Copilot behaves unexpectedly,  
the first place to check is **`copilot-instructions.md`**.