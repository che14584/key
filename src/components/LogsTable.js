import React, { useState, useEffect } from 'react';
import { Button, Input, Typography, Table, Tag, Spin, Card, Collapse, Toast, Space, Tabs } from '@douyinfe/semi-ui';
import { IconSearch, IconCopy, IconDownload } from '@douyinfe/semi-icons';
import { API, timestamp2string } from '../helpers';
import { stringToColor } from '../helpers/render';
import { ITEMS_PER_PAGE } from '../constants';
import { renderModelPrice, renderQuota } from '../helpers/render';
import Paragraph from '@douyinfe/semi-ui/lib/es/typography/paragraph';
import { Tooltip, Modal } from '@douyinfe/semi-ui';
import Papa from 'papaparse';
import { BunnyFace, BunnyPaw } from './BunnyIcon';

const { Text } = Typography;
const { Panel } = Collapse;
const { TabPane } = Tabs;

function renderTimestamp(timestamp) {
    return timestamp2string(timestamp);
}

function renderIsStream(bool) {
    if (bool) {
        return <Tag color="blue" size="large">流</Tag>;
    }
    return <Tag color="purple" size="large">非流</Tag>;
}

function renderUseTime(type) {
    const time = parseInt(type);
    if (time < 101) {
        return <Tag color="green" size="large">{time} 秒</Tag>;
    } else if (time < 300) {
        return <Tag color="orange" size="large">{time} 秒</Tag>;
    }
    return <Tag color="red" size="large">{time} 秒</Tag>;
}

const InfoRow = ({ label, value }) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 14px',
        borderRadius: 12,
        background: 'rgba(255,141,161,0.05)',
        marginBottom: 8,
        gap: 8,
    }}>
        <BunnyPaw size={14} color="#FFB8C6" />
        <Text type="secondary" style={{ minWidth: 80, fontWeight: 600, fontFamily: 'Nunito, sans-serif' }}>{label}</Text>
        <Text style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>{value}</Text>
    </div>
);

