import React, { useState } from 'react';
import { Form, Input, Button, Toast, Typography } from 'react-vant';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const [form] = Form.useForm();

    const onFinish = async (values: any) => {
        try {
            const data = await login(values.username, values.password);
            Toast.success('登录成功');
            localStorage.setItem('token', data.data.token);
            localStorage.setItem('user', JSON.stringify(data.data.user));
            navigate('/home');
        } catch (error) {
            Toast.fail('登录失败，请检查账号密码');
        }
    };

    return (
        <div style={{ padding: 20, paddingTop: 100 }}>
            <Typography.Title level={2} style={{ textAlign: 'center', marginBottom: 40 }}>
                员工登录
            </Typography.Title>
            <Form
                form={form}
                onFinish={onFinish}
                footer={
                    <div style={{ margin: '16px 16px 0' }}>
                        <Button round nativeType="submit" type="primary" block>
                            登录
                        </Button>
                    </div>
                }
            >
                <Form.Item
                    name="username"
                    label="账号"
                    rules={[{ required: true, message: '请填写账号' }]}
                >
                    <Input placeholder="请输入账号" />
                </Form.Item>
                <Form.Item
                    name="password"
                    label="密码"
                    rules={[{ required: true, message: '请填写密码' }]}
                >
                    <Input type="password" placeholder="请输入密码" />
                </Form.Item>
            </Form>
        </div>
    );
};

export default LoginPage;
