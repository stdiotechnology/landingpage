import { Typography, Button, Space, Row, Col, theme, Grid } from 'antd';
import { RightOutlined, MailOutlined } from '@ant-design/icons';
import mainBg from '../assets/images/main.jpg';
import { useLanguage } from '../context/LanguageContext';

const { Title, Paragraph } = Typography;

const Hero = ({ isDarkMode }) => {
    const { token } = theme.useToken();
    const { t } = useLanguage();
    const screens = Grid.useBreakpoint();
    return (
        <div
            id="home"
            style={{
                minHeight: '105dvh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundImage: isDarkMode
                    ? `linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(20,20,20,0.75) 100%), url(${mainBg})`
                    : `linear-gradient(135deg, rgba(240,242,245,0.5) 0%, rgba(255,255,255,0.4) 100%), url(${mainBg})`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center 70%',
                position: 'relative',
                overflow: 'hidden',
                padding: '0 24px',
            }}
        >
            {/* Background Accent */}
            <div style={{
                position: 'absolute',
                top: '-20%',
                right: '-10%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(48,164,153,0.15) 0%, rgba(0,0,0,0) 70%)',
                borderRadius: '50%',
                filter: 'blur(40px)',
            }} />

            <div style={{ maxWidth: '1200px', width: '100%', position: 'relative', zIndex: 2 }}>
                <Row gutter={[48, 48]} align="middle">
                    <Col xs={24} md={12}>
                        <Title level={1} style={{ fontSize: !screens.md ? '3.2rem' : '4rem', marginBottom: '16px', lineHeight: 1.1, marginTop: !screens.md ? '100px' : '0' }}>
                            {t('hero.title_smart')} <span style={{ color: '#30a499' }}>{t('hero.title_energy')}</span> <br /> {t('hero.title_solutions')}
                        </Title>
                        <Paragraph style={{ fontSize: '1.25rem', color: token.colorTextSecondary, marginBottom: '32px' }}>
                            {t('hero.subtitle')}
                        </Paragraph>
                        <Space size="large">
                            <Button
                                type="primary"
                                size="large"
                                icon={<RightOutlined />}
                                onClick={() => document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                {t('hero.viewSolutions')}
                            </Button>
                            <Button
                                size="large"
                                icon={<MailOutlined />}
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                {t('hero.contactUs')}
                            </Button>
                        </Space>
                    </Col>
                    {/* Visual element on right - Placeholder for 3D graphic or Dashboard Image */}
                    <Col xs={24} md={12} style={{ display: 'flex', justifyContent: 'center' }}>
                        <div style={{
                            width: '100%',
                            height: '320px',
                            background: 'linear-gradient(45deg, #262626 25%, #303030 25%, #303030 50%, #262626 50%, #262626 75%, #303030 75%, #303030 100%)',
                            backgroundSize: '40px 40px',
                            borderRadius: '16px',
                            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                            border: '1px solid #434343',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#595959',
                            fontSize: '1.5rem',
                            textAlign: 'center',
                            marginBottom: !screens.md ? '48px' : '0'
                        }}>
                            [Industrial SCADA Dashboard Visualization]
                        </div>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default Hero;
