import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Row, Col, Card, Statistic, message, Button } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, ToolOutlined, StopOutlined } from '@ant-design/icons';
import { getAssetStats } from '../../services/assetService';

const DashboardPage: React.FC = () => {
    const location = useLocation();
    const [stats, setStats] = useState<any>({
        total: 0,
        active: 0,
        repair: 0,
        idle: 0,
        scrapped: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getAssetStats();
                setStats(data);
            } catch (error) {
                message.error('获取统计数据失败');
            }
        };
        fetchStats();
    }, [location]);

    return (
        <div>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>仪表盘</h2>
                <Button onClick={() => window.location.reload()}>刷新数据</Button>
            </div>
            <Row gutter={16}>
                <Col span={6}>
                    <Card bordered={false}>
                        <Statistic
                            title="资产总数"
                            value={stats.total}
                            valueStyle={{ color: '#1890ff' }}
                            prefix={<ArrowUpOutlined />}
                            suffix="件"
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card bordered={false}>
                        <Statistic
                            title="在用资产"
                            value={stats.active}
                            valueStyle={{ color: '#3f8600' }}
                            prefix={<ArrowDownOutlined />}
                            suffix="件"
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card bordered={false}>
                        <Statistic
                            title="维修中"
                            value={stats.repair}
                            valueStyle={{ color: '#faad14' }}
                            prefix={<ToolOutlined />}
                            suffix="件"
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card bordered={false}>
                        <Statistic
                            title="闲置/报废"
                            value={stats.idle + stats.scrapped}
                            valueStyle={{ color: '#cf1322' }}
                            prefix={<StopOutlined />}
                            suffix="件"
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default DashboardPage;
