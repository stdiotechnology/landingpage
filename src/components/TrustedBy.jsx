import React from 'react';
import { Typography, Row, Col, theme } from 'antd';
import densoLogo from '../assets/company/DENSO.png';
import kyoceraLogo from '../assets/company/Kyocera.png';
import { useLanguage } from '../context/LanguageContext';

const { Title } = Typography;

const TrustedBy = ({ isDarkMode }) => {
    const { token } = theme.useToken();
    const { t } = useLanguage();

    const logos = [
        { name: 'DENSO', src: densoLogo },
        { name: 'Kyocera', src: kyoceraLogo },
    ];

    return (
        <div style={{ padding: '20px 24px 60px 24px', background: isDarkMode ? '#1f1f1f' : '#ffffff' }} id="trusted-by">
            <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                <Title level={3} style={{ marginBottom: '32px', color: token.colorTextSecondary }}>
                    {t('trustedBy.title')}
                </Title>

                <Row gutter={[48, 48]} justify="center" align="middle">
                    {logos.map((logo, index) => (
                        <Col key={index} xs={12} sm={8} md={6} style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                padding: '24px',
                                background: 'white',
                                borderRadius: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '180px',
                                width: '180px',
                                boxShadow: isDarkMode ? 'none' : '0 4px 12px rgba(0,0,0,0.05)'
                            }}>
                                <img
                                    src={logo.src}
                                    alt={`${logo.name} Logo`}
                                    style={{
                                        maxWidth: '100%',
                                        maxHeight: '100%',
                                        objectFit: 'contain',
                                        display: 'block',
                                        transition: 'transform 0.3s ease'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.transform = 'scale(1.05)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = 'scale(1)';
                                    }}
                                />
                            </div>
                        </Col>
                    ))}
                </Row>
            </div>
        </div>
    );
};

export default TrustedBy;
