import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Card, Table, Tag, Button, Space, Tabs, message, Modal, Form, Input, Select } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import { getTransfers, approveTransfer, rejectTransfer, createTransfer, Transfer } from '../../services/transferService';
import { getAssets } from '../../services/assetService';
import { getUsers } from '../../services/userService';

const TransferPage: React.FC = () => {
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('pending');
    const [data, setData] = useState<Transfer[]>([]);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [assets, setAssets] = useState<any[]>([]);
    const [users, setUsers] = useState<any[]>([]);
    const [form] = Form.useForm();

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await getTransfers();
            // 后端返回 { data: { list, total, ... } }
            const list = response.data?.data?.list || [];
            const normalized = list.map((item: any) => {
                let status = item.status;
                if (status === '审批中') status = 'pending';
                if (status === '已通过') status = 'approved';
                if (status === '已驳回') status = 'rejected';
                return { ...item, status };
            });
            setData(normalized);
        } catch (error) {
            console.error('获取调拨记录失败', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [location]);

    const handleApprove = async (id: number) => {
        try {
            await approveTransfer(id);
            message.success('已同意');
            fetchData();
        } catch (error) {
            message.error('操作失败');
        }
    };

    const handleReject = async (id: number) => {
        try {
            await rejectTransfer(id, '管理员驳回');
            message.success('已驳回');
            fetchData();
        } catch (error) {
            message.error('操作失败');
        }
    };

    const handleCreate = async () => {
        setModalVisible(true);
        // Load assets and users for selection
        try {
            const [assetsRes, usersRes] = await Promise.all([getAssets(), getUsers()]);
            setAssets(assetsRes.data?.data?.list || []);
            setUsers(usersRes.data?.data || []);
        } catch (error) {
            message.error('加载基础数据失败');
        }
    };

    const handleSubmit = async (values: any) => {
        try {
            await createTransfer(values);
            message.success('申请已提交');
            setModalVisible(false);
            form.resetFields();
            fetchData();
        } catch (error) {
            message.error('提交失败');
        }
    };

    const columns: ColumnsType<Transfer> = [
        {
            title: '资产名称',
            dataIndex: ['asset', 'name'],
            key: 'asset_name',
        },
        {
            title: '资产编号',
            dataIndex: ['asset', 'asset_id'],
            key: 'asset_id',
        },
        {
            title: '原使用人',
            dataIndex: ['from_user', 'real_name'],
            key: 'from_user',
        },
        {
            title: '新使用人',
            dataIndex: ['to_user', 'real_name'],
            key: 'to_user',
        },
        {
            title: '申请日期',
            dataIndex: 'request_date',
            key: 'request_date',
            render: (text) => text ? new Date(text).toLocaleDateString() : '-',
        },
        {
            title: '原因',
            dataIndex: 'reason',
            key: 'reason',
        },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color = 'default';
                let text = '未知';
                if (status === 'pending' || status === '审批中') { color = 'processing'; text = '待审批'; }
                if (status === 'approved' || status === '已通过') { color = 'success'; text = '已同意'; }
                if (status === 'rejected' || status === '已驳回') { color = 'error'; text = '已驳回'; }
                return <Tag color={color}>{text}</Tag>;
            }
        },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    {record.status === 'pending' && (
                        <>
                            <a onClick={() => handleApprove(record.id)}>同意</a>
                            <a style={{ color: 'red' }} onClick={() => handleReject(record.id)}>驳回</a>
                        </>
                    )}
                </Space>
            ),
        },
    ];

    const filteredData = activeTab === 'all'
        ? data
        : data.filter(item => item.status === activeTab);

    return (
        <Card
            title="资产调拨"
            extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>发起调拨</Button>}
            bordered={false}
        >
            <Tabs
                activeKey={activeTab}
                onChange={setActiveTab}
                items={[
                    { key: 'all', label: '全部记录' },
                    { key: 'pending', label: '待审批' },
                    { key: 'approved', label: '已完成' },
                ]}
            />
            <Table
                columns={columns}
                dataSource={filteredData}
                rowKey="id"
                loading={loading}
            />

            <Modal
                title="发起调拨申请"
                open={modalVisible}
                onCancel={() => setModalVisible(false)}
                onOk={() => form.submit()}
            >
                <Form form={form} layout="vertical" onFinish={handleSubmit}>
                    <Form.Item name="asset_id" label="选择资产" rules={[{ required: true }]}>
                        <Select showSearch optionFilterProp="label">
                            {assets.map(asset => (
                                <Select.Option key={asset.id} value={asset.id} label={asset.name}>
                                    {asset.name} ({asset.asset_id})
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="to_user_id" label="接收人" rules={[{ required: true }]}>
                        <Select showSearch optionFilterProp="label">
                            {users.map(user => (
                                <Select.Option key={user.id} value={user.id} label={user.real_name}>
                                    {user.real_name} ({user.username})
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="reason" label="调拨原因" rules={[{ required: true }]}>
                        <Input.TextArea />
                    </Form.Item>
                </Form>
            </Modal>
        </Card>
    );
};

export default TransferPage;
