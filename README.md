# Gungnir

**One Trajectory, Whole-Body Control**<br>
*Making Humanoids as Easy for AI Agents to Control as Robot Arms*

> **Trial model only.** The model in this repository is neither the final Gungnir model nor the model used for the paper’s writing and trajectory-tracking evaluations.

[中文使用说明](README.zh-CN.md) · [Download ZIP](https://github.com/NPCLEI/Gungnir/archive/refs/heads/main.zip) · [Kitchen files](kitchen/)

Select one wrist or ankle, move its target, and watch the G1 coordinate its whole body. In the kitchen you can also walk, turn, change height, rotate a wrist and operate both grippers. MuJoCo and ONNX Runtime Web run locally in your browser. This is a simulation with no hardware connection.

## Run locally

Use desktop Chrome or Edge with hardware acceleration enabled. You need Python 3 to serve the files. No Python packages, Node.js, GPU inference setup, account or API key are required to run the extracted demo.

```sh
git clone https://github.com/NPCLEI/Gungnir.git
cd Gungnir
python -m http.server 8000 --bind 127.0.0.1
```

If you downloaded the ZIP, extract it first and run only the last command in the folder containing `index.html` and `kitchen/`. On Windows you can use `py -3` in place of `python`, and on macOS or Linux you can use `python3`. Keep the terminal open while using the demo. Press Ctrl+C there to stop the server.

- [Open the kitchen](http://127.0.0.1:8000/kitchen/) for the interactive simulation.
- [Visit the project page](http://127.0.0.1:8000/) for the method, [films](http://127.0.0.1:8000/#films) and [trajectory explorer](http://127.0.0.1:8000/#atlas).

## Try a task

1. In the kitchen, choose **Open drawer** or **Move shaker**. Wait for **LIVE**. The first start loads about 68 MB of assets from the server.
2. Watch the front and wrist views. The example sends preset joystick and gripper inputs. The policy and physics engine compute the motion as it runs.
3. Choose **Take control**, drag a stick or press a movement key to take over. Tap **V** to switch cameras. Press **Space** to pause or resume.
4. For free control, choose a starting location and click **Start control**. Try a short step with **W**, press **1** to select the right wrist, then tap **R** to raise its target. Use **G** to toggle the right gripper. Use **Restart** to recover after a fall or rerun a task from its button.

## Controls

| Input | Walk | Endpoint |
| --- | --- | --- |
| W A S D / arrow keys / left stick | Move forward, back or sideways | Move the target horizontally |
| R / X or Shift + ↑ / ↓ | Raise / lower body | Raise / lower target |
| Q / E | Turn | Wrist roll |
| Shift + Q / E or Shift + ← / → | Turn | Wrist yaw |
| 1 / 2 / 3 / 4 | Select right wrist / left wrist / right ankle / left ankle | Select the same endpoints |
| 5 / M | Walk / toggle modes | Walk / toggle modes |
| C / F | Select first endpoint / — | Cycle endpoints / realign target |
| Z / G | Toggle left / right gripper | Toggle left / right gripper |
| V / Space | Cycle cameras / pause | Cycle cameras / pause |

The right stick controls height vertically and either turning or wrist roll horizontally. Ankle targets accept position commands only. Switching tabs pauses the simulation. Click the viewport and press Space to resume.

## What runs here

The browser trial is based on **fix62, update 14,250**, which the paper also uses for its kitchen simulations. The writing and trajectory-tracking comparisons use **fix81, update 31,750**. This repository does not include that checkpoint. Do not report demo results as paper benchmark scores.

At each 20 ms control step, the policy uses commands, joint feedback and inertial measurements. The camera views are for the operator. No external motion capture is needed. The trajectory explorer shows offline kinematic examples. **Watch recordings** plays video.

This repository contains the browser demo and project site. The five inference models are in [kitchen/model](kitchen/model/). See the included [MuJoCo](kitchen/vendor/mujoco/LICENSE) and [ONNX Runtime](kitchen/vendor/ort/LICENSE) licenses for those runtimes.

## Troubleshooting and hosting

- Use the HTTP links above. Opening `index.html` via `file://` prevents the module worker from loading.
- For a blank view, check WebGL 2, WebAssembly SIMD and hardware acceleration. On a slow machine, the simulation may run below real time.
- If port 8000 is busy, use another port in both the command and the URL.
- For static hosting, serve this directory unchanged over HTTPS. Keep `.nojekyll` and the folder structure. Serve `.mjs` as JavaScript and `.wasm` as `application/wasm`. For GitHub Pages, use the root of `main` as the publishing source. The control page lives under `/Gungnir/kitchen/` on a project site. Visitors can download the model and scene files.

