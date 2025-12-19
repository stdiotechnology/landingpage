import React, { useState } from 'react';
import { Layout, ConfigProvider, theme } from 'antd';
import PageHeader from './components/PageHeader';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Portfolio from './components/Portfolio';
import TrustedBy from './components/TrustedBy';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FacebookChat from './components/FacebookChat';

import { LanguageProvider } from './context/LanguageContext';

const { Content } = Layout;

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <LanguageProvider>
      <ConfigProvider
        theme={{
          algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
          token: {
            colorPrimary: '#30a499',
            fontFamily: "'Inter', sans-serif",
            ...(isDarkMode ? {
              colorBgBase: '#000000',
              colorTextBase: '#ffffff',
            } : {
              colorBgBase: '#ffffff',
              colorTextBase: '#000000',
            }),
          },
          components: {
            Layout: {
              headerBg: isDarkMode ? '#1f1f1f' : '#ffffff',
              bodyBg: isDarkMode ? '#000000' : '#f5f5f5',
              footerBg: isDarkMode ? '#000000' : '#ffffff',
            },
            Button: {
              colorPrimary: '#30a499',
            }
          }
        }}
      >
        <Layout style={{ minHeight: '100vh' }}>
          <PageHeader isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
          <Content>
            <Hero isDarkMode={isDarkMode} />
            <Solutions isDarkMode={isDarkMode} />
            <Portfolio isDarkMode={isDarkMode} />
            <TrustedBy isDarkMode={isDarkMode} />
            <Contact isDarkMode={isDarkMode} />
          </Content>
          <Footer isDarkMode={isDarkMode} />
          <FacebookChat />
        </Layout>
      </ConfigProvider>
    </LanguageProvider>
  );
}

export default App;
