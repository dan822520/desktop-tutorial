import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Card, Table, Tag, Button, Space, Avatar, message, Modal, Form, Select, Input } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { ToolOutlined, UserOutlined, PlusOutlined } from '@ant-design/icons';
import { getRepairs, assignRepair, completeRepair, createRepair, Repair } from '../../services/repairService';
import { getAssets } from '../../services/assetService';
import { getUsers } from '../../services/userService';

const RepairPage: React.FC = () => {
    const location = useLocation();
    const [data, setData] = useState<Repair[]>([]);
    const [loading, setLoading] = useState(false);
    const [assignModalVisible, setAssignModalVisible] = useState(false);
    const [createModalVisible, setCreateModalVisible] = useState(false);
    const [selectedRepairId, setSelectedRepairId] = useState<number | null>(null);
    const [users, setUsers] = useState<any[]>([]);
    const [assets, setAssets] = useState<any[]>([]);
    const [form] = Form.useForm();
    const [createForm] = Form.useForm();

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await getRepairs();
            // 后端返回 { data: { list, total, ... } }
            const list = response.data?.data?.list || [];
            const normalized = list.map((item: any) => {
                let status = item.status;
                if (status === '待派单') status = 'pending';
                if (status === '待维修' || status === '维修中') status = 'processing';
                if (status === '已完成') status = 'completed';
                return { ...item, status };
            });
            setData(normalized);
        } catch (error) {
            console.error('获取维修记录失败', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [location]);

    const handleAssign = async (id: number) => {
        setSelectedRepairId(id);
        setAssignModalVisible(true);
        try {
            const response = await getUsers();
            setUsers(response.data?.data || []);
        } catch (error) {
            message.error('加载用户列表失败');
        }
    };

    const handleAssignSubmit = async (values: any) => {
        if (!selectedRepairId) return;
        try {
            await assignRepair(selectedRepairId, values.repairer_id);
            message.success('指派成功');
            setAssignModalVisible(false);
            fetchData();
        } catch (error) {
            message.error('指派失败');
        }
    };

    const handleComplete = async (id: number) => {
        Modal.confirm({
            title: '确认完成维修',
            content: '确定该资产已修复完成吗？',
            onOk: async () => {
                try {
                    await completeRepair(id, '修复成功');
                    message.success('已完成维修');
                    fetchData();
                } catch (error) {
                    message.error('操作失败');
                }
            }
        });
    };

    const handleCreate = async () => {
        setCreateModalVisible(true);
        try {
            const response = await getAssets();
            setAssets(response.data?.data?.list || []);
        } catch (error) {
            message.error('加载资产列表失败');
        }
    };

    const handleCreateSubmit = async (values: any) => {
        try {
            await createRepair(values);
            message.success('报修成功');
            setCreateModalVisible(false);
            createForm.resetFields();
            fetchData();
        } catch (error) {
            message.error('报修失败');
        }
    };

    const columns: ColumnsType<Repair> = [
        {
            title: '资产信息',
            key: 'asset',
            render: (_, record) => (
                <Space>
                    <Avatar icon={<ToolOutlined />} style={{ backgroundColor: '#faad14' }} />
                    <div>
                        <div style={{ fontWeight: 500 }}>{record.asset?.name || '未知资产'}</div>
                        <div style={{ fontSize: 12, color: '#888' }}>{record.asset?.asset_id}</div>
                    </div>
                </Space>
            )
        },
        {
            title: '报修人',
            dataIndex: ['reporter', 'real_name'],
            key: 'reporter',
            render: (text) => <Space><UserOutlined /> {text || 'Unknown'}</Space>
        },
        {
            title: '报修时间',
            dataIndex: 'report_date',
            key: 'report_date',
            render: (text) => text ? new Date(text).toLocaleDateString() : '-',
        },
        {
            title: '故障描述',
            dataIndex: 'description',
            key: 'description',
        },
        {
            title: '维修人',
            dataIndex: ['repairer', 'real_name'],
            key: 'repairer',
            render: (text) => text || <Tag>未指派</Tag>
        },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color = 'default';
                let text = '未知';
                if (status === 'pending' || status === '待派单') { color = 'error'; text = '待处理'; }
                if (status === 'processing' || status === '待维修' || status === '维修中') { color = 'processing'; text = '维修中'; }
                if (status === 'completed' || status === '已完成') { color = 'success'; text = '已修复'; }
                return <Tag color={color}>{text}</Tag>;
            }
        },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    {record.status === 'pending' && <a onClick={() => handleAssign(record.id)}>指派维修</a>}
                    {record.status === 'processing' && <a onClick={() => handleComplete(record.id)}>完成维修</a>}
                </Space>
            ),
        },
    ];

    return (
        <Card
            title="维修工单"
            extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>新增报修</Button>}
            bordered={false}
        >
            <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />

            <Modal
                title="指派维修人员"
                open={assignModalVisible}
                onCancel={() => setAssignModalVisible(false)}
                onOk={() => form.submit()}
            >
                <Form form={form} onFinish={handleAssignSubmit}>
                    <Form.Item name="repairer_id" label="维修人员" rules={[{ required: true }]}>
                        <Select showSearch optionFilterProp="label">
                            {users.map(user => (
                                <Select.Option key={user.id} value={user.id} label={user.real_name}>
                                    {user.real_name}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>

            <Modal
                title="新增报修"
                open={createModalVisible}
                onCancel={() => setCreateModalVisible(false)}
                onOk={() => createForm.submit()}
            >
                <Form form={createForm} layout="vertical" onFinish={handleCreateSubmit}>
                    <Form.Item name="asset_id" label="选择资产" rules={[{ required: true }]}>
                        <Select showSearch optionFilterProp="label">
                            {assets.map(asset => (
                                <Select.Option key={asset.id} value={asset.id} label={asset.name}>
                                    {asset.name} ({asset.asset_id})
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="description" label="故障描述" rules={[{ required: true }]}>
                        <Input.TextArea />
                    </Form.Item>
                </Form>
            </Modal>
        </Card>
    );
};

export default RepairPage;
