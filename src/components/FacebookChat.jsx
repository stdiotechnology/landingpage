import React from 'react';
import { Tooltip } from 'antd';
import { useLanguage } from '../context/LanguageContext';

const FacebookChat = () => {
    // Page ID provided by user
    const PAGE_ID = "107345244302480";
    // Using m.me link to open Messenger directly
    const messengerUrl = `https://m.me/${PAGE_ID}`;
    const { t } = useLanguage();

    return (
        <div style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 9999
        }}>
            <Tooltip title={t('footer.messageUs')} placement="top" open={true}>
                <a
                    href={messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        backgroundColor: '#0084FF',
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease',
                        textDecoration: 'none'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    {/* Facebook Messenger Logo SVG */}
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                        <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.453 5.501 3.734 7.163V22l3.414-1.874c.905.251 1.867.389 2.852.389 5.523 0 10-4.145 10-9.258S17.523 2 12 2zm1.085 12.33l-2.583-2.753-5.045 2.753 5.545-5.889 2.662 2.753 4.965-2.753-5.544 5.889z" />
                    </svg>
                </a>
            </Tooltip>
        </div>
    );
};

export default FacebookChat;