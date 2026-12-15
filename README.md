# EMHASS home battery setup for Home Assistant

[![Watch the video: I made my battery smarter with EMHASS](emhass-video-thumbnail.webp)](https://youtu.be/vUcSQza2PVk)

**Watch the video on YouTube: [I made my battery smarter with EMHASS](https://youtu.be/vUcSQza2PVk)**

Let [EMHASS](https://emhass.readthedocs.io/) plan when your home battery charges and discharges, and follow it on a dashboard. You do this with two prompts: you give them to an AI assistant, and it guides you through the work.

| Step | Prompt | What you get |
|---|---|---|
| 1 | [EMHASS-setup-prompt.md](EMHASS-setup-prompt.md) | EMHASS installed and configured, and automations that control your battery |
| 2 | [dashboard-prompt.md](dashboard-prompt.md) | The battery dashboard, built with your own sensors |

![The dashboard](emhass-dashboard.webp)

## What you need

- A home battery that Home Assistant can read and control.
- Claude with access to your Home Assistant: the Claude desktop app (Code tab) or Claude Code, with a Home Assistant MCP server connected, for example [ha-mcp](https://github.com/homeassistant-ai/ha-mcp).
- For the dashboard: your Home Assistant `config` folder reachable from your computer, for example through the **Samba share** app.
- A recent backup of Home Assistant.

## Step 1: set up EMHASS

1. Open [EMHASS-setup-prompt.md](EMHASS-setup-prompt.md).
2. Copy **everything below the first horizontal line**.
3. Start a new session with your assistant, paste it and send it.
4. Answer the questions. The assistant works in phases and asks your permission before it changes anything.

No connection to Home Assistant? You can still use this prompt: the assistant then gives you the steps and YAML to enter yourself.

## Step 2: build the dashboard

At the end of step 1 the assistant asks whether you want the dashboard too. Say yes and attach the files it asks for, or do it later:

1. Start a new session.
2. Attach [emhass-dashboard.webp](emhass-dashboard.webp) and [stream-energy-card.js](stream-energy-card.js).
3. Open [dashboard-prompt.md](dashboard-prompt.md), copy the whole text block under "How to use it", paste it and send it.
4. Check the list of sensors the assistant found, and confirm it.
5. When it is done, reload your dashboard with **Ctrl+Shift+R**.

You can run this step without step 1. The planned lines, the solar forecast and the "Calculate plan" button then stay hidden, because they need EMHASS.

## Prefer to do it by hand?

The three automation blueprints come with step-by-step instructions, so you do not need an AI assistant for those. See the next section for the download.

## Download the blueprints

The blueprints are not stored in this repository. You can download them from Ko-fi:

**[Download the EMHASS blueprints on Ko-fi](https://ko-fi.com/s/da47fe47ac)**

The download contains three blueprints and a readme that explains every step:

1. **EMHASS: calculate plan**: collects your prices, battery level and house usage every 15 minutes, sends them to EMHASS and publishes the plan.
2. **EMHASS: apply plan to home battery**: reads the plan and tells your battery what to do.
3. **EMHASS: emergency stop when plan is stale**: puts the battery back in the manufacturer's mode if no new plan arrives.

To install them, place the three `.yaml` files in the `config/blueprints/automation/` folder of your Home Assistant, then go to **Settings > Automations & Scenes > Blueprints** and create an automation from each one.

---

Made by Smart Home Junkie. Use at your own risk.