const LogsTable = () => {
    const [apikey, setAPIKey] = useState('');
    const [activeTabKey, setActiveTabKey] = useState('');
    const [tabData, setTabData] = useState({});
    const [loading, setLoading] = useState(false);
    const [activeKeys, setActiveKeys] = useState([]);
    const [pageSize, setPageSize] = useState(ITEMS_PER_PAGE);
    const [baseUrl, setBaseUrl] = useState('');
    const baseUrls = JSON.parse(process.env.REACT_APP_BASE_URL);

    useEffect(() => {
        const firstKey = Object.keys(baseUrls)[0];
        setActiveTabKey(firstKey);
        setBaseUrl(baseUrls[firstKey]);
    }, []);

    const handleTabChange = (key) => {
        setActiveTabKey(key);
        setBaseUrl(baseUrls[key]);
    };

    const resetData = (key) => {
        setTabData((prev) => ({
            ...prev,
            [key]: {
                totalGranted: 0, totalUsed: 0, totalAvailable: 0,
                unlimitedQuota: false, expiresAt: 0,
                tokenName: '', logs: [], tokenValid: false,
            }
        }));
    };

    const fetchData = async () => {
        if (apikey === '') {
            Toast.warning('请先输入令牌，再进行查询 🐰');
            return;
        }
        if (!/^sk-[a-zA-Z0-9]{48}$/.test(apikey)) {
            Toast.error('令牌格式不对哦，请检查一下 (｡•́︿•̀｡)');
            return;
        }
        setLoading(true);
        let newTabData = {
            ...tabData[activeTabKey],
            totalGranted: 0, totalUsed: 0, totalAvailable: 0,
            unlimitedQuota: false, expiresAt: 0,
            tokenName: '', logs: [], tokenValid: false,
        };

        try {
            if (process.env.REACT_APP_SHOW_BALANCE === "true") {
                const usageRes = await API.get(`${baseUrl}/api/usage/token/`, {
                    headers: { Authorization: `Bearer ${apikey}` },
                });
                const usageData = usageRes.data;
                if (usageData.code) {
                    const d = usageData.data;
                    newTabData.unlimitedQuota = d.unlimited_quota;
                    newTabData.totalGranted = d.total_granted;
                    newTabData.totalUsed = d.total_used;
                    newTabData.totalAvailable = d.total_available;
                    newTabData.expiresAt = d.expires_at;
                    newTabData.tokenName = d.name;
                    newTabData.tokenValid = true;
                } else {
                    Toast.error(usageData.message || '查询令牌信息失败');
                }
            }
        } catch (e) {
            Toast.error('查询令牌信息失败，请检查令牌是否正确 (´；ω；`)');
            resetData(activeTabKey);
            setLoading(false);
            return;
        }

        try {
            if (process.env.REACT_APP_SHOW_DETAIL === "true") {
                const logRes = await API.get(`${baseUrl}/api/log/token`, {
                    headers: { Authorization: `Bearer ${apikey}` },
                });
                const { success, message, data: logData } = logRes.data;
                if (success) {
                    newTabData.logs = logData.reverse();
                    setActiveKeys(['1', '2']);
                } else {
                    Toast.error('查询调用详情失败，请输入正确的令牌');
                }
            }
        } catch (e) {
            Toast.error('查询失败，请输入正确的令牌 (´；ω；`)');
            resetData(activeTabKey);
            setLoading(false);
            return;
        }

        setTabData((prev) => ({ ...prev, [activeTabKey]: newTabData }));
        setLoading(false);
        Toast.success('查询成功啦 ٩(ˊᗜˋ*)و');
    };

    const copyText = async (text) => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
                Toast.success('已复制 ✓');
                return;
            }
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                textArea.remove();
                Toast.success('已复制 ✓');
            } catch (err) {
                textArea.remove();
                Modal.error({ title: '无法复制，请手动复制', content: text });
            }
        } catch (err) {
            Modal.error({ title: '无法复制，请手动复制', content: text });
        }
    };

    const columns = [
        {
            title: '时间',
            dataIndex: 'created_at',
            render: renderTimestamp,
            sorter: (a, b) => a.created_at - b.created_at,
        },
        {
            title: '令牌名称',
            dataIndex: 'token_name',
            render: (text, record) => {
                return record.type === 0 || record.type === 2 ? (
                    <Tag color="grey" size="large" onClick={() => copyText(text)} style={{ cursor: 'pointer' }}>
                        {text}
                    </Tag>
                ) : <></>;
            },
            sorter: (a, b) => ('' + a.token_name).localeCompare(b.token_name),
        },
        {
            title: '模型',
            dataIndex: 'model_name',
            render: (text, record) => {
                return record.type === 0 || record.type === 2 ? (
                    <Tag color={stringToColor(text)} size="large" onClick={() => copyText(text)} style={{ cursor: 'pointer' }}>
                        {text}
                    </Tag>
                ) : <></>;
            },
            sorter: (a, b) => ('' + a.model_name).localeCompare(b.model_name),
        },
        {
            title: '用时',
            dataIndex: 'use_time',
            render: (text, record) => {
                return record.model_name.startsWith('mj_') ? null : (
                    <Space>{renderUseTime(text)}{renderIsStream(record.is_stream)}</Space>
                );
            },
            sorter: (a, b) => a.use_time - b.use_time,
        },
        {
            title: '提示',
            dataIndex: 'prompt_tokens',
            render: (text, record) => {
                return record.model_name.startsWith('mj_') ? null : (
                    record.type === 0 || record.type === 2 ? <span>{text}</span> : <></>
                );
            },
            sorter: (a, b) => a.prompt_tokens - b.prompt_tokens,
        },
        {
            title: '补全',
            dataIndex: 'completion_tokens',
            render: (text, record) => {
                return parseInt(text) > 0 && (record.type === 0 || record.type === 2) ? (
                    <span>{text}</span>
                ) : <></>;
            },
            sorter: (a, b) => a.completion_tokens - b.completion_tokens,
        },
        {
            title: '花费',
            dataIndex: 'quota',
            render: (text, record) => {
                return record.type === 0 || record.type === 2 ? <div>{renderQuota(text, 6)}</div> : <></>;
            },
            sorter: (a, b) => a.quota - b.quota,
        },
        {
            title: '详情',
            dataIndex: 'content',
            render: (text, record) => {
                let other = null;
                try {
                    other = JSON.parse(record.other === '' ? '{}' : record.other);
                } catch (e) {
                    return (
                        <Tooltip content="该版本不支持显示计算详情">
                            <Paragraph ellipsis={{ rows: 2 }}>{text}</Paragraph>
                        </Tooltip>
                    );
                }
                if (other == null) {
                    return (
                        <Paragraph ellipsis={{ rows: 2, showTooltip: { type: 'popover' } }}>
                            {text}
                        </Paragraph>
                    );
                }
                const content = renderModelPrice(
                    record.prompt_tokens, record.completion_tokens,
                    other.model_ratio, other.model_price,
                    other.completion_ratio, other.group_ratio,
                );
                return (
                    <Tooltip content={content}>
                        <Paragraph ellipsis={{ rows: 2 }}>{text}</Paragraph>
                    </Tooltip>
                );
            },
        },
    ];

    const copyTokenInfo = (e) => {
        e.stopPropagation();
        const d = tabData[activeTabKey] || {};
        const info = `令牌名称: ${d.tokenName || '未知'}
令牌总额: ${d.unlimitedQuota ? '无限' : renderQuota(d.totalGranted, 3)}
剩余额度: ${d.unlimitedQuota ? '无限制' : renderQuota(d.totalAvailable, 3)}
已用额度: ${d.unlimitedQuota ? '不进行计算' : renderQuota(d.totalUsed, 3)}
有效期至: ${d.expiresAt === 0 ? '永不过期' : renderTimestamp(d.expiresAt)}`;
        copyText(info);
    };

    const exportCSV = (e) => {
        e.stopPropagation();
        const { logs = [] } = tabData[activeTabKey] || {};
        const csvData = logs.map(log => ({
            '时间': renderTimestamp(log.created_at),
            '模型': log.model_name,
            '用时': log.use_time,
            '提示': log.prompt_tokens,
            '补全': log.completion_tokens,
            '花费': log.quota,
            '详情': log.content,
        }));
        const csvString = '\ufeff' + Papa.unparse(csvData);
        try {
            const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'data.csv';
            if (navigator.userAgent.indexOf('Safari') > -1 && navigator.userAgent.indexOf('Chrome') === -1) {
                link.target = '_blank';
            }
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setTimeout(() => URL.revokeObjectURL(url), 100);
        } catch (err) {
            Toast.error('导出失败，请稍后重试');
        }
    };

    const d = tabData[activeTabKey] || {
        logs: [], totalGranted: 0, totalUsed: 0, totalAvailable: 0,
        unlimitedQuota: false, expiresAt: 0, tokenName: '', tokenValid: false,
    };

    const renderContent = () => (
        <div style={{ animation: 'bunnyFadeIn 0.4s ease' }}>
            {/* Search Card */}
            <Card style={{ marginTop: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <BunnyFace size={22} />
                    <Text style={{
                        fontFamily: 'Nunito, sans-serif',
                        fontWeight: 700,
                        fontSize: 14,
                        color: '#FF8DA1',
                    }}>
                        输入令牌查询用量
                    </Text>
                </div>
                <Input
                    showClear
                    value={apikey}
                    onChange={(value) => setAPIKey(value)}
                    placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                    prefix={<IconSearch style={{ color: '#FF8DA1' }} />}
                    suffix={
                        <Button
                            type="primary"
                            theme="solid"
                            onClick={fetchData}
                            loading={loading}
                            disabled={apikey === ''}
                            style={{ borderRadius: 10 }}
                        >
                            查询 🐰
                        </Button>
                    }
                    onKeyDown={(e) => { if (e.key === 'Enter') fetchData(); }}
                    style={{ marginTop: 8 }}
                />
            </Card>

            {/* Info & Detail Card */}
            <Card style={{ marginTop: 16 }}>
                <Collapse activeKey={activeKeys} onChange={(keys) => setActiveKeys(keys)}>
                    {process.env.REACT_APP_SHOW_BALANCE === "true" && (
                        <Panel
                            header={
                                <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>
                                    🐰 令牌信息
                                </span>
                            }
                            itemKey="1"
                            extra={
                                <Button
                                    icon={<IconCopy />}
                                    theme="borderless"
                                    type="primary"
                                    onClick={copyTokenInfo}
                                    disabled={!d.tokenValid}
                                    size="small"
                                >
                                    复制信息
                                </Button>
                            }
                        >
                            <Spin spinning={loading}>
                                <div style={{ padding: '4px 0' }}>
                                    <InfoRow label="令牌名称" value={d.tokenName || '未知'} />
                                    <InfoRow label="令牌总额" value={d.unlimitedQuota ? '无限 ∞' : !d.tokenValid ? '未知' : renderQuota(d.totalGranted, 3)} />
                                    <InfoRow label="剩余额度" value={d.unlimitedQuota ? '无限制 ∞' : !d.tokenValid ? '未知' : renderQuota(d.totalAvailable, 3)} />
                                    <InfoRow label="已用额度" value={d.unlimitedQuota ? '不计算' : !d.tokenValid ? '未知' : renderQuota(d.totalUsed, 3)} />
                                    <InfoRow label="有效期至" value={d.expiresAt === 0 ? '永不过期 🌸' : !d.tokenValid ? '未知' : renderTimestamp(d.expiresAt)} />
                                </div>
                            </Spin>
                        </Panel>
                    )}

                    {process.env.REACT_APP_SHOW_DETAIL === "true" && (
                        <Panel
                            header={
                                <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>
                                    🌸 调用详情
                                </span>
                            }
                            itemKey="2"
                            extra={
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                                    <Tag shape="circle" color="pink" size="small">
                                        $1 = 500,000 tokens
                                    </Tag>
                                    <Button
                                        icon={<IconDownload />}
                                        theme="borderless"
                                        type="primary"
                                        onClick={exportCSV}
                                        disabled={!d.tokenValid || d.logs.length === 0}
                                        size="small"
                                    >
                                        导出 CSV
                                    </Button>
                                </div>
                            }
                        >
                            <Spin spinning={loading}>
                                <Table
                                    columns={columns}
                                    dataSource={d.logs}
                                    scroll={{ x: 'max-content' }}
                                    pagination={{
                                        pageSize,
                                        hideOnSinglePage: true,
                                        showSizeChanger: true,
                                        pageSizeOpts: [10, 20, 50, 100],
                                        onPageSizeChange: (size) => setPageSize(size),
                                        showTotal: (total) => `共 ${total} 条记录`,
                                        showQuickJumper: true,
                                        total: d.logs.length,
                                        style: { marginTop: 12 },
                                    }}
                                />
                            </Spin>
                        </Panel>
                    )}
                </Collapse>
            </Card>
        </div>
    );

    return (
        <>
            {Object.keys(baseUrls).length > 1 ? (
                <Tabs type="line" onChange={handleTabChange}>
                    {Object.entries(baseUrls).map(([key]) => (
                        <TabPane tab={key} itemKey={key} key={key}>
                            {renderContent()}
                        </TabPane>
                    ))}
                </Tabs>
            ) : (
                renderContent()
            )}
        </>
    );
};

export default LogsTable;
