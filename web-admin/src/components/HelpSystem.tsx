import React, { useState, useEffect } from 'react';
import { FloatButton, Drawer } from 'antd';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { useLocation } from 'react-router-dom';
import { helpContent, HelpItem } from '../config/helpContent';

const HelpSystem: React.FC = () => {
    const [open, setOpen] = useState(false);
    const location = useLocation();
    const [currentHelp, setCurrentHelp] = useState<HelpItem>(helpContent['default']);

    useEffect(() => {
        // Find the matching help content based on the current path
        // We check if the current path starts with the key (e.g., /assets matches /assets/list)
        const path = location.pathname;
        let match = helpContent['default'];

        // Exact match or prefix match logic
        for (const key of Object.keys(helpContent)) {
            if (key !== 'default' && path.startsWith(key)) {
                match = helpContent[key];
                break;
            }
        }

        setCurrentHelp(match);
    }, [location]);

    const showDrawer = () => {
        setOpen(true);
    };

    const onClose = () => {
        setOpen(false);
    };

    return (
        <>
            <FloatButton
                icon={<QuestionCircleOutlined />}
                type="primary"
                style={{ right: 24, bottom: 24 }}
                onClick={showDrawer}
                tooltip="页面帮助"
            />
            <Drawer
                title={currentHelp.title}
                placement="right"
                onClose={onClose}
                open={open}
                width={400}
            >
                {currentHelp.content}
            </Drawer>
        </>
    );
};

export default HelpSystem;
