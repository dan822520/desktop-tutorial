import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Table, Tag, Space, Button, message, Modal } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { getAssets, createAsset, updateAsset, deleteAsset } from '../../services/assetService';
import { Asset } from '@asset-system/shared';
import AssetFormModal from './AssetFormModal';

const AssetListPage: React.FC = () => {
    const location = useLocation();
    const [data, setData] = useState<Asset[]>([]);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await getAssets();
            // 后端返回 { data: { list, total, ... } }
            setData(response.data?.data?.list || []);
        } catch (error) {
            console.error('获取资产列表失败', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [location]);

    const handleCreate = () => {
        setEditingAsset(null);
        setModalVisible(true);
    };

    const handleEdit = (record: Asset) => {
        setEditingAsset(record);
        setModalVisible(true);
    };

    const handleDelete = (id: number) => {
        Modal.confirm({
            title: '确认删除',
            content: '确定要删除这个资产吗？此操作不可恢复。',
            onOk: async () => {
                try {
                    await deleteAsset(id);
                    message.success('删除成功');
                    fetchData();
                } catch (error) {
                    message.error('删除失败');
                }
            }
        });
    };

    const handleSubmit = async (values: any) => {
        setSubmitting(true);
        try {
            if (editingAsset) {
                await updateAsset(editingAsset.id!, values);
                message.success('更新成功');
            } else {
                await createAsset(values);
                message.success('创建成功');
            }
            setModalVisible(false);
            fetchData();
        } catch (error) {
            message.error(editingAsset ? '更新失败' : '创建失败');
        } finally {
            setSubmitting(false);
        }
    };

    const columns: ColumnsType<Asset> = [
        {
            title: '资产编号',
            dataIndex: 'asset_id',
            key: 'asset_id',
        },
        {
            title: '名称',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color = 'green';
                if (status === 'repair') color = 'orange';
                if (status === 'scrapped') color = 'red';
                if (status === 'idle') color = 'blue';
                const statusMap: Record<string, string> = {
                    active: '在用',
                    idle: '闲置',
                    repair: '维修中',
                    scrapped: '报废'
                };
                return (
                    <Tag color={color} key={status}>
                        {statusMap[status] || status}
                    </Tag>
                );
            },
        },
        {
            title: '分类',
            dataIndex: ['category', 'name'],
            key: 'category',
        },
        {
            title: '使用部门',
            dataIndex: ['department', 'name'],
            key: 'department',
        },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <a onClick={() => handleEdit(record)}>编辑</a>
                    <a style={{ color: 'red' }} onClick={() => handleDelete(record.id!)}>删除</a>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
                <h2>资产列表</h2>
                <Button type="primary" onClick={handleCreate}>新增资产</Button>
            </div>
            <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />
            <AssetFormModal
                visible={modalVisible}
                onCancel={() => setModalVisible(false)}
                onSubmit={handleSubmit}
                initialValues={editingAsset}
                loading={submitting}
            />
        </div>
    );
};

export default AssetListPage;
