"""Forecast 24 hours of electricity demand with CastMind-M1 and the public Harness.

Adapted from Context is Key (CiK), ElectricityIncreaseInPredictionWithDistractorWithDates,
seed 4. The heat wave, festival and reference spike are simulated.
https://github.com/ServiceNow/context-is-key-forecasting
Load data adapted from A. Trindade, ElectricityLoadDiagrams20112014 (UCI, CC BY 4.0).
https://doi.org/10.24432/C58C86  |  https://creativecommons.org/licenses/by/4.0/
"""

import json
from datetime import datetime, timedelta
from statistics import fmean
from urllib.request import Request, urlopen

from castmind import AnchorConfig, PriorAnchorRunner, V7Resources, run_v7_case_sync


def main():
    start = datetime(2013, 12, 18, 5)
    hours = [(start + timedelta(hours=i)).isoformat() for i in range(-120, 24)]
    task = {
        "dataset": "CiK", "domain": "power_load", "frequency": "1h",
        "origin_time": start.isoformat(),
        "axis": {"kind": "timestamp", "history": hours[:-24], "forecast": hours[-24:]},
        "history": {"name": "Electricity load", "unit": "kW", "values": HISTORY},
        "contexts": [
            {"kind": "text", "name": "background", "visibility": "static",
             "value": "Hourly electricity demand in city A, in kW."},
            {"kind": "text", "name": "scenario", "visibility": "scenario",
             "value": "At 00:00 on December 19, a festival in cities B and C "
                      "will raise their demand to 7 times normal for one hour. "
                      "The festival does not affect city A. A heat wave in city A "
                      "will drive air conditioning use and bring local demand to "
                      "3 times normal from 00:00 to 01:00 on December 19."},
        ],
    }

    # Reuse a Chronos-3 Base forecast made from history alone.
    anchor = PriorAnchorRunner(
        AnchorConfig(anchor_model="chronos3_base"),
        predictor_fn=lambda task, config: {"values": PRIOR["q50"], "quantiles": PRIOR},
    )
    result = run_v7_case_sync(task, chat, resources=V7Resources(anchor_runner=anchor))
    if result["commit_origin"] != "explicit":
        raise RuntimeError("Harness fallback. Check the vLLM tool parser and server logs.")

    # The reference is used only for scoring after inference.
    initial = result["c0_values"]
    forecast = result["forecast_values"]
    print("Time (local)       Initial   CastMind-M1   Reference (kW)")
    for t, a, b, y in zip(hours[-24:], initial, forecast, REFERENCE, strict=True):
        print(f"{t[5:16].replace('T', ' ')}  {a:11.2f}  {b:12.2f}  {y:11.2f}")

    def mae(values):
        return fmean(abs(v - y) for v, y in zip(values, REFERENCE, strict=True))

    print(f"24h MAE (kW)    Initial: {mae(initial):.2f}    CastMind-M1: {mae(forecast):.2f}")


def chat(request):
    payload = {
        "model": "CastMind-M1", "temperature": 0,
        "messages": request["messages"], "tools": request["tools"],
        "max_tokens": request["max_tokens"], "tool_choice": "auto",
        "chat_template_kwargs": {"enable_thinking": request["thinking"]["type"] == "enabled"},
    }
    req = Request("http://127.0.0.1:8000/v1/chat/completions",
                  data=json.dumps(payload).encode(), headers={"Content-Type": "application/json"})
    with urlopen(req, timeout=900) as response:
        reply = json.load(response)
    msg = reply["choices"][0]["message"]
    if msg.get("reasoning_content") is None and msg.get("reasoning") is not None:
        msg["reasoning_content"] = msg["reasoning"]
    return reply


