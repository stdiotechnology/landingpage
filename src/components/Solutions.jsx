import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Card, Row, Col, Typography, theme } from 'antd';
import { ExperimentOutlined, DashboardOutlined, BuildOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const solutions = [
    {
        title: 'Solar & Battery',
        description: 'Complete installation and maintenance of industrial-grade Solar Cell systems and High-Capacity Battery storage.',
        icon: <ExperimentOutlined style={{ fontSize: '48px', color: '#30a499' }} />,
    },
    {
        title: 'Genesis SCADA',
        description: 'Real-time monitoring and control solutions using Genesis SCADA for seamless factory operations.',
        icon: <DashboardOutlined style={{ fontSize: '48px', color: '#30a499' }} />,
    },
    {
        title: 'Mitsubishi PLC',
        description: 'Expert programming and integration of Mitsubishi PLC systems for precise automation control.',
        icon: <BuildOutlined style={{ fontSize: '48px', color: '#30a499' }} />,
    },
];

const Solutions = ({ isDarkMode }) => {
    const { token } = theme.useToken();
    const { t } = useLanguage();

    // Using mapping to get icons, but text from translations
    const icons = [
        <ExperimentOutlined style={{ fontSize: '48px', color: '#30a499' }} />,
        <DashboardOutlined style={{ fontSize: '48px', color: '#30a499' }} />,
        <BuildOutlined style={{ fontSize: '48px', color: '#30a499' }} />
    ];

    const items = t('solutions.items');

    return (
        <div style={{ padding: '80px 24px', background: isDarkMode ? '#000000' : '#fafafa' }} id="solutions">
            <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                <Title level={2} style={{ marginBottom: '16px' }}>{t('solutions.title')}</Title>
                <Paragraph style={{ color: token.colorTextSecondary, marginBottom: '64px', maxWidth: '600px', margin: '0 auto 64px' }}>
                    {t('solutions.subtitle')}
                </Paragraph>

                <Row gutter={[32, 32]}>
                    {items.map((item, index) => (
                        <Col xs={24} md={8} key={index}>
                            <Card
                                hoverable
                                style={{
                                    height: '100%',
                                    background: isDarkMode ? '#141414' : '#ffffff',
                                    borderColor: token.colorBorder,
                                    textAlign: 'left',
                                }}
                                styles={{ body: { padding: '32px' } }}
                            >
                                <div style={{ marginBottom: '24px' }}>
                                    {icons[index]}
                                </div>
                                <Title level={4} style={{ marginBottom: '16px' }}>{item.title}</Title>
                                <Paragraph style={{ color: token.colorTextSecondary }}>{item.description}</Paragraph>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>
        </div>
    );
};

export default Solutions;
