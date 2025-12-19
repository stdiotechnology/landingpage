import React from 'react';
import { Form, Input, Button, Typography, Row, Col, message, theme } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { useLanguage } from '../context/LanguageContext';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const Contact = ({ isDarkMode }) => {
    const { token } = theme.useToken();
    const { t } = useLanguage();
    const [form] = Form.useForm();

    const onFinish = (values) => {
        console.log('Success:', values);
        message.success(t('contact.form.success'));
        form.resetFields();
    };

    return (
        <div style={{ padding: '80px 24px', background: isDarkMode ? token.colorBgContainer : 'rgb(250, 250, 250)' }} id="contact">
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <Title level={2}>{t('contact.title')}</Title>
                    <Paragraph style={{ color: token.colorTextSecondary }}>{t('contact.subtitle')}</Paragraph>
                </div>

                <Row gutter={[64, 48]}>
                    <Col xs={24} md={10}>
                        <div style={{ padding: '32px', background: isDarkMode ? '#141414' : '#fafafa', borderRadius: '8px', height: '100%' }}>
                            <Title level={4} style={{ marginBottom: '24px' }}>Contact Information</Title>

                            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                                <EnvironmentOutlined style={{ fontSize: '20px', color: '#30a499', marginTop: '4px' }} />
                                <div>
                                    <Text strong style={{ display: 'block', marginBottom: '4px' }}>{t('contact.info.office')}</Text>
                                    <Text style={{ color: token.colorTextSecondary }}>{t('contact.info.address')}</Text>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                                <PhoneOutlined style={{ fontSize: '20px', color: '#30a499', marginTop: '4px' }} />
                                <div>
                                    <Text strong style={{ display: 'block', marginBottom: '4px' }}>{t('contact.info.phone')}</Text>
                                    <Text style={{ color: token.colorTextSecondary }}>+66 2 123 4567</Text>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '16px' }}>
                                <MailOutlined style={{ fontSize: '20px', color: '#30a499', marginTop: '4px' }} />
                                <div>
                                    <Text strong style={{ display: 'block', marginBottom: '4px' }}>{t('contact.info.email')}</Text>
                                    <Text style={{ color: token.colorTextSecondary }}>info@std55555555.io</Text>
                                </div>
                            </div>
                        </div>
                    </Col>

                    <Col xs={24} md={14}>
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={onFinish}
                            requiredMark={false}
                            size="large"
                        >
                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item
                                        name="name"
                                        label={t('contact.form.name')}
                                        rules={[{ required: true, message: t('contact.form.validation.name') }]}
                                    >
                                        <Input placeholder={t('contact.form.namePlaceholder')} style={{ background: isDarkMode ? '#141414' : '#ffffff', borderColor: token.colorBorder, color: token.colorText }} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        name="company"
                                        label={t('contact.form.company')}
                                    >
                                        <Input placeholder={t('contact.form.companyPlaceholder')} style={{ background: isDarkMode ? '#141414' : '#ffffff', borderColor: token.colorBorder, color: token.colorText }} />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Form.Item
                                name="email"
                                label={t('contact.form.email')}
                                rules={[{ required: true, type: 'email', message: t('contact.form.validation.email') }]}
                            >
                                <Input placeholder={t('contact.form.emailPlaceholder')} style={{ background: isDarkMode ? '#141414' : '#ffffff', borderColor: token.colorBorder, color: token.colorText }} />
                            </Form.Item>

                            <Form.Item
                                name="message"
                                label={t('contact.form.message')}
                                rules={[{ required: true, message: t('contact.form.validation.message') }]}
                            >
                                <TextArea rows={4} placeholder={t('contact.form.messagePlaceholder')} style={{ background: isDarkMode ? '#141414' : '#ffffff', borderColor: token.colorBorder, color: token.colorText }} />
                            </Form.Item>

                            <Form.Item>
                                <Button type="primary" htmlType="submit" block size="large">
                                    {t('contact.form.submit')}
                                </Button>
                            </Form.Item>
                        </Form>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default Contact;
