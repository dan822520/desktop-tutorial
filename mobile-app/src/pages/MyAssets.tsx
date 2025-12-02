import React, { useEffect, useState } from 'react';
import { NavBar, Cell, Tag, List, PullRefresh } from 'react-vant';
import { useNavigate } from 'react-router-dom';
import { Asset } from '@asset-system/shared';

import { getMyAssets } from '../services/api';

const MyAssets: React.FC = () => {
    const navigate = useNavigate();
    const [list, setList] = useState<Asset[]>([]);
    const [finished, setFinished] = useState(false);

    const onLoad = async () => {
        const data = await getMyAssets();
        setList(data);
        setFinished(true);
    };

    const onRefresh = async () => {
        setFinished(false);
        await onLoad();
    };

    return (
        <div>
            <NavBar title="我的资产" />
            <PullRefresh onRefresh={onRefresh}>
                <List finished={finished} onLoad={onLoad}>
                    {list.map((item) => (
                        <Cell
                            key={item.id}
                            title={item.name}
                            label={`编号: ${item.asset_id}`}
                            value={
                                <Tag type="primary">{item.status}</Tag>
                            }
                            isLink
                            onClick={() => navigate(`/assets/${item.asset_id}`)}
                        />
                    ))}
                </List>
            </PullRefresh>
        </div>
    );
};

export default MyAssets;
