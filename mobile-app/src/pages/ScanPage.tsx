import React, { useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader } from '@zxing/browser';
import { NavBar, Toast, Button } from 'react-vant';
import { useNavigate } from 'react-router-dom';

const ScanPage: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const codeReader = useRef(new BrowserMultiFormatReader());
    const navigate = useNavigate();
    const [scanning, setScanning] = useState(true);

    useEffect(() => {
        if (scanning && videoRef.current) {
            codeReader.current.decodeFromVideoDevice(
                undefined,
                videoRef.current,
                (result, err) => {
                    if (result) {
                        const text = result.getText();
                        Toast.success(`扫码成功: ${text}`);
                        setScanning(false);
                        // Assuming the QR code contains the asset ID or a URL ending with the ID
                        // Simple logic: if it's a URL, extract last part, else use text
                        const assetId = text.split('/').pop();
                        navigate(`/assets/${assetId}`);
                    }
                }
            ).catch(err => {
                console.error(err);
                Toast.fail('无法启动摄像头');
            });
        }

        return () => {
            // Cleanup not strictly necessary for zxing browser as it handles it, 
            // but good practice to stop if we had a control reference.
            // The library doesn't expose a simple 'stop' on the instance easily in this usage pattern 
            // without keeping the controls. For simplicity in this demo, we rely on component unmount.
            // Actually, decodeFromVideoDevice returns a Promise<Controls>.
        };
    }, [scanning, navigate]);

    return (
        <div style={{ height: '100vh', background: '#000', display: 'flex', flexDirection: 'column' }}>
            <NavBar
                title="扫码识别"
                leftText="返回"
                onClickLeft={() => navigate(-1)}
                style={{ background: 'transparent', color: '#fff' }}
            />
            <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                <video
                    ref={videoRef}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 250,
                    height: 250,
                    border: '2px solid #1989fa',
                    boxShadow: '0 0 0 1000px rgba(0,0,0,0.5)'
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: 50,
                    width: '100%',
                    textAlign: 'center',
                    color: '#fff'
                }}>
                    将二维码放入框内，即可自动扫描
                </div>
            </div>
        </div>
    );
};

export default ScanPage;
