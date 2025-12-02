import React, { useEffect, useState } from 'react';
import { Table, Card, Tag, DatePicker, Input, Space, Button, Modal } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { SearchOutlined, ReloadOutlined, EyeOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { formatAction, formatResourceType, formatDetail } from '../../utils/auditFormatter';

const { RangePicker } = DatePicker;

interface AuditLog {
    id: number;
    user_id: number;
    action: string;
    target_type: string;
    target_id: string;
    detail_json: string;
    ip_address: string;
    created_at: string;
}

const AuditLogPage: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<AuditLog[]>([]);
    const [total, setTotal] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);

    // Filters
    const [actionFilter, setActionFilter] = useState('');
    const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(null);

    // Detail Modal
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

    const showDetail = (log: AuditLog) => {
        setSelectedLog(log);
        setModalVisible(true);
    };

    const fetchData = async (page: number, size: number) => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const params = new URLSearchParams({
                page: page.toString(),
                limit: size.toString(),
            });

            if (actionFilter) params.append('action', actionFilter);
            if (dateRange) {
                params.append('start_date', dateRange[0].toISOString());
                params.append('end_date', dateRange[1].toISOString());
            }

            const response = await fetch(`/api/audit-logs?${params.toString()}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            const result = await response.json();
            if (result.data) {
                setData(result.data.list);
                setTotal(result.data.total);
            }
        } catch (error) {
            console.error('Failed to fetch audit logs', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData(currentPage, pageSize);
    }, [currentPage, pageSize]);

    const handleSearch = () => {
        setCurrentPage(1);
        fetchData(1, pageSize);
    };

    const handleReset = () => {
        setActionFilter('');
        setDateRange(null);
        setCurrentPage(1);
        fetchData(1, pageSize);
    };

    const columns: ColumnsType<AuditLog> = [
        {
            title: '时间',
            dataIndex: 'created_at',
            key: 'created_at',
            width: 180,
            render: (text) => dayjs(text).format('YYYY-MM-DD HH:mm:ss'),
        },
        {
            title: '操作人ID',
            dataIndex: 'user_id',
            key: 'user_id',
            width: 100,
            render: (id) => id || <Tag color="default">System/Guest</Tag>,
        },
        {
            title: '动作',
            dataIndex: 'action',
            key: 'action',
            render: (text) => {
                const formatted = formatAction(text);
                const method = text.split(' ')[0];
                let color = 'blue';
                if (method === 'POST') color = 'green';
                if (method === 'PUT') color = 'orange';
                if (method === 'DELETE') color = 'red';
                return <Tag color={color}>{formatted}</Tag>;
            }
        },
        {
            title: '资源类型',
            dataIndex: 'target_type',
            key: 'target_type',
            width: 120,
            render: (text) => formatResourceType(text)
        },
        {
            title: '资源ID',
            dataIndex: 'target_id',
            key: 'target_id',
            width: 100,
        },
        {
            title: '详情',
            dataIndex: 'detail_json',
            key: 'detail_json',
            render: (_, record) => (
                <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => showDetail(record)}>
                    查看详情
                </Button>
            )
        },
        {
            title: 'IP地址',
            dataIndex: 'ip_address',
            key: 'ip_address',
            width: 140,
        },
    ];

    return (
        <Card title="审计日志" bordered={false}>
            <Space style={{ marginBottom: 16 }}>
                <Input
                    placeholder="搜索动作 (如 POST)"
                    value={actionFilter}
                    onChange={(e) => setActionFilter(e.target.value)}
                    style={{ width: 200 }}
                />
                <RangePicker
                    onChange={(dates) => setDateRange(dates as any)}
                />
                <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
                    查询
                </Button>
                <Button icon={<ReloadOutlined />} onClick={handleReset}>
                    重置
                </Button>
            </Space>

            <Table
                columns={columns}
                dataSource={data}
                rowKey="id"
                loading={loading}
                pagination={{
                    current: currentPage,
                    pageSize: pageSize,
                    total: total,
                    onChange: (page, size) => {
                        setCurrentPage(page);
                        setPageSize(size);
                    },
                    showSizeChanger: true,
                    showTotal: (total) => `共 ${total} 条记录`
                }}
            />
            <Modal
                title="日志详情"
                open={modalVisible}
                onCancel={() => setModalVisible(false)}
                footer={[
                    <Button key="close" onClick={() => setModalVisible(false)}>
                        关闭
                    </Button>
                ]}
                width={600}
            >
                {selectedLog && (
                    <div>
                        <p><strong>操作时间:</strong> {dayjs(selectedLog.created_at).format('YYYY-MM-DD HH:mm:ss')}</p>
                        <p><strong>操作人ID:</strong> {selectedLog.user_id || 'System/Guest'}</p>
                        <p><strong>动作:</strong> {formatAction(selectedLog.action)}</p>
                        <p><strong>资源类型:</strong> {formatResourceType(selectedLog.target_type)}</p>
                        <p><strong>IP地址:</strong> {selectedLog.ip_address}</p>
                        <div style={{ marginTop: 16 }}>
                            <strong>详细数据:</strong>
                            <pre style={{
                                backgroundColor: '#f5f5f5',
                                padding: 12,
                                borderRadius: 4,
                                overflow: 'auto',
                                maxHeight: 300,
                                marginTop: 8
                            }}>
                                {JSON.stringify(formatDetail(selectedLog.detail_json), null, 2)}
                            </pre>
                        </div>
                    </div>
                )}
            </Modal>
        </Card>
    );
};

export default AuditLogPage;
