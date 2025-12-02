import React from 'react';

export interface HelpItem {
    title: string;
    content: React.ReactNode;
}

export const helpContent: Record<string, HelpItem> = {
    '/dashboard': {
        title: '仪表盘使用指南',
        content: (
            <div>
                <p>仪表盘展示了系统的核心资产数据概览。</p>
                <ul>
                    <li><strong>资产总数</strong>: 系统中登记的所有资产数量。</li>
                    <li><strong>在用资产</strong>: 当前状态为"在用"的资产数量。</li>
                    <li><strong>维修中</strong>: 当前正在维修流程中的资产数量。</li>
                    <li><strong>闲置/报废</strong>: 暂时未使用或已报废的资产总和。</li>
                </ul>
                <p>点击右上角的"刷新数据"按钮可以获取最新统计信息。</p>
            </div>
        )
    },
    '/assets': {
        title: '资产管理指南',
        content: (
            <div>
                <p>在此页面管理所有固定资产。</p>
                <h3>功能操作：</h3>
                <ul>
                    <li><strong>新增资产</strong>: 点击右上角"新增资产"按钮，填写资产信息。请从下拉菜单中选择资产分类。注意：组织ID默认为1。</li>
                    <li><strong>编辑资产</strong>: 点击列表右侧的"编辑"链接修改资产信息。</li>
                    <li><strong>删除资产</strong>: 点击"删除"将资产移除（请谨慎操作）。</li>
                    <li><strong>状态说明</strong>:
                        <ul>
                            <li><span style={{ color: 'green' }}>在用</span>: 正常使用中</li>
                            <li><span style={{ color: 'blue' }}>闲置</span>: 暂时无人使用</li>
                            <li><span style={{ color: 'orange' }}>维修中</span>: 正在维修</li>
                            <li><span style={{ color: 'red' }}>报废</span>: 已无法使用</li>
                        </ul>
                    </li>
                </ul>
            </div>
        )
    },
    '/transfers': {
        title: '资产调拨指南',
        content: (
            <div>
                <p>管理资产在不同员工或部门之间的流转。</p>
                <h3>流程说明：</h3>
                <ol>
                    <li><strong>发起调拨</strong>: 点击"发起调拨"，选择资产和接收人，填写原因。</li>
                    <li><strong>审批</strong>: 管理员在"待审批"列表中查看申请。
                        <ul>
                            <li>点击"同意": 资产转移给新使用人。</li>
                            <li>点击"驳回": 资产保留在原使用人名下。</li>
                        </ul>
                    </li>
                </ol>
            </div>
        )
    },
    '/repairs': {
        title: '维修管理指南',
        content: (
            <div>
                <p>处理资产的故障报修和维修记录。</p>
                <h3>流程说明：</h3>
                <ol>
                    <li><strong>新增报修</strong>: 登记故障资产和问题描述。状态变为"待派单"。</li>
                    <li><strong>指派维修</strong>: 管理员点击"指派维修"，选择维修人员。状态变为"维修中"。</li>
                    <li><strong>完成维修</strong>: 维修人员或管理员确认修复后，点击"完成维修"。状态变为"已完成"。</li>
                </ol>
            </div>
        )
    },
    '/inventory': {
        title: '资产盘点指南',
        content: (
            <div>
                <p>创建和管理定期资产盘点任务。</p>
                <ul>
                    <li><strong>新建盘点</strong>: 设定盘点名称和起止时间。</li>
                    <li><strong>盘点进度</strong>: 实时显示已盘点数量/总数量的比例。</li>
                    <li><strong>结束盘点</strong>: 任务完成后，点击"结束盘点"归档任务。</li>
                </ul>
            </div>
        )
    },
    '/audit-logs': {
        title: '审计日志指南',
        content: (
            <div>
                <p>查看系统的所有敏感操作记录，用于安全审计。</p>
                <ul>
                    <li><strong>筛选</strong>: 可以根据操作人、操作类型或时间范围筛选日志。</li>
                    <li><strong>详情</strong>: 日志记录了"谁"在"什么时间"对"什么数据"做了"什么操作"。</li>
                </ul>
            </div>
        )
    },
    'default': {
        title: '帮助中心',
        content: (
            <div>
                <p>欢迎使用固定资产管理系统。</p>
                <p>请导航到具体页面以获取相关帮助信息。</p>
                <p>如有技术问题，请联系系统管理员。</p>
            </div>
        )
    }
};
