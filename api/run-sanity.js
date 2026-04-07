export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  res.status(200).json({
    period: "February 2026",
    ranAt: new Date().toISOString(),
    summary: { passed: 5, warnings: 2, failed: 1 },
    checks: [
      {
        key: "1",
        name: "Revenue totals balance",
        status: "pass",
        detail: "All revenue accounts balance correctly across all categories.",
      },
      {
        key: "2",
        name: "Duplicate transaction check",
        status: "warn",
        detail: "3 potential duplicate transactions detected — manual review recommended.",
      },
      {
        key: "3",
        name: "Missing invoice check",
        status: "pass",
        detail: "No missing invoices detected for the period.",
      },
      {
        key: "4",
        name: "Currency conversion rates",
        status: "pass",
        detail: "All FX rates within ±0.5% of mid-market rate at time of transaction.",
      },
      {
        key: "5",
        name: "Negative balance accounts",
        status: "fail",
        detail: "2 accounts carry a negative balance: ACC-0041, ACC-0187.",
      },
      {
        key: "6",
        name: "VAT calculation check",
        status: "pass",
        detail: "VAT amounts correct for all 1,847 transactions.",
      },
      {
        key: "7",
        name: "Refund-to-booking ratio",
        status: "warn",
        detail: "Refund rate for Tour Packages is 6.9%, above the 5% threshold.",
      },
      {
        key: "8",
        name: "Provider payout reconciliation",
        status: "pass",
        detail: "All provider payouts match agreed contract amounts.",
      },
    ],
  });
}
