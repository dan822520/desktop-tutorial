# Hydrogel Skill 使用说明（README）

## 这个 Skill 是做什么的
这个 `hydrogel-method-skill` 是一个面向 Hydrogel 研究流程的“方法路由层”。
它的目标不是替代原始实验记录、thesis 或 COMSOL 模型文件，而是把“遇到某类任务时该看哪份资料、按什么顺序执行、最少要交付哪些结果”整理成统一规范。

通过这个 Skill，你可以更快地完成以下工作：
- **Simulation 建模复现**：快速定位 COMSOL 参数来源，按一致口径重建 1D/2D/3D 分支模型。
- **配方与合成 SOP 执行**：统一记录配方基准（mol%/wt%）、操作顺序和质量控制点。
- **针管法制样与样品记录**：保证 tube 几何和样品元数据完整，便于实验-模拟对照。
- **DGS 实验流程标准化**：减少“每个人做法不同”导致的数据不可比问题。
- **后续表征规划**：把 SEM / FTIR / Raman / fluorescence 等工作放进同一套计划模板。

## 这个项目能做什么（能力范围）
基于当前 skill + references 结构，项目支持以下能力：
1. **从配方到实验到仿真**的全链路任务拆解与执行。
2. **多来源信息优先级管理**（thesis、proposal、COMSOL 导出、Excel 配方记录）。
3. **可复用模板化输出**（建模模板、SOP 模板、future-work 模板）。
4. **结果交付前检查**（参数是否一致、输出是否完整、是否满足对照实验要求）。

> 简单说：它把 Hydrogel 项目里“会做的人脑中流程”变成了“可交接、可复现、可审阅”的文档化流程。

## 如何使用这个 Skill（推荐流程）
1. 打开 `../SKILL.md`，先判断你当前任务类型：
   - `simulation`
   - `synthesis`
   - `experiment`
   - `analysis`
   - `future-work`
2. 按 `SKILL.md` 里的 **Canonical source mapping** 跳转到对应 reference 文件。
3. 复制 reference 中的模板块，填入你这次任务的真实参数与步骤。
4. 执行任务并生成输出（例如 JSON/CSV/图/PDF）。
5. 回到 `SKILL.md` 的 checklist 做发布前自检。

## 目录说明
- `../SKILL.md`：总入口（何时使用、流程、优先级、输出清单）
- `../references/simulation_setup.md`：COMSOL 建模模板与参数组织
- `../references/synthesis_and_experiment.md`：配方 + 合成 + 实验 SOP 模板
- `../references/specimen_fabrication.md`：针管法制样与几何记录
- `../references/future_work.md`：后续表征与实验规划模板

## Completeness Review Checklist
- [ ] Simulation 指导包含 geometry + physics + BC/IC + mesh + solver + validation
- [ ] 合成/实验指导包含完整配方口径与步骤顺序
- [ ] 针管法指导包含可复现几何元数据
- [ ] Future work 包含 SEM/FTIR 等后续测试与验收标准
- [ ] README 与 Skill 范围一致，且对协作者可直接上手
