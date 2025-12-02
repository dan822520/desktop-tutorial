import React from 'react';
import { Grid, Cell, Image, Typography } from 'react-vant';
import { Scan, Exchange, Warning, Records } from '@react-vant/icons';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div>
            <div style={{ padding: 20, background: '#1989fa', color: '#fff' }}>
                <Typography.Title level={2} style={{ color: '#fff', margin: 0 }}>
                    资产管理助手
                </Typography.Title>
                <Typography.Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                    欢迎使用，请选择功能
                </Typography.Text>
            </div>

            <Cell.Group title="常用功能" inset>
                <Grid columnNum={4} border={false}>
                    <Grid.Item icon={<Scan fontSize={28} color="#1989fa" />} text="扫码盘点" onClick={() => navigate('/scan')} />
                    <Grid.Item icon={<Exchange fontSize={28} color="#07c160" />} text="资产调拨" onClick={() => navigate('/transfers/new')} />
                    <Grid.Item icon={<Warning fontSize={28} color="#ff976a" />} text="故障报修" onClick={() => navigate('/repairs/new')} />
                    <Grid.Item icon={<Records fontSize={28} color="#7232dd" />} text="我的资产" onClick={() => navigate('/my-assets')} />
                </Grid>
            </Cell.Group>

            <Cell.Group title="待办事项" inset>
                <Cell title="待审批调拨" value="0" isLink />
                <Cell title="待处理维修" value="0" isLink />
                <Cell title="进行中盘点" value="0" isLink />
            </Cell.Group>
        </div>
    );
};

export default Home;
