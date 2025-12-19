import React from 'react';
import { List, Typography, Tag, Row, Col, theme } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';
import { useLanguage } from '../context/LanguageContext';

const { Title, Paragraph, Text } = Typography;

const Portfolio = ({ isDarkMode }) => {
    const { token } = theme.useToken();
    const { t } = useLanguage();

    // Logic to merge static year/project structure with translated strings
    // In a real app, projects structure might come from API or be fully in translations
    // Here we map the translated items back to a list

    const translatedItems = t('portfolio.items');
    // We assume the translation file has items in same order. 
    // Ideally, we move the whole object structure to translations.js but here 
    // we just use the translated items array directly if it contains everything needed.
    // Let's check translations.js: it has title, desc, tags. It acts as the source.
    // We add 'year' manually or add it to translations? 
    // Let's assume translations.js holds the content, we add 'year' back in map or just hardcode it for demo if flexible.
    // Actually, let's just use the index to match year for now or add year to translation file?
    // The translation file didn't include 'year'. I'll add 'year' to the rendering logic by index.

    const years = ['2023', '2023', '2022', '2022'];

    const projects = translatedItems.map((item, index) => ({
        ...item,
        year: years[index]
    }));

    return (
        <div style={{ padding: '80px 24px', background: isDarkMode ? '#141414' : '#fafafa' }} id="portfolio">
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <Row gutter={[48, 48]}>
                    <Col xs={24} md={10}>
                        <Title level={2} style={{ marginBottom: '24px' }}>{t('portfolio.title')}</Title>
                        <Paragraph style={{ color: token.colorTextSecondary, fontSize: '1.1rem', marginBottom: '32px' }}>
                            {t('portfolio.subtitle')}
                        </Paragraph>
                        <div style={{
                            padding: '32px',
                            background: 'linear-gradient(135deg, #237871 0%, #30a499 100%)',
                            borderRadius: '16px',
                            color: 'white'
                        }}>
                            <Title level={1} style={{ color: 'white', margin: 0 }}>50+</Title>
                            <Text style={{ color: 'rgba(255,255,255,0.8)' }}>{t('portfolio.stats.projects')}</Text>
                            <br /><br />
                            <Title level={1} style={{ color: 'white', margin: 0 }}>100%</Title>
                            <Text style={{ color: 'rgba(255,255,255,0.8)' }}>{t('portfolio.stats.satisfaction')}</Text>
                        </div>
                    </Col>
                    <Col xs={24} md={14}>
                        <List
                            itemLayout="vertical"
                            dataSource={projects}
                            renderItem={(item) => (
                                <List.Item
                                    style={{
                                        background: isDarkMode ? '#000000' : '#ffffff',
                                        padding: '24px',
                                        marginBottom: '16px',
                                        borderRadius: '8px',
                                        border: `1px solid ${token.colorBorder}`
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <Title level={4} style={{ margin: 0 }}>{item.title}</Title>
                                        <Tag color="blue">{item.year}</Tag>
                                    </div>
                                    <Paragraph style={{ color: token.colorTextSecondary, marginBottom: '12px' }}>{item.desc}</Paragraph>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        {item.tags.map(tag => (
                                            <Tag key={tag} bordered={false} style={{ background: isDarkMode ? '#1f1f1f' : '#f0f0f0', color: token.colorText }}>{tag}</Tag>
                                        ))}
                                    </div>
                                </List.Item>
                            )}
                        />
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default Portfolio;
