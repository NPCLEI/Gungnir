<div align="center">

# Gungnir

**[One Trajectory, Whole-Body Control](https://arxiv.org/abs/2612.47406)**<br>
Zhongxiang Lei · Jinyan Liu · Xuesong Li

[Paper](https://arxiv.org/abs/2612.47406) · [PDF](https://arxiv.org/pdf/2612.47406) · [**Project website**](https://gungnir-control.github.io/) · [Watch film · 2:05](https://gungnir-control.github.io/media/gungnir.mp4) · [中文](README.zh-CN.md)

[![Play the film. A simulated G1 traces a circle, writes in the air and handles kitchen objects.](docs/images/gungnir.jpg)](https://gungnir-control.github.io/media/gungnir.mp4)

</div>

**What does an AI agent need to plan to make a humanoid write a word?** For the tasks studied in the paper, the agent selects one wrist or ankle and supplies a timed XYZ path. Gungnir coordinates G1’s 29 joints to step, turn and lean as the target moves.

## Try it in your browser

Both demos run MuJoCo and ONNX inference locally in your browser. No installation required. Desktop Chrome or Edge is recommended.

| Live simulation | Try this |
| --- | --- |
| [**Draw with G1**](https://gungnir-control.github.io/draw.html) | Start a circle. Halfway through, select **Left** in the upper-left corner of the robot view and watch the other wrist pick up the stroke. Add a wrist payload or push G1 and watch the tracking error. |
| [**Kitchen challenge**](https://gungnir-control.github.io/#kitchen) | Start **Open drawer** or **Move shaker**, then take over. Press **V** to switch cameras, **1** to select the right wrist and **G** to toggle its gripper. |

> **Trial model** · These browser simulations use a preliminary model that differs from the checkpoint used for the paper’s writing and tracking evaluations. The drawing demo uses the simulated base position to transform targets.

## How one path guides the whole body

- **Control.** The agent specifies a path in the initial upright frame. The policy tracks the selected endpoint in space and uses the other three as body-relative posture cues. In the paper’s proprioceptive setting, joint and inertial signals provide the estimate of base displacement.
- **Data generation.** [Motion Draupnir](https://gungnir-control.github.io/#method) starts with endpoint paths and synthesizes whole-body motion. At matched path lengths, sampled left- and right-hand paths covered 83.4% and 82.4% of the 5 cm grid cells before inverse kinematics. These percentages measure sampling coverage.
- **Simulation results.** G1 wrote greetings up to 4.45 m wide. For targets beyond initial reach, only 16.7% of evaluated frames had wrist error at or below 10 cm. Tracking accuracy on hardware remains untested.

[Simulation films](https://gungnir-control.github.io/#films) · [Multilingual greetings](https://gungnir-control.github.io/#hello) · [Explore 108 trajectory families](https://gungnir-control.github.io/#atlas)

## What’s in this repository

This repository includes the project site, [kitchen simulation](kitchen/) and [trial ONNX models](kitchen/model/). The drawing link above opens a separately hosted demo. [Download the ZIP](https://github.com/NPCLEI/Gungnir/archive/refs/heads/main.zip) to run the kitchen locally.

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

## Citation

```bibtex
@article{lei2026onetrajectory,
  title   = {One Trajectory, Whole-Body Control},
  author  = {Lei, Zhongxiang and Liu, Jinyan and Li, Xuesong},
  journal = {arXiv preprint arXiv:2612.47406},
  year    = {2026},
  url     = {https://arxiv.org/abs/2612.47406}
}
```
