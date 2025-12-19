import React from 'react';
import { Layout, Typography } from 'antd';
import { useLanguage } from '../context/LanguageContext';

const { Footer: AntFooter } = Layout;
const { Text } = Typography;

const Footer = ({ isDarkMode }) => {
    const { t } = useLanguage();
    return (
        <AntFooter style={{ textAlign: 'center', background: isDarkMode ? '#000000' : '#ffffff', borderTop: isDarkMode ? '1px solid #1f1f1f' : '1px solid #f0f0f0', padding: '32px 0' }}>
            <Text style={{ color: '#434343' }}>
                {t('footer.copyright')}
            </Text>
        </AntFooter>
    );
};

export default Footer;
