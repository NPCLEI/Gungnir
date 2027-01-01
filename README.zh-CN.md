<div align="center">

# Gungnir · 昆古尼尔

**[One Trajectory, Whole-Body Control](https://arxiv.org/abs/2612.47406)**<br>
一条轨迹，全身控制<br>
Zhongxiang Lei · Jinyan Liu · Xuesong Li

[论文](https://arxiv.org/abs/2612.47406) · [PDF](https://arxiv.org/pdf/2612.47406) · [**项目主页**](https://gungnir-control.github.io/?lang=zh) · [宣传片 · 2:05](https://gungnir-control.github.io/media/gungnir.mp4) · [English](README.md)

[![点击播放宣传片。G1 在仿真中沿圆形轨迹移动右腕、书写和操作厨具。](docs/images/gungnir-zh.jpg)](https://gungnir-control.github.io/media/gungnir.mp4)

</div>

**如果让人形机器人写一个字，智能体需要规划多少动作？** 在论文研究的任务中，智能体只需选定一只手腕或脚踝，给出一条随时间变化的 XYZ 轨迹。Gungnir 协调全身 29 个关节，决定何时迈步、转身和弯腰。

## 在浏览器里试试

两个演示都在浏览器本地运行 MuJoCo 和 ONNX 推理。无需安装，推荐使用桌面版 Chrome 或 Edge。

| 在线仿真 | 可以这样玩 |
| --- | --- |
| [**你画，G1 跟着写**](https://gungnir-control.github.io/draw.html?lang=zh) | 先画一个圆，画到一半点击机器人画面左上角的「左手」，看另一只手如何接着画。还可以调整腕部负重、施加推力，观察轨迹误差。 |
| [**厨房挑战**](https://gungnir-control.github.io/?lang=zh#kitchen) | 选择拉开抽屉或移动调味罐，随时接管。按 **V** 切换视角，按 **1** 选择右腕，按 **G** 开合右夹爪。 |

> **试用模型**　网页仅提供仿真体验。浏览器使用的试用模型与论文书写及轨迹跟踪评测所用的模型不同，也不代表最终版本。画板使用仿真基座位置转换目标。

## 一条轨迹如何带动全身

- **控制**　智能体在机器人初始直立坐标系中指定一个末端的轨迹。策略跟踪这个末端，其余三个末端提供相对身体的姿态参考。论文的纯本体感知设置用关节和惯性信号估计基座位移。
- **数据生成**　[Motion Draupnir](https://gungnir-control.github.io/?lang=zh#method) 从末端路径出发合成全身动作。匹配路径长度后，逆运动学求解前的左右手候选轨迹分别覆盖 83.4% 和 82.4% 的 5 cm 网格。这个指标衡量采样覆盖率。
- **仿真结果**　G1 在仿真中写出了宽达 4.45 米的问候语。目标超出初始可达范围时，只有 16.7% 的评测帧将腕部误差控制在 10 cm 以内。论文尚未验证真机跟踪精度。

[观看仿真实验](https://gungnir-control.github.io/?lang=zh#films) · [多语言问候](https://gungnir-control.github.io/?lang=zh#hello) · [探索 108 类轨迹](https://gungnir-control.github.io/?lang=zh#atlas)

## 仓库内容

这里提供项目页和[厨房仿真源码](kitchen/)，包含 [ONNX 试用模型](kitchen/model/)。上方画板链接打开独立部署的在线版本。本仓库的 [ZIP 下载包](https://github.com/NPCLEI/Gungnir/archive/refs/heads/main.zip) 可用于本地运行厨房仿真。

## 本地启动

推荐开启硬件加速的桌面版 Chrome 或 Edge。电脑上有 Python 3 即可，无需安装额外的 Python 包、Node.js 或 CUDA。

下载 ZIP 并解压，在同时包含 `index.html` 和 `kitchen/` 的目录打开终端，执行下方最后一行。如果使用 Git，依次执行三行。

```sh
git clone https://github.com/NPCLEI/Gungnir.git
cd Gungnir
python -m http.server 8000 --bind 127.0.0.1
```

Windows 上找不到 `python` 时可改用 `py -3`，macOS 或 Linux 可改用 `python3`。试用时保留终端，结束后在终端按 Ctrl+C 停止服务。

- [进入中文厨房操控台](http://127.0.0.1:8000/kitchen/?lang=zh)
- [浏览中文项目主页](http://127.0.0.1:8000/?lang=zh) · [观看影片](http://127.0.0.1:8000/?lang=zh#films) · [查看轨迹图谱](http://127.0.0.1:8000/?lang=zh#atlas)

## 第一次操作

1. 在操控台点击**拉开抽屉**或**搬运盐罐**。首次启动需要从静态服务加载约 68 MB 的模型和场景资源，等画面出现 **LIVE**。
2. 观察前置视角和腕部小窗。示例按顺序发送摇杆和夹爪指令，策略与物理引擎实时计算动作。点击**手动接管**、拖动摇杆或按移动键，就能中途接手。按 **V** 切换视角，空格暂停或继续。
3. 想从头自由操作时，选择起点并点击**开始操控**。轻按 **W** 向前走，按 **1** 选中右腕，再轻按 **R** 抬高目标，用 **G** 开合右爪。跌倒后可点击画面下方的重新开始按钮。再次点击任务按钮会从该任务的预设起点重跑。

## 键盘与摇杆

| 输入 | 行走模式 | 末端模式 |
| --- | --- | --- |
| WASD、方向键或左摇杆 | 前后、左右移动 | 在水平面移动目标 |
| R / X 或 Shift + ↑ / ↓ | 升高或降低身体 | 升高或降低目标 |
| Q / E | 转向 | 手腕滚转 |
| Shift + Q / E 或 Shift + ← / → | 转向 | 手腕偏航 |
| 1 / 2 / 3 / 4 | 选择右腕、左腕、右踝、左踝 | 切换到对应末端 |
| 5 / M | 进入行走 / 切换模式 | 进入行走 / 切换模式 |
| C / F | 选中右腕 / 无操作 | 轮换末端 / 重新对齐目标 |
| Z / G | 开合左爪 / 右爪 | 开合左爪 / 右爪 |
| V / 空格 | 切换相机 / 暂停或继续 | 同左 |

右摇杆纵向控制高度，横向控制转向或手腕滚转。脚踝只接收位置目标。切换标签页会自动暂停，返回后点击画面并按空格继续。

## 版本与运行条件

浏览器试用版基于 **fix62 第 14,250 步**。论文中的厨房仿真也使用了这一检查点。书写实验和轨迹跟踪对比使用 **fix81 第 31,750 步**，本仓库未提供该检查点。请勿将试用结果作为论文评测结果引用。

策略以 50 Hz 运行，接收控制指令、关节与惯性测量反馈，无需外部动捕。相机画面供操作者观察。轨迹图谱展示离线运动学结果，操控台的**观看两段操作录像**入口播放预录视频。

本仓库提供论文项目页和浏览器试用版。五个推理模型在 [kitchen/model](kitchen/model/)。运行库许可见 [MuJoCo](kitchen/vendor/mujoco/LICENSE) 和 [ONNX Runtime](kitchen/vendor/ort/LICENSE)。

## 常见问题

- 请通过上方 HTTP 地址访问。直接双击 HTML 会导致模块 Worker 无法加载。
- 黑屏时检查浏览器能否使用 WebGL 2、WebAssembly SIMD 和硬件加速。设备性能会影响实时速度。
- 若 8000 端口被占用，可换成 8080，并同步修改访问地址。
- 使用 GitHub Pages 时，发布源选择 `main` 分支根目录，保留 `.nojekyll` 和所有相对路径。中文操控台路径为 `/Gungnir/kitchen/?lang=zh`。托管后访客可以下载模型和场景文件。

## 引用论文

```bibtex
@article{lei2026onetrajectory,
  title   = {One Trajectory, Whole-Body Control},
  author  = {Lei, Zhongxiang and Liu, Jinyan and Li, Xuesong},
  journal = {arXiv preprint arXiv:2612.47406},
  year    = {2026},
  url     = {https://arxiv.org/abs/2612.47406}
}
```
