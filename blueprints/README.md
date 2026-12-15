# EMHASS home battery blueprints for Home Assistant

Three Home Assistant blueprints that let [EMHASS](https://emhass.readthedocs.io/) plan your home battery and let Home Assistant carry out that plan.

| Blueprint | What it does |
|---|---|
| `emhass_calculate_plan.yaml` | Every 15 or 30 minutes, and one minute after Home Assistant starts: sends your electricity prices, the battery level and your house usage to EMHASS, and publishes a new battery plan. |
| `emhass_apply_plan.yaml` | Turns the plan into commands for your battery: work mode, charge or discharge task, and the power. Also charges from a solar surplus. |
| `emhass_emergency_stop.yaml` | When EMHASS has not published a new plan for too long, puts the battery back into a work mode of your choice, such as the smart mode of your battery brand. |

EMHASS does the thinking. It publishes a plan as a sensor (`sensor.p_batt_forecast`): one number per step, positive means discharge, negative means charge. The blueprints feed EMHASS and follow its plan.

> **Tested on one setup only.** These blueprints were built and tested on one installation (a plug-in home battery with charge and discharge tasks, SolarEdge solar panels and quarter-hourly dynamic prices from Zonneplan). Read what each blueprint does, make a backup first, and test before you trust it.

---

## Contents

1. [What you need](#1-what-you-need)
2. [Install the blueprints](#2-install-the-blueprints)
3. [Create the helper "House usage without battery"](#3-create-the-helper-house-usage-without-battery)
4. [Set up EMHASS](#4-set-up-emhass)
5. [Add the rest commands](#5-add-the-rest-commands)
6. [Create the automations from the blueprints](#6-create-the-automations-from-the-blueprints)
7. [Test before you trust](#7-test-before-you-trust)
8. [Troubleshooting](#8-troubleshooting)

---

## 1. What you need

**Software**

- Home Assistant 2024.10 or newer.
- The **EMHASS** app (called an add-on before Home Assistant 2026.2), installed and started.
- An integration for your battery brand that gives you, in Home Assistant:
  - a sensor with the battery level in percent,
  - a sensor with the battery power in watts,
  - a select entity for the work mode,
  - a switch for a charge task and a switch for a discharge task,
  - a number entity for the charge task power and one for the discharge task power,
  - a number or sensor with the highest charge level you allow.
- A sensor with your **grid power** (for example from a P1 meter).
- A sensor with your **solar production** in watts (optional, only if you have solar panels).
- A sensor with your **electricity prices for the coming hours**, as a list in one of its attributes. The blueprint is set up for the Zonneplan quarter-hourly tariff sensor by default, and you can change the format for other suppliers.

**Numbers to look up**

| What | Example |
|---|---|
| Usable battery capacity | 10048 Wh |
| Maximum charge power | 2500 W |
| Maximum discharge power | 800 W |
| Lowest and highest charge level you allow | 10% and 90% |
| Total power of your solar panels | 6.6 kWp |
| Tilt of your panels | 65 degrees |
| Direction of your panels (0 = north, 90 = east, 180 = south) | 75 degrees |

**In the app of your battery brand**

Create **one charge task and one discharge task** that cover the whole day, and leave them in place. The blueprint switches them on and off and sets their power. On some batteries a task cannot end at 23:59. If the last end time is 23:30, the battery follows its own behaviour between 23:30 and midnight.

---

## 2. Install the blueprints

Pick one of the two ways.

### Option A: import from GitHub (recommended)

1. In Home Assistant, go to **Settings > Automations & scenes > Blueprints**.
2. Click **Import blueprint**.
3. Paste the URL of the blueprint file in this repository, for example:

   ```
   https://github.com/smarthomejunkie/emhass-setup/blob/main/blueprints/emhass_calculate_plan.yaml
   ```

4. Click **Preview**, then **Import blueprint**.
5. Repeat for `emhass_apply_plan.yaml` and `emhass_emergency_stop.yaml`.

Or click the buttons below:

[![Import calculate plan](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fsmarthomejunkie%2Femhass-setup%2Fblob%2Fmain%2Fblueprints%2Femhass_calculate_plan.yaml) EMHASS: calculate plan

[![Import apply plan](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fsmarthomejunkie%2Femhass-setup%2Fblob%2Fmain%2Fblueprints%2Femhass_apply_plan.yaml) EMHASS: apply plan to home battery

[![Import emergency stop](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fsmarthomejunkie%2Femhass-setup%2Fblob%2Fmain%2Fblueprints%2Femhass_emergency_stop.yaml) EMHASS: emergency stop when plan is stale

### Option B: copy the files by hand

1. Download the three `.yaml` files from this repository.
2. Copy them to the folder `config/blueprints/automation/smarthomejunkie/` of your Home Assistant. Create the folder if it does not exist. You can use the **File editor** or **Samba share** app, or **Studio Code Server**.
3. Go to **Settings > Automations & scenes > Blueprints**. The three blueprints are now in the list. If not, reload the page.

---

## 3. Create the helper "House usage without battery"

EMHASS needs to know how much power your house uses **without** the battery. Otherwise it sees discharging as "less usage" and charging as "more usage".

The formula is:

> house usage = grid import - grid export + solar production - battery power

1. Go to **Settings > Devices & services > Helpers > Create helper > Template > Template a sensor**.
2. Name: `House usage without battery`.
3. State template. Replace the entity IDs with your own:

   ```jinja
   {{ [ states('sensor.grid_import_power') | float(0)
      - states('sensor.grid_export_power') | float(0)
      + states('sensor.solar_power') | float(0)
      - states('sensor.battery_power') | float(0), 0 ] | max }}
   ```

4. Unit of measurement: `W`. Device class: `Power`. State class: `Measurement`.
5. Save. You now have `sensor.house_usage_without_battery`. Check that the number matches what your house really uses.

Notes:

- The template above expects **charging to be positive** on your battery power sensor. If your battery reports charging as negative, change `- states('sensor.battery_power')` to `+ states('sensor.battery_power')`.
- Do you have one grid sensor that is positive for import and negative for export? Use that sensor and drop the export line.
- No solar panels? Drop the solar line.

---

## 4. Set up EMHASS

Open EMHASS in the sidebar and click the cog for **Configuration**. Leave everything you do not see below on its default value.

**Battery**

| Setting | Example | Notes |
|---|---|---|
| Enable Battery | on | Without this, EMHASS plans nothing for the battery |
| Battery total capacity | 10048 | Wh |
| Max battery charge power | 2500 | W |
| Max battery discharge power | 800 | W |
| Minimum / Maximum Battery charge percentage | 0.1 / 0.9 | 10% and 90% |
| Battery charge / discharge efficiency | 0.85 / 0.85 | Round trip about 72%, which is what my battery measured. With the default 0.95 EMHASS cycles the battery for price differences that the losses eat. To measure yours: energy out divided by energy in over a few days (with the same charge level at the start and the end), then take the square root |
| Battery SOC deficit threshold | 0.2 | Below 20% EMHASS gets a virtual penalty, so it charges instead of waiting for a cheaper moment that keeps moving away |
| Battery SOC deficit cost | 0.3 | Euro per kWh per hour below the threshold. A starting point, tune it for your house |

**Local**

| Setting | Value |
|---|---|
| Sensor power loads with no variable loads | `sensor.house_usage_without_battery` |
| Sensor power photovoltaic | your solar production sensor |

**Solar System (PV)**

| Setting | Example |
|---|---|
| Enable PV system | on (off if you have no solar panels) |
| Weather forecast method | `solar.forecast` |
| PV panel tilt | 65 |
| PV azimuth | 75 |

**System**

| Setting | Value |
|---|---|
| Optimization time step | 15 for quarter-hourly prices, 30 for hourly prices |

Save, then click the **key icon** in EMHASS and copy the **API token**. You need it in the next step.

---

## 5. Add the rest commands

The blueprints call two rest commands that talk to EMHASS. Home Assistant only lets you create these in YAML.

1. Add your EMHASS token to `secrets.yaml`. Keep the word `Bearer` and the space:

   ```yaml
   emhass_bearer: "Bearer PASTE_YOUR_TOKEN_HERE"
   ```

2. Add this to `configuration.yaml`. If you already have a `rest_command:` section, add only the two blocks under it.

   ```yaml
   rest_command:
     emhass_mpc:
       url: "http://5b918bf2-emhass:5000/action/naive-mpc-optim"
       method: post
       content_type: "application/json"
       timeout: 120
       headers:
         authorization: !secret emhass_bearer
       payload: >-
         {"prediction_horizon": 32,
          "solar_forecast_kwp": 6.6,
          "soc_init": {{ soc }}, "soc_final": 0.2,
          "load_power_forecast": {{ load }}, "load_cost_forecast": {{ prices }},
          "prod_price_forecast": {{ prices }}}
     emhass_publish:
       url: "http://5b918bf2-emhass:5000/action/publish-data"
       method: post
       content_type: "application/json"
       timeout: 120
       headers:
         authorization: !secret emhass_bearer
       payload: "{}"
   ```

3. Change these values to your own:
   - `5b918bf2-emhass` is the hostname of the EMHASS app. You find yours on the **Info** tab of the app.
   - `prediction_horizon` is the number of steps in the plan. 32 steps of 15 minutes is 8 hours. With 30-minute steps, use 16. **This number must equal "Number of steps" in the calculate plan blueprint.**
   - `solar_forecast_kwp` is the total power of your solar panels.
   - `soc_final` is the charge level (0.2 = 20%) EMHASS must reach at the end of the plan.
4. Go to **Tools > YAML** (called Developer tools before Home Assistant 2026.8), click **Check configuration**, then **Restart**. Rest commands need a restart the first time.

The `timeout: 120` matters. When the solar forecast service is slow, a calculation can take close to a minute.

---

## 6. Create the automations from the blueprints

Create the automations in this order. **Leave all three switched off** until you have tested them (step 7).

### 6.1 EMHASS: calculate plan

1. Go to **Settings > Automations & scenes > Blueprints** and click **EMHASS: calculate plan**.
2. Fill in:

| Field | What to fill in |
|---|---|
| Price sensor | Your price sensor, for example `sensor.zonneplan_current_quarter_hourly_electricity_tariff` |
| Battery level sensor (%) | The battery level sensor of your battery |
| House usage without battery (W) | `sensor.house_usage_without_battery` from step 3 |

3. Open **Price list format** if your prices do not come from Zonneplan:

| Field | Default (Zonneplan) | What it means |
|---|---|---|
| Attribute with the price list | `forecast` | The attribute that holds the list |
| Price field in each entry | `price_tax_included.amount` | Use dots for nested fields |
| End time field in each entry | `end_date` | Entries that already ended are skipped |
| Divide the price by | `10000000` | Use 1 if your price is already in euro per kWh |
| Repeat each price | `1` | 2 for hourly prices with 30-minute steps, 4 for hourly prices with 15-minute steps |
| Fallback price | `0.3` | Used when the sensor has no prices |

   Check your price sensor in **Tools > States** to see its attribute and field names.

4. Open **Planning**:

| Field | Default | What it means |
|---|---|---|
| Run every | 15 minutes | Match the Optimization time step in EMHASS |
| Number of steps | 32 | Must equal `prediction_horizon` in the rest command |
| Fallback house usage | 1000 W | Used when the usage sensor has no value |

5. Save it as `EMHASS: calculate plan` and switch it off for now.

### 6.2 EMHASS: apply plan to home battery

| Field | What to fill in |
|---|---|
| EMHASS battery plan sensor | Leave on `sensor.p_batt_forecast` unless you changed it in EMHASS |
| Battery level sensor (%) | Your battery level sensor |
| Maximum charge level (%) | The number or sensor with your highest charge level |
| Solar production (W) | Your solar sensor, or leave empty without solar panels |
| House usage without battery (W) | `sensor.house_usage_without_battery` |
| Work mode | The work mode select of your battery |
| Work mode to use while EMHASS is in control | The mode in which your battery follows the tasks, often `custom` |
| Charge task switch / Discharge task switch | The switches of the two tasks from the app of your battery brand |
| Charge task power / Discharge task power | The number entities that set the task power |

Under **Limits and tuning** you set the maximum charge and discharge power, the power step your battery accepts, the minimum solar surplus to charge from, and how much the power must change before the battery gets a new command. The defaults are 2500 W, 800 W, 50 W, 150 W, 200 W and 100 W.

**Stop following a plan older than** (default 75 minutes) must be the same as in the emergency stop. Otherwise this automation takes control back right after an emergency stop.

Save it as `EMHASS: apply plan to home battery` and switch it off for now.

Good to know:
- Only one task is ever on. The charge task is always switched off before the discharge task is switched on, and the other way round. On some batteries the charge task wins when both are on, even at 0 W.
- "Rest" means: charge task on at 0 W, discharge task off.

### 6.3 EMHASS: emergency stop when plan is stale

| Field | What to fill in |
|---|---|
| EMHASS battery plan sensor | `sensor.p_batt_forecast` |
| Work mode | The work mode select of your battery |
| Work mode while EMHASS is in control | The same mode as in 6.2, often `custom` |
| Work mode to fall back to | The smart mode of your battery brand, or type the option name your battery uses |
| Plan is stale after | 75 minutes, the same as in 6.2 |
| Check every | 15 minutes |

Save it as `EMHASS: emergency stop when plan is stale` and switch it off for now.

---

## 7. Test before you trust

1. Open **EMHASS: calculate plan** and click **Run actions**. Wait about a minute.
2. Check in **Tools > States** that `sensor.p_batt_forecast` exists. Open its attributes: `battery_scheduled_power` holds the plan, one value per step.
3. Check the log of the EMHASS app. You should see `optim_status` set to `Optimal`. An HTTP 401 error means the token is wrong. Look for the word `Bearer` and the space after it.
4. Does the plan make sense? With falling prices, expect discharging now. With rising prices, expect charging first.
5. Switch on **apply plan** and **emergency stop**, then **calculate plan**.
6. Watch at least two planning rounds. Does the battery do what the plan says, within about 200 W? Check the traces of the apply automation: most runs stop right after the variables when nothing needs to change. That is on purpose.

---

## 8. Troubleshooting

| Problem | Cause and fix |
|---|---|
| The battery does nothing when the plan says discharge | The charge task is still on. On some batteries the charge task wins, even at 0 W. Check the two task switches. |
| `sensor.p_batt_forecast` is gone | EMHASS publishes it from outside Home Assistant, so it disappears after a restart. Calculate plan runs one minute after Home Assistant starts and brings it back. If it is still missing, run calculate plan by hand. The emergency stop covers the gap. |
| HTTP 401 in the log | The token is wrong. `secrets.yaml` must say `"Bearer <token>"`. |
| Time-out on the solar forecast | Forecast.Solar allows about 12 requests per hour. Do not run test calculations in quick succession. |
| The battery charges at night for no clear reason | `soc_final` in the rest command forces EMHASS to end at that level. Lower it, or accept it. |
| The battery sits at its minimum all night | The cheapest moment keeps moving forward with the planning window. The soft floor (Battery SOC deficit threshold and cost) fixes that. |
| The house usage helper jumps around | The sign of the battery power is the wrong way round. See step 3. |
| The plan has fewer steps than expected | The number of steps in the blueprint and `prediction_horizon` in the rest command must be the same. |

---

Made by Smart Home Junkie. Use at your own risk.
