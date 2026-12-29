# Gungnir 浏览器试用

**One Trajectory, Whole-Body Control**<br>
*Making Humanoids as Easy for AI Agents to Control as Robot Arms*

> **仅供试用。** 本仓库提供的模型不是 Gungnir 最终版，也不是论文书写实验和轨迹跟踪评测使用的模型。

[English](README.md) · [下载 ZIP](https://github.com/NPCLEI/Gungnir/archive/refs/heads/main.zip)

在厨房中选中一只手腕或脚踝，移动它的目标点，观察 G1 如何协调全身。你也可以接管行走、转向、身体高度、手腕旋转和双侧夹爪。MuJoCo 仿真和 ONNX 推理都在浏览器本地运行，不连接实机。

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

