import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, Select, DatePicker, InputNumber } from 'antd';
import { Asset } from '@asset-system/shared';
import dayjs from 'dayjs';
import { getAssetCategories } from '../../services/assetService';

interface AssetFormModalProps {
    visible: boolean;
    onCancel: () => void;
    onSubmit: (values: any) => void;
    initialValues?: Asset | null;
    loading?: boolean;
}

const AssetFormModal: React.FC<AssetFormModalProps> = ({
    visible,
    onCancel,
    onSubmit,
    initialValues,
    loading
}) => {
    const [form] = Form.useForm();
    const [categories, setCategories] = useState<any[]>([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getAssetCategories();
                if (response.data && Array.isArray(response.data.data)) {
                    setCategories(response.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch categories', error);
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        if (visible && initialValues) {
            form.setFieldsValue({
                ...initialValues,
                purchase_date: initialValues.purchase_date ? dayjs(initialValues.purchase_date) : undefined,
            });
        } else {
            form.resetFields();
        }
    }, [visible, initialValues, form]);

    const handleOk = () => {
        form.validateFields().then((values) => {
            const formattedValues = {
                ...values,
                purchase_date: values.purchase_date?.format('YYYY-MM-DD'),
            };
            onSubmit(formattedValues);
        });
    };

    return (
        <Modal
            title={initialValues ? '编辑资产' : '新增资产'}
            open={visible}
            onOk={handleOk}
            onCancel={onCancel}
            confirmLoading={loading}
            width={600}
        >
            <Form form={form} layout="vertical">
                <Form.Item
                    name="name"
                    label="资产名称"
                    rules={[{ required: true, message: '请输入资产名称' }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="org_id"
                    label="组织ID"
                    initialValue={1}
                    rules={[{ required: true, message: '请输入组织ID' }]}
                    hidden
                >
                    <InputNumber style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item
                    name="category_id"
                    label="资产分类"
                    rules={[{ required: true, message: '请选择资产分类' }]}
                >
                    <Select placeholder="请选择资产分类">
                        {categories.map(category => (
                            <Select.Option key={category.id} value={category.id}>
                                {category.name}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    name="status"
                    label="状态"
                    initialValue="active"
                >
                    <Select>
                        <Select.Option value="active">在用</Select.Option>
                        <Select.Option value="idle">闲置</Select.Option>
                        <Select.Option value="repair">维修中</Select.Option>
                        <Select.Option value="scrapped">报废</Select.Option>
                    </Select>
                </Form.Item>
                <Form.Item name="purchase_date" label="采购日期">
                    <DatePicker style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item name="price" label="价格">
                    <InputNumber
                        style={{ width: '100%' }}
                        formatter={value => (value === undefined || value === null ? '' : `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ','))}
                        parser={value => (value ? value.replace(/\¥\s?|(,*)/g, '') : '')}
                    />
                </Form.Item>
                <Form.Item name="remark" label="备注">
                    <Input.TextArea rows={2} />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default AssetFormModal;
