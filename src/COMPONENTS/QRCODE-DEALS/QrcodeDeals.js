

import React from 'react';
import {Input, QRCode, Space } from 'antd';
const QrcodeDeals = () => {
  const [text, setText] = React.useState('GET  REST.  DIRECTION');
  return (
    <Space vertical align="center">
      <QRCode value={text || '-'} />
      <Input placeholder="-" maxLength={60} value={text} onChange={e => setText(e.target.value)} />
    </Space>
  );
};
export default QrcodeDeals;