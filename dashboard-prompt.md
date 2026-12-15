# Prompt: build the EMHASS battery dashboard in your own Home Assistant

This prompt lets Claude build the home battery dashboard from the screenshot in **your** Home Assistant, with **your** sensors, battery and electricity prices.

![The dashboard](emhass-dashboard.webp)

## Before you start

- Claude with access to your Home Assistant: the Claude desktop app (Code tab) or Claude Code, with a Home Assistant MCP server connected, for example [ha-mcp](https://github.com/homeassistant-ai/ha-mcp).
- Your Home Assistant `config` folder reachable from your computer, for example through the **Samba share** app.
- A recent backup of Home Assistant.
- A home battery in Home Assistant. EMHASS is needed for the planned lines, the solar forecast and the "Calculate plan" button. Without it, the rest still works.

## How to use it

1. Start a new session.
2. Attach the screenshot `emhass-dashboard.webp`. If you also received `stream-energy-card.js`, attach that too: the result will be much closer to the original and you need fewer corrections.
3. Copy everything in the block below and paste it in.

---

````text
Build the home battery dashboard from the attached screenshot in MY Home Assistant, as
one custom Lovelace card in JavaScript (a single .js file, no build step, no libraries).

The screenshot comes from someone else's home. Use it for the LOOK AND LAYOUT only.
Every value, entity ID, device, brand name, currency, capacity and price must come from
my own Home Assistant. My setup can be completely different.

If I also attached stream-energy-card.js, use it as the starting point. Its entity IDs
(the DEF object), capacity, price format ("Zonneplan"), currency and texts belong to
the original owner: replace all of them with mine.

## Rules

- Never guess or invent an entity ID. Look it up and check its current state, unit and
  state_class.
- Never copy a number from the screenshot into the card.
- All entity IDs and the battery capacity go in the card's YAML configuration, not
  hard-coded in the JavaScript.
- If I do not have the data for something, tell me, and then hide that tile, line or
  panel. Do not show zeros or fake data.
- Ask me before you overwrite or change any existing file, helper, view or automation.
- Do not restart Home Assistant without asking. Never ask me for passwords or tokens.

## Step 1: find my data

Search my Home Assistant for the following. Then show me ONE table with: what it is for,
the entity you picked, its current value and unit, and anything you are unsure about.
Wait until I confirm it.

Live values:
- Battery charge level (%) - required
- Battery power: either one signed sensor, or separate charge and discharge sensors.
  Find out which sign means charging. - required
- Grid import and export power (or one signed grid sensor) - required
- Solar production power - if I have solar panels
- House usage WITHOUT the battery. If there is no sensor for it, calculate it:
  grid import - grid export + solar + battery discharge - battery charge, never below 0.
- Battery temperature, health, cycles, voltage, maximum charge level, minimum discharge
  level, operating mode, expansion battery charge level - all optional
- Maximum grid input and output power, scheduled charge and discharge power, target
  level and their on/off switches - all optional

Energy counters (kWh, state_class total or total_increasing, used for history):
- Grid import, grid export, solar production, battery charged, battery discharged
- Battery energy charged from solar - optional
If a counter is missing but the power sensor exists, offer to create an Integral helper.

Electricity price:
- Find my price integration (for example Nord Pool, Tibber, ENTSO-e, Zonneplan, Octopus,
  Amber, or a fixed tariff).
- Look at the real attributes of the price sensor to learn how the forecast is stored:
  field names, time format, unit or scale, hourly or quarter-hourly, tax included or not.
- Convert it in one function in the card to a list of {start time, price per kWh}.
- Use my currency. Also look for today's lowest and highest price and their times; if
  there are no sensors for that, calculate them from the forecast.
- With a fixed tariff, leave out the price chart and use the fixed price for the savings.

EMHASS (optional):
- Planned charge level: usually sensor.soc_batt_forecast, attribute
  battery_scheduled_soc (list of date + soc_batt_forecast).
- Solar forecast: usually sensor.p_pv_forecast, attribute forecasts (list of date +
  p_pv_forecast, in watts).
- The automation that starts a new plan. Ask me which one it is.
Check the real names and attributes in my system.

Also ask me for the usable battery capacity in kWh if no sensor reports it.

Check units everywhere: W or kW, Wh or kWh, and 0-1 or 0-100 for percentages. If grid
import and export are both above 0 at the same time (common with three-phase meters),
use the net value (import - export).

Check that all these entities are recorded. Entities excluded in the recorder settings
give empty or flat charts; tell me which ones.

## Step 2: create the helpers for the savings

Use my entity IDs. Create them through the Home Assistant connection and tell me which
ones you created. "Price" is the current price per kWh.

1. Template sensor "Battery saving rate" (currency/h, state_class measurement):
   (battery discharge W - battery charge W) / 1000 * price
2. Template sensor "Grid cost rate" (currency/h, state_class measurement):
   (grid import W - grid export W) / 1000 * price
3. Integral helpers "Battery saving total" and "Grid cost total" on those two:
   method left, precision 3, max sub-interval 5 minutes, device class monetary.
4. Utility meter helpers: "Battery saving today" (daily), "Battery saving month"
   (monthly) and "Grid cost today" (daily).

Give the template sensors an availability template, so a missing price or power sensor
does not count as 0. The savings start counting on the day the helpers are created.

## Step 3: the card

Look: dark theme. Page #06101a, panels with a gradient #0c1a28 to #09141f, a thin border
#17293b and rounded corners, text #dfe8f1, muted text #7f93a6. Grid blue #2f9bff, solar
yellow #f6c343, battery green #2ee07a, home amber #f5b82e, losses red #ef5350, export
purple #a371f7. Font Rajdhani. Icons with ha-icon (Material Design Icons). Draw all
graphics as inline SVG.

Layout from top to bottom. Below 1100 px width, everything stacks in one column.

A. Header: back button, "EMHASS", divider, a small Home Assistant logo followed by
   "Home Assistant", with "Home Energy Management" under it. In the middle a "Calculate plan" button that triggers my EMHASS
   automation (show "Plan started" for 5 seconds). On the right date, time and an
   Online/Offline badge based on whether the battery sensor is available.

B. Three panels (width about 44 / 21 / 33):
   1. Energy flow (live): an isometric house with solar panels on the roof, lit windows
      and a battery unit on the wall, with four glowing boxes: Solar (top left), Home
      (top right), Battery (bottom left), Grid (bottom right). Animated dashed lines
      between the boxes and the house, moving in the direction of the power. Below 20 W
      a line stands still. Show W, or kW from 1000 W. The values must always fit in
      their boxes, also something like 12.34 kW. Leave out solar if I have none.
   2. Battery: status pill (Charging / Discharging / Idle), a large ring with the charge
      level (red below 20%, amber below 40%, else green), stored / total kWh, time until
      full or empty, tiles for power, temperature, health, cycles, max charge and min
      discharge, and the operating mode.
   3. Energy & savings: saving today in large green figures; a small table with cost
      without battery (= grid cost + saving), actual grid cost and battery saving; this
      month, since start, estimated per year (month / day of month * 365); current,
      lowest and highest price; and a day picker (previous, date, next, Today). The day
      picker changes the savings, the energy flow diagram and all charts.

C. Daily energy flow, a full-width Sankey diagram in kWh. Left: Grid (with its cost),
   Solar, From storage. Middle: Battery. Right: Home (with % from battery), Export,
   Still in battery, Losses. Calculate from the day's totals:
     chargeSolar = charged-from-solar counter, limited to 0..charged
                   (no counter: estimate it from the solar surplus over the day)
     chargeGrid  = charged - chargeSolar
     delta       = (charge level end - charge level start) / 100 * capacity
     stored      = max(delta, 0)          drain = max(-delta, 0)
     losses      = max(charged + drain - discharged - stored, 0)
     export      = min(grid export, max(solar - chargeSolar, 0))
     solarHome   = max(solar - chargeSolar - export, 0)
     gridHome    = max(grid import - chargeGrid, 0)
     home        = gridHome + solarHome + discharged
   Hide flows below 0.01 kWh.

D. Three charts side by side:
   1. Home usage & battery SoC: home usage as a blue area (kW, left axis), actual charge
      level in green and planned charge level dashed amber (%, right axis).
   2. Battery charge / discharge: kWh per hour, charge up in green, discharge down in blue.
   3. Grid import / export: kWh per hour, import up in blue, export down in purple.

E. Three more charts side by side:
   1. Power: lines for battery charge, battery discharge, solar, house usage and grid
      (import - export, so export is below zero).
   2. Solar forecast vs actual: actual production as a yellow area, EMHASS forecast as a
      dashed white line. For the past use the forecast from the recorder statistics, for
      the rest of today the forecast attribute.
   3. Electricity prices: one bar per price period, coloured green (cheapest) to red
      (most expensive), the current period white, with planned (dashed amber) and actual
      (green) charge level on the right axis. The price axis runs from that day's lowest
      to its highest price. Show the current price next to the title.

F. Footer: max grid input, max grid output, scheduled charge, scheduled discharge,
   expansion battery, battery voltage, last update. Only the ones I have.

All charts:
- Run from 00:00 to 24:00.
- A dashed "now" line, for today only.
- Tapping a legend item hides or shows that series.
- Hovering shows a vertical line with the time and the values.

History:
- Use the websocket command recorder/statistics_during_period.
- For today use 5-minute statistics, so the current hour shows up right away (hourly
  statistics only appear after the hour has ended). Refresh every 5 minutes.
- Savings and grid cost of earlier days: the daily change in the statistics of "Battery
  saving total" and "Grid cost total", not the current value of the daily utility meters.
- For earlier days use hourly statistics. 5-minute statistics are deleted after a while,
  so fall back to hourly means for lines and prices.
- Past prices come from the statistics of the price sensor; this needs a state_class on
  that sensor. If it has none, tell me how to add it.

## Step 4: install

1. Save the card as www/battery-dashboard-card.js in my Home Assistant config folder.
   Ask me where that folder is if you cannot find it.
2. Register the resource /local/battery-dashboard-card.js?v=1 as a JavaScript module.
   After every later change, raise the number, or the browser keeps the old version.
3. Ask me which dashboard to use, then add a new view of type Panel with only this card
   and my entities in its configuration. Do not change the other views.

## Step 5: check your work

- Open the dashboard if you can, and look for errors in the browser console.
- Compare the live values with the entity states.
- Check that energy in and out of the Sankey add up.
- Go back one day and check that all charts fill in.
- Tell me what works, what you left out and why, and what you could not check.
- Remind me to reload with Ctrl+Shift+R.
````

---

## Changes later

Ask Claude in the same session. It updates the file and raises the number at the end of the resource URL. Then reload the page with **Ctrl+Shift+R**.

Made by Smart Home Junkie. Use at your own risk.
