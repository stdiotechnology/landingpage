import React from 'react';
import { Layout, Menu, Switch, Button, theme, Drawer, Grid } from 'antd';
import { ThunderboltOutlined, BulbOutlined, BulbFilled, MenuOutlined } from '@ant-design/icons';

import { useLanguage } from '../context/LanguageContext';

const { Header } = Layout;

const PageHeader = ({ isDarkMode, toggleTheme }) => {
    const { token } = theme.useToken();
    const { language, toggleLanguage, t } = useLanguage();
    const [activeSection, setActiveSection] = React.useState('home');
    const [drawerVisible, setDrawerVisible] = React.useState(false);
    const screens = Grid.useBreakpoint(); // screens.md will be true on desktop

    const items = [
        { key: 'home', label: t('header.home') },
        { key: 'solutions', label: t('header.solutions') },
        { key: 'portfolio', label: t('header.portfolio') },
        { key: 'contact', label: t('header.contact') },
    ];

    React.useEffect(() => {
        const handleScroll = () => {
            const sections = items.map(item => item.key);
            let current = 'home';

            // Detection Logic
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    // If the top of the section is within the viewport (or close to top)
                    // We check if the top is less than 150px (header offset approx)
                    if (rect.top <= 150) {
                        current = section;
                    }
                }
            }

            // Bottom of page detection
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
                current = 'contact';
            }

            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <Header
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: isDarkMode ? 'rgba(20, 20, 20, 0.8)' : 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                borderBottom: `1px solid ${isDarkMode ? '#303030' : '#f0f0f0'}`,
                padding: '0 24px',
                transform: 'translateZ(0)', // Force hardware acceleration to prevent jitter
                WebkitTransform: 'translateZ(0)',
            }}
        >
            <div className="logo" style={{ color: token.colorText, fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontFamily: '"Amiko", sans-serif', fontWeight: 700 }}>
                    <span style={{ color: '#30a499' }}>[STD</span>
                    <span style={{ color: '#ffa202' }}>.i</span>
                    <span style={{ color: '#f03f40' }}>O]</span>
                </span>
            </div>

            {/* Desktop View */}
            {screens.md ? (
                <div style={{ display: 'flex', alignItems: 'center', flex: 1, justifyContent: 'flex-end' }}>
                    <Menu
                        theme={isDarkMode ? "dark" : "light"}
                        mode="horizontal"
                        selectedKeys={[activeSection]}
                        items={items}
                        onClick={({ key }) => {
                            if (key === 'home') {
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            } else {
                                const element = document.getElementById(key);
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth' });
                                }
                            }
                        }}
                        style={{
                            flex: 1,
                            justifyContent: 'flex-end',
                            background: 'transparent',
                            borderBottom: 'none',
                            fontSize: '16px',
                            marginRight: '24px'
                        }}
                    />
                    <Button
                        type="text"
                        onClick={toggleLanguage}
                        style={{
                            marginRight: '16px',
                            color: token.colorText,
                            fontWeight: 'bold',
                            minWidth: '80px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                        }}
                    >
                        <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>{language === 'en' ? '🇺🇸' : '🇹🇭'}</span>
                        {language === 'en' ? 'EN' : 'TH'}
                    </Button>
                    <Switch
                        checkedChildren={<BulbFilled />}
                        unCheckedChildren={<BulbOutlined />}
                        checked={!isDarkMode}
                        onChange={toggleTheme}
                        style={{ background: isDarkMode ? '#434343' : '#30a499' }}
                    />
                </div>
            ) : (
                /* Mobile View */
                <>
                    <Button
                        type="text"
                        icon={<MenuOutlined style={{ fontSize: '20px', color: token.colorText }} />}
                        onClick={() => setDrawerVisible(true)}
                    />
                    <Drawer
                        title="Menu"
                        placement="right"
                        onClose={() => setDrawerVisible(false)}
                        open={drawerVisible}
                        styles={{ body: { padding: 0 } }}
                        width={280}
                        style={{ background: isDarkMode ? '#1f1f1f' : '#ffffff', color: token.colorText }}
                    >
                        <Menu
                            theme={isDarkMode ? "dark" : "light"}
                            mode="vertical"
                            selectedKeys={[activeSection]}
                            items={items}
                            onClick={({ key }) => {
                                setDrawerVisible(false);
                                if (key === 'home') {
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                } else {
                                    const element = document.getElementById(key);
                                    if (element) {
                                        element.scrollIntoView({ behavior: 'smooth' });
                                    }
                                }
                            }}
                            style={{ borderRight: 'none', background: 'transparent' }}
                        />
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', borderTop: `1px solid ${token.colorBorder}` }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>Language</span>
                                <Button
                                    size="small"
                                    onClick={toggleLanguage}
                                    style={{
                                        fontWeight: 'bold',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px'
                                    }}
                                >
                                    <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>{language === 'en' ? '🇺🇸' : '🇹🇭'}</span>
                                    {language === 'en' ? 'EN' : 'TH'}
                                </Button>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>Dark Mode</span>
                                <Switch
                                    checkedChildren={<BulbFilled />}
                                    unCheckedChildren={<BulbOutlined />}
                                    checked={!isDarkMode}
                                    onChange={() => {
                                        toggleTheme();
                                        // setDrawerVisible(false); // Optional: keep open to see effect
                                    }}
                                    style={{ background: isDarkMode ? '#434343' : '#30a499' }}
                                />
                            </div>
                        </div>
                    </Drawer>
                </>
            )}
        </Header>
    );
};

export default PageHeader;
