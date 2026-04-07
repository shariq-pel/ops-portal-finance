export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  res.status(200).json({
    period: "February 2026",
    ranAt: new Date().toISOString(),
    summary: {
      totalRecords: 1847,
      matched: 1821,
      unmatched: 26,
      matchRate: 98.6,
    },
    discrepancies: [
      {
        key: "1",
        id: "TXN-20260214-0042",
        amount: 350.0,
        currency: "USD",
        type: "Missing payment",
        status: "pending",
      },
      {
        key: "2",
        id: "TXN-20260218-0118",
        amount: 1240.5,
        currency: "USD",
        type: "Amount mismatch",
        status: "investigating",
      },
      {
        key: "3",
        id: "TXN-20260221-0203",
        amount: 89.0,
        currency: "EUR",
        type: "Duplicate entry",
        status: "resolved",
      },
      {
        key: "4",
        id: "TXN-20260225-0317",
        amount: 2100.0,
        currency: "USD",
        type: "Missing payment",
        status: "pending",
      },
      {
        key: "5",
        id: "TXN-20260228-0401",
        amount: 450.75,
        currency: "GBP",
        type: "Amount mismatch",
        status: "investigating",
      },
    ],
  });
}