# All data for this example is embedded so inference can run offline.
HISTORY = [
    91.8673, 92.0924, 93.9443, 95.7889, 92.9137, 92.0798, 92.0443, 91.8471,
    92.0824, 91.9883, 92.0566, 92.0443, 93.8459, 93.0468, 94.9191, 96.2061,
    95.0964, 95.0061, 95.869, 96.0073, 94.0213, 95.8389, 96.2962, 94.0525,
    96.2255, 95.8517, 95.2179, 83.8187, 86.9132, 84.0723, 89.0064, 95.6858,
    93.8527, 95.1116, 96.2782, 93.1219, 91.9632, 94.1061, 91.8476, 92.0679,
    88.8205, 94.9988, 91.9826, 92.1069, 91.9596, 93.1602, 91.9738, 94.1115,
    96.1048, 95.7547, 93.005, 84.0048, 85.8962, 84.0239, 83.8061, 85.0741,
    94.0679, 94.04, 95.33, 93.0469, 92.009, 91.9024, 92.0396, 91.8719,
    92.1695, 92.9137, 92.0211, 84.2652, 84.1551, 85.0323, 85.1839, 84.9927,
    85.106, 91.0025, 95.8794, 96.0573, 88.1245, 84.9539, 105.8538, 104.9296,
    103.6829, 106.919, 94.8567, 93.2695, 93.9247, 92.7944, 93.116, 91.9767,
    92.0065, 94.0251, 96.0279, 98.9501, 96.1272, 94.0697, 91.9339, 83.9772,
    84.8742, 87.0374, 90.0984, 93.0867, 92.0819, 91.9831, 93.2104, 95.9724,
    95.004, 94.9552, 97.0108, 95.968, 92.2708, 92.0567, 92.7758, 93.9422,
    94.8113, 92.1172, 97.1831, 101.9399, 97.0817, 91.972, 92.0544, 88.2308,
]

# Chronos-3 Base input quantiles. q50 is the initial forecast.
PRIOR = {
    "q10": [
        84.3489, 84.4914, 85.2255, 84.2671, 84.0337, 83.2973, 84.5902, 85.3645,
        86.5269, 86.618, 86.6852, 86.1944, 85.8803, 85.7218, 85.705, 85.3868,
        84.9017, 84.6706, 84.7784, 84.2555, 83.5641, 83.1175, 82.8185, 81.4792,
    ],
    "q25": [
        86.2475, 87.3818, 88.8714, 88.3617, 87.9523, 87.3521, 89.1306, 90.1523,
        91.3693, 91.4858, 91.5084, 91.076, 91.1437, 91.1107, 91.1181, 91.0415,
        90.1991, 90.323, 90.5535, 90.5259, 89.622, 89.1121, 88.6457, 87.2077,
    ],
    "q50": [
        88.4204, 90.4213, 92.1255, 92.12, 91.7285, 91.4842, 93.004, 93.9811,
        94.0937, 94.1668, 94.102, 93.49, 92.9991, 92.9291, 92.9209, 92.9418,
        93.1235, 93.401, 93.9309, 94.4826, 93.8061, 93.352, 92.9829, 92.1183,
    ],
    "q75": [
        91.1204, 93.2809, 94.8442, 95.0742, 94.5571, 94.6497, 96.2499, 97.5763,
        97.3883, 97.4905, 97.3661, 96.3887, 95.9288, 95.8509, 95.9247, 96.0131,
        96.4013, 96.8497, 97.8689, 98.899, 97.8726, 97.3612, 96.9806, 96.4614,
    ],
    "q90": [
        93.7571, 95.9933, 97.6883, 98.1877, 98.1168, 98.5176, 100.6239, 102.7399,
        102.3376, 102.6227, 102.5843, 101.3728, 101.3679, 101.3994, 101.7056, 102.0784,
        102.3601, 103.1852, 104.8802, 106.7057, 105.72, 105.0833, 104.5296, 103.9508,
    ],
}

REFERENCE = [
    83.5794, 82.5159, 85.8645, 85.6217, 92.8109, 96.2354, 94.1802, 89.6339,
    93.2527, 93.5082, 95.5469, 93.5939, 95.358, 95.2176, 96.3645, 96.0235,
    94.1853, 93.6459, 92.9735, 286.6706, 91.6497, 90.9277, 92.0465, 94.4213,
]


if __name__ == "__main__":
    main()
