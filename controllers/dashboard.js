import Register from "../models/register.js";

export const getDashboardStats = async (req, res) => {
  try {
    // 1. Counts Stats
    const totalRegisters = await Register.countDocuments();
    const approvedRegisters = await Register.countDocuments({ status: "Approved" });
    const pendingRegisters = await Register.countDocuments({ status: "Pending" });
    const rejectedRegisters = await Register.countDocuments({ status: "Rejected" });

    // 2. Gender Stats (Pie Chart)
    const genderStats = await Register.aggregate([
      {
        $group: {
          _id: "$gender",
          count: { $sum: 1 },
        },
      },
    ]);

    // 3. Daily Stats (Last 7 Days) (Bar/Line Chart)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const dailyStats = await Register.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // 4. Recent Registrations (Limit 5)
    const recentRegisters = await Register.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("firstName lastName registrationNumber status createdAt");

    res.status(200).json({
      message: "Dashboard stats fetched successfully",
      data: {
        counts: {
          total: totalRegisters,
          approved: approvedRegisters,
          pending: pendingRegisters,
          rejected: rejectedRegisters,
        },
        genderStats,
        dailyStats,
        recentRegisters,
      },
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    res.status(500).json({ message: "Failed to fetch dashboard stats", error: error.message });
  }
};
