import { useState } from "react";
import {
  Card,
  Button,
  DatePicker,
  Radio,
  Row,
  Col,
  Typography,
  Space,
  message,
  Statistic,
  Table,
  Tag,
  Tabs,
  Progress,
  Divider,
  Alert,
  List,
  Badge,
} from "antd";
import {
  FileTextOutlined,
  CheckCircleOutlined,
  PlayCircleOutlined,
  AlertOutlined,
  CalendarOutlined,
  LoadingOutlined,
  CheckOutlined,
  WarningOutlined,
  CloseOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import type { Dayjs } from "dayjs";

const { Title, Text, Paragraph } = Typography;

interface ReportSummary {
  totalRevenue: number;
  totalBookings: number;
  totalRefunds: number;
  netRevenue: number;
}

interface ReportBreakdownRow {
  key: string;
  category: string;
  revenue: number;
  bookings: number;
  refunds: number;
  net: number;
}

interface ReportResult {
  period: string;
  generatedAt: string;
  summary: ReportSummary;
  breakdown: ReportBreakdownRow[];
}

interface ReconSummary {
  totalRecords: number;
  matched: number;
  unmatched: number;
  matchRate: number;
}

interface ReconDiscrepancy {
  key: string;
  id: string;
  amount: number;
  currency: string;
  type: string;
  status: string;
}

interface ReconResult {
  period: string;
  ranAt: string;
  summary: ReconSummary;
  discrepancies: ReconDiscrepancy[];
}

interface SanityCheck {
  key: string;
  name: string;
  status: "pass" | "warn" | "fail";
  detail: string;
}

interface SanityResult {
  period: string;
  ranAt: string;
  summary: { passed: number; warnings: number; failed: number };
  checks: SanityCheck[];
}

type ActiveTab = "report" | "recon" | "sanity";

const fmt = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const statusColor: Record<string, string> = {
  pending: "orange",
  investigating: "blue",
  resolved: "green",
};

const reconColumns = [
  { title: "Transaction ID", dataIndex: "id", key: "id", render: (v: string) => <Text code>{v}</Text> },
  {
    title: "Amount",
    key: "amount",
    render: (_: unknown, r: ReconDiscrepancy) => `${r.currency} ${fmt(r.amount)}`,
  },
  { title: "Type", dataIndex: "type", key: "type" },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (v: string) => (
      <Tag color={statusColor[v] ?? "default"} style={{ textTransform: "capitalize" }}>
        {v}
      </Tag>
    ),
  },
];

const reportColumns = [
  { title: "Category", dataIndex: "category", key: "category" },
  { title: "Revenue", dataIndex: "revenue", key: "revenue", render: (v: number) => `$${fmt(v)}` },
  { title: "Bookings", dataIndex: "bookings", key: "bookings" },
  { title: "Refunds", dataIndex: "refunds", key: "refunds", render: (v: number) => `$${fmt(v)}` },
  { title: "Net", dataIndex: "net", key: "net", render: (v: number) => <Text strong>${fmt(v)}</Text> },
];

const checkIcon = {
  pass: <CheckOutlined style={{ color: "#52c41a" }} />,
  warn: <WarningOutlined style={{ color: "#faad14" }} />,
  fail: <CloseOutlined style={{ color: "#ff4d4f" }} />,
};

const checkTagColor = { pass: "success", warn: "warning", fail: "error" } as const;

function ReportResults({ data }: { data: ReportResult }) {
  const { summary, breakdown, period, generatedAt } = data;
  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <div>
        <Text type="secondary">
          Period: <Text strong>{period}</Text> &nbsp;·&nbsp; Generated:{" "}
          {new Date(generatedAt).toLocaleString()}
        </Text>
      </div>
      <Row gutter={16}>
        <Col xs={12} sm={6}>
          <Statistic title="Total Revenue" value={summary.totalRevenue} prefix="$" precision={2} />
        </Col>
        <Col xs={12} sm={6}>
          <Statistic title="Total Bookings" value={summary.totalBookings} />
        </Col>
        <Col xs={12} sm={6}>
          <Statistic
            title="Total Refunds"
            value={summary.totalRefunds}
            prefix="$"
            precision={2}
            valueStyle={{ color: "#ff4d4f" }}
          />
        </Col>
        <Col xs={12} sm={6}>
          <Statistic
            title="Net Revenue"
            value={summary.netRevenue}
            prefix="$"
            precision={2}
            valueStyle={{ color: "#52c41a" }}
          />
        </Col>
      </Row>
      <Divider style={{ margin: "8px 0" }} />
      <Table
        dataSource={breakdown}
        columns={reportColumns}
        pagination={false}
        size="small"
      />
    </Space>
  );
}

