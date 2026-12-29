// Optional public paper URL. Leave blank while the manuscript is private.
window.project = {
  paperURL: "",
  abstract: [
    "How much information does a humanoid need to trace a path beyond arm’s reach? Gungnir takes a timed XYZ trajectory for one wrist or ankle. A shared policy coordinates 29 joints without a commanded gait or a whole-body reference. Joint encoders and an inertial measurement unit provide feedback as the body moves. In simulation, G1 traces inscriptions up to 4.40 m wide with ideal proprioceptive sensing and no external motion capture. On a separate benchmark, a geometric test confirms that the wrist crosses its initial reach bound in 60.6% of 880,873 simulated frames with targets outside this bound under ideal proprioceptive sensing. In 16.7% of all outside-target frames, the wrist is within 10 cm of the target. Replacing estimated base translation with simulator positions lowers mean wrist error on those frames from 38.95 to 15.50 cm. The gap shows how much tracking accuracy depends on localization.",
    "人形机器人要追踪一条超出初始臂展的路径，需要上层提供多少信息？Gungnir 接收一个腕部或踝部末端随时间变化的三维位置。共享策略协调 29 个关节，无需上层指定步态或全身参考动作。机器人利用关节编码器与惯性测量更新局部目标。在没有外部动捕的仿真中，G1 依靠理想本体感知写出横跨 4.40 米的单词。另一组测试中，在目标超出初始臂展的 880,873 个仿真帧中，理想本体感知条件下有 60.6% 的帧能通过几何判据确认手腕也超出了初始臂展。这些球外目标帧中有 16.7% 的腕部误差在 10 cm 以内。将估计的基座平移替换为仿真真值后，这些球外目标帧的平均腕部误差从 38.95 cm 降至 15.50 cm，表明定位精度对全身跟踪至关重要。"
  ]
};
