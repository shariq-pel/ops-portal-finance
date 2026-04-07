export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { dateRangeType, startDate, endDate } = req.body ?? {};

  const period =
    dateRangeType === "custom" && startDate && endDate
      ? `${startDate} – ${endDate}`
      : "February 2026";

  res.status(200).json({
    period,
    generatedAt: new Date().toISOString(),
    summary: {
      totalRevenue: 284750.0,
      totalBookings: 1847,
      totalRefunds: 12340.0,
      netRevenue: 272410.0,
    },
    breakdown: [
      {
        key: "1",
        category: "Flight Bookings",
        revenue: 142000,
        bookings: 890,
        refunds: 5200,
        net: 136800,
      },
      {
        key: "2",
        category: "Hotel Bookings",
        revenue: 98500,
        bookings: 720,
        refunds: 4100,
        net: 94400,
      },
      {
        key: "3",
        category: "Tour Packages",
        revenue: 44250,
        bookings: 237,
        refunds: 3040,
        net: 41210,
      },
    ],
  });
}