function ReconResults({ data }: { data: ReconResult }) {
  const { summary, discrepancies, period, ranAt } = data;
  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Text type="secondary">
        Period: <Text strong>{period}</Text> &nbsp;·&nbsp; Run at:{" "}
        {new Date(ranAt).toLocaleString()}
      </Text>
      <Row gutter={16} align="middle">
        <Col xs={12} sm={6}>
          <Statistic title="Total Records" value={summary.totalRecords} />
        </Col>
        <Col xs={12} sm={6}>
          <Statistic
            title="Matched"
            value={summary.matched}
            valueStyle={{ color: "#52c41a" }}
          />
        </Col>
        <Col xs={12} sm={6}>
          <Statistic
            title="Unmatched"
            value={summary.unmatched}
            valueStyle={{ color: "#ff4d4f" }}
          />
        </Col>
        <Col xs={12} sm={6}>
          <div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Match Rate
            </Text>
            <div style={{ marginTop: 4 }}>
              <Progress
                percent={summary.matchRate}
                size="small"
                strokeColor="#52c41a"
                format={(p) => `${p}%`}
              />
            </div>
          </div>
        </Col>
      </Row>
      <Divider style={{ margin: "8px 0" }} />
      <Text strong>Discrepancies ({discrepancies.length})</Text>
      <Table
        dataSource={discrepancies}
        columns={reconColumns}
        pagination={false}
        size="small"
      />
    </Space>
  );
}

function SanityResults({ data }: { data: SanityResult }) {
  const { summary, checks, period, ranAt } = data;
  const hasIssues = summary.failed > 0 || summary.warnings > 0;
  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Text type="secondary">
        Period: <Text strong>{period}</Text> &nbsp;·&nbsp; Run at:{" "}
        {new Date(ranAt).toLocaleString()}
      </Text>
      {hasIssues && (
        <Alert
          type={summary.failed > 0 ? "error" : "warning"}
          message={
            summary.failed > 0
              ? `${summary.failed} check(s) failed — review required`
              : `${summary.warnings} warning(s) detected`
          }
          showIcon
        />
      )}
      <Row gutter={16}>
        <Col xs={8}>
          <Statistic
            title="Passed"
            value={summary.passed}
            valueStyle={{ color: "#52c41a" }}
            prefix={<CheckOutlined />}
          />
        </Col>
        <Col xs={8}>
          <Statistic
            title="Warnings"
            value={summary.warnings}
            valueStyle={{ color: "#faad14" }}
            prefix={<WarningOutlined />}
          />
        </Col>
        <Col xs={8}>
          <Statistic
            title="Failed"
            value={summary.failed}
            valueStyle={{ color: "#ff4d4f" }}
            prefix={<CloseOutlined />}
          />
        </Col>
      </Row>
      <Divider style={{ margin: "8px 0" }} />
      <List
        dataSource={checks}
        renderItem={(check) => (
          <List.Item
            key={check.key}
            extra={
              <Tag color={checkTagColor[check.status]} icon={checkIcon[check.status]}>
                {check.status.toUpperCase()}
              </Tag>
            }
          >
            <List.Item.Meta
              title={check.name}
              description={<Text type="secondary">{check.detail}</Text>}
            />
          </List.Item>
        )}
      />
    </Space>
  );
}

