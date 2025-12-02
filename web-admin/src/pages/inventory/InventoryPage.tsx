import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Card, Table, Tag, Button, Progress, Space, message, Modal, Form, Input, DatePicker } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import { getInventoryTasks, createInventoryTask, updateInventoryStatus, InventoryTask } from '../../services/inventoryService';

const InventoryPage: React.FC = () => {
    const location = useLocation();
    const [data, setData] = useState<InventoryTask[]>([]);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [form] = Form.useForm();

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await getInventoryTasks();
            // 后端返回 { data: { list, total, ... } }
            setData(response.data?.data?.list || []);
        } catch (error) {
            console.error('获取盘点任务失败', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [location]);

    const handleCreate = () => {
        setModalVisible(true);
    };

    const handleSubmit = async (values: any) => {
        try {
            const formattedValues = {
                ...values,
                start_date: values.dateRange[0].format('YYYY-MM-DD'),
                end_date: values.dateRange[1].format('YYYY-MM-DD'),
            };
            await createInventoryTask(formattedValues);
            message.success('创建成功');
            setModalVisible(false);
            form.resetFields();
            fetchData();
        } catch (error) {
            console.error('[InventoryPage] Error creating inventory task:', error);
            message.error('创建失败');
        }
    };

    const handleEnd = (id: number) => {
        Modal.confirm({
            title: '确认结束盘点',
            content: '确定要结束这个盘点任务吗？',
            onOk: async () => {
                try {
                    await updateInventoryStatus(id, 'completed');
                    message.success('已结束');
                    fetchData();
                } catch (error) {
                    console.error('[InventoryPage] Error ending inventory task:', error);
                    message.error('操作失败');
                }
            }
        });
    };

    const columns: ColumnsType<InventoryTask> = [
        {
            title: '任务名称',
            dataIndex: 'name',
            key: 'name',
            width: 250,
            render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>
        },
        {
            title: '起止时间',
            key: 'period',
            render: (_, record) => `${record.start_date} ~ ${record.end_date}`
        },
        {
            title: '盘点进度',
            key: 'progress',
            width: 300,
            render: (_, record) => {
                const total = record.total_count || 0;
                const scanned = record.scanned_count || 0;
                const percent = total > 0 ? Math.round((scanned / total) * 100) : 0;
                return (
                    <Space style={{ width: '100%' }}>
                        <Progress percent={percent} size="small" status={percent === 100 ? 'success' : 'active'} />
                        <span style={{ fontSize: 12, color: '#888' }}>{scanned}/{total}</span>
                    </Space>
                );
            }
        },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color = 'default';
                let text = '未知';
                if (status === '执行中' || status === 'ongoing') { color = 'processing'; text = '进行中'; }
                if (status === '已完成' || status === 'completed') { color = 'success'; text = '已结束'; }
                if (status === '待执行' || status === 'pending') { color = 'default'; text = '待执行'; }
                return <Tag color={color}>{text}</Tag>;
            }
        },
        {
            title: '创建人',
            dataIndex: ['creator', 'real_name'],
            key: 'creator',
        },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    {record.status === 'ongoing' && <a onClick={() => handleEnd(record.id)}>结束盘点</a>}
                </Space>
            ),
        },
    ];

    return (
        <Card
            title="盘点任务"
            extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>新建盘点</Button>}
            bordered={false}
        >
            <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />

            <Modal
                title="新建盘点任务"
                open={modalVisible}
                onCancel={() => setModalVisible(false)}
                onOk={() => form.submit()}
            >
                <Form form={form} layout="vertical" onFinish={handleSubmit}>
                    <Form.Item name="name" label="任务名称" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="dateRange" label="起止时间" rules={[{ required: true }]}>
                        <DatePicker.RangePicker style={{ width: '100%' }} />
                    </Form.Item>
                </Form>
            </Modal>
        </Card>
    );
};

export default InventoryPage;