export default function FinanceOperations() {
  const [dateRangeType, setDateRangeType] = useState<"latest" | "custom">("latest");
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRunningRecon, setIsRunningRecon] = useState(false);
  const [isRunningSanity, setIsRunningSanity] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab | null>(null);
  const [reportResult, setReportResult] = useState<ReportResult | null>(null);
  const [reconResult, setReconResult] = useState<ReconResult | null>(null);
  const [sanityResult, setSanityResult] = useState<SanityResult | null>(null);

  const handleDateRangeChange = (value: "latest" | "custom") => {
    setDateRangeType(value);
    if (value === "latest") {
      setStartDate(null);
      setEndDate(null);
    }
  };

  const handleGenerateReport = async () => {
    if (dateRangeType === "custom" && (!startDate || !endDate)) {
      message.warning("Please select both start and end dates");
      return;
    }
    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dateRangeType,
          startDate: startDate?.format("YYYY-MM-DD"),
          endDate: endDate?.format("YYYY-MM-DD"),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data: ReportResult = await res.json();
      setReportResult(data);
      setActiveTab("report");
      message.success("Finance report generated");
    } catch {
      message.error("Failed to generate report");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRunRecon = async () => {
    setIsRunningRecon(true);
    try {
      const res = await fetch("/api/run-recon", { method: "POST" });
      if (!res.ok) throw new Error("Request failed");
      const data: ReconResult = await res.json();
      setReconResult(data);
      setActiveTab("recon");
      message.success("Reconciliation report completed");
    } catch {
      message.error("Failed to run reconciliation");
    } finally {
      setIsRunningRecon(false);
    }
  };

  const handleRunSanityChecks = async () => {
    setIsRunningSanity(true);
    try {
      const res = await fetch("/api/run-sanity", { method: "POST" });
      if (!res.ok) throw new Error("Request failed");
      const data: SanityResult = await res.json();
      setSanityResult(data);
      setActiveTab("sanity");
      message.success("Sanity checks completed");
    } catch {
      message.error("Failed to run sanity checks");
    } finally {
      setIsRunningSanity(false);
    }
  };

  const tabItems = [
    reportResult && {
      key: "report",
      label: (
        <span>
          <FileTextOutlined /> Finance Report
        </span>
      ),
      children: <ReportResults data={reportResult} />,
    },
    reconResult && {
      key: "recon",
      label: (
        <span>
          <CheckCircleOutlined /> Recon Report
          {reconResult.summary.unmatched > 0 && (
            <Badge count={reconResult.summary.unmatched} size="small" style={{ marginLeft: 6 }} />
          )}
        </span>
      ),
      children: <ReconResults data={reconResult} />,
    },
    sanityResult && {
      key: "sanity",
      label: (
        <span>
          <AlertOutlined /> Sanity Checks
          {sanityResult.summary.failed > 0 && (
            <Badge count={sanityResult.summary.failed} size="small" style={{ marginLeft: 6 }} />
          )}
        </span>
      ),
      children: <SanityResults data={sanityResult} />,
    },
  ].filter(Boolean) as NonNullable<(typeof tabItems)[number]>[];

  const btnStyle = (disabled: boolean) => ({
    background: disabled ? undefined : "#000",
    borderColor: disabled ? undefined : "#000",
  });

  return (
    <div style={{ padding: 32, background: "#f5f5f5", minHeight: "100vh" }}>
      <Space direction="vertical" size="large" style={{ width: "100%" }}>
        <div>
          <Title level={2} style={{ marginBottom: 4 }}>
            Finance Operations
          </Title>
          <Paragraph type="secondary" style={{ marginBottom: 0 }}>
            Generate reports and run financial reconciliation checks
          </Paragraph>
        </div>

        <Row gutter={[24, 24]}>
          {/* Generate Finance Report */}
          <Col xs={24} lg={8}>
            <Card
              title={
                <Space>
                  <FileTextOutlined style={{ color: "#1890ff" }} />
                  Finance Report
                </Space>
              }
              extra={<CalendarOutlined />}
            >
              <Space direction="vertical" size="middle" style={{ width: "100%" }}>
                <Radio.Group
                  value={dateRangeType}
                  onChange={(e) => handleDateRangeChange(e.target.value)}
                  style={{ width: "100%" }}
                >
                  <Radio.Button value="latest" style={{ width: "50%", textAlign: "center" }}>
                    Latest
                  </Radio.Button>
                  <Radio.Button value="custom" style={{ width: "50%", textAlign: "center" }}>
                    Custom
                  </Radio.Button>
                </Radio.Group>

                {dateRangeType === "latest" ? (
                  <Card size="small" style={{ background: "#fafafa" }}>
                    <Space direction="vertical" size={2}>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        Report Period
                      </Text>
                      <Text strong>February 2026</Text>
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        Latest complete month
                      </Text>
                    </Space>
                  </Card>
                ) : (
                  <>
                    <div>
                      <Text strong style={{ display: "block", marginBottom: 6 }}>
                        Start Date
                      </Text>
                      <DatePicker
                        style={{ width: "100%" }}
                        value={startDate}
                        onChange={(date) => setStartDate(date)}
                        placeholder="Select start date"
                      />
                    </div>
                    <div>
                      <Text strong style={{ display: "block", marginBottom: 6 }}>
                        End Date
                      </Text>
                      <DatePicker
                        style={{ width: "100%" }}
                        value={endDate}
                        onChange={(date) => setEndDate(date)}
                        placeholder="Select end date"
                        disabledDate={(d) => (startDate ? d.isBefore(startDate) : false)}
                      />
                    </div>
                  </>
                )}

                <Button
                  type="primary"
                  block
                  icon={isGenerating ? <LoadingOutlined /> : <PlayCircleOutlined />}
                  onClick={handleGenerateReport}
                  loading={isGenerating}
                  disabled={isGenerating || (dateRangeType === "custom" && (!startDate || !endDate))}
                  style={btnStyle(
                    isGenerating || (dateRangeType === "custom" && (!startDate || !endDate))
                  )}
                >
                  {isGenerating ? "Generating..." : "Generate Report"}
                </Button>

                {reportResult && (
                  <Text type="secondary" style={{ fontSize: 11 }}>
                    <ClockCircleOutlined /> Last run:{" "}
                    {new Date(reportResult.generatedAt).toLocaleTimeString()}
                  </Text>
                )}
              </Space>
            </Card>
          </Col>

          {/* Recon Report */}
          <Col xs={24} lg={8}>
            <Card
              title={
                <Space>
                  <CheckCircleOutlined style={{ color: "#722ed1" }} />
                  Recon Report
                </Space>
              }
            >
              <Space direction="vertical" size="middle" style={{ width: "100%" }}>
                <Text type="secondary">
                  Run reconciliation report for the latest month
                </Text>
                <Card size="small" style={{ background: "#fafafa" }}>
                  <Space direction="vertical" size={2}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Report Period
                    </Text>
                    <Text strong>February 2026</Text>
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Latest complete month
                    </Text>
                  </Space>
                </Card>
                <Button
                  type="primary"
                  block
                  icon={isRunningRecon ? <LoadingOutlined /> : <PlayCircleOutlined />}
                  onClick={handleRunRecon}
                  loading={isRunningRecon}
                  disabled={isRunningRecon}
                  style={btnStyle(isRunningRecon)}
                >
                  {isRunningRecon ? "Running Recon..." : "Run Recon Report"}
                </Button>
                {reconResult && (
                  <Text type="secondary" style={{ fontSize: 11 }}>
                    <ClockCircleOutlined /> Last run:{" "}
                    {new Date(reconResult.ranAt).toLocaleTimeString()}
                    {reconResult.summary.unmatched > 0 && (
                      <Tag color="orange" style={{ marginLeft: 8 }}>
                        {reconResult.summary.unmatched} unmatched
                      </Tag>
                    )}
                  </Text>
                )}
              </Space>
            </Card>
          </Col>

          {/* Sanity Checks */}
          <Col xs={24} lg={8}>
            <Card
              title={
                <Space>
                  <AlertOutlined style={{ color: "#fa8c16" }} />
                  Sanity Checks
                </Space>
              }
            >
              <Space direction="vertical" size="middle" style={{ width: "100%" }}>
                <Text type="secondary">
                  Run automated sanity checks on financial data
                </Text>
                <Card size="small" style={{ background: "#fafafa" }}>
                  <Space direction="vertical" size={2}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Report Period
                    </Text>
                    <Text strong>February 2026</Text>
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Latest complete month
                    </Text>
                  </Space>
                </Card>
                <Button
                  type="primary"
                  block
                  icon={isRunningSanity ? <LoadingOutlined /> : <PlayCircleOutlined />}
                  onClick={handleRunSanityChecks}
                  loading={isRunningSanity}
                  disabled={isRunningSanity}
                  style={btnStyle(isRunningSanity)}
                >
                  {isRunningSanity ? "Running Checks..." : "Run Sanity Checks"}
                </Button>
                {sanityResult && (
                  <Text type="secondary" style={{ fontSize: 11 }}>
                    <ClockCircleOutlined /> Last run:{" "}
                    {new Date(sanityResult.ranAt).toLocaleTimeString()}
                    {sanityResult.summary.failed > 0 && (
                      <Tag color="red" style={{ marginLeft: 8 }}>
                        {sanityResult.summary.failed} failed
                      </Tag>
                    )}
                  </Text>
                )}
              </Space>
            </Card>
          </Col>
        </Row>

        {/* Results Panel */}
        {tabItems.length > 0 && (
          <Card>
            <Tabs
              activeKey={activeTab ?? undefined}
              onChange={(k) => setActiveTab(k as ActiveTab)}
              items={tabItems}
            />
          </Card>
        )}
      </Space>
    </div>
  );
}
