import Satker from "../models/satker.js";

export const getSatkers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const skip = (page - 1) * limit;

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { code: { $regex: search, $options: "i" } },
      ];
    }

    const satkers = await Satker.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Satker.countDocuments(query);

    res.status(200).json({
      message: "Satkers fetched successfully",
      data: satkers,
      pagination: {
        current_page: page,
        per_page: limit,
        total_pages: Math.ceil(total / limit),
        total_items: total,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createSatker = async (req, res) => {
  try {
    const { name, code, address, phone, email, description } = req.body;

    const existingSatker = await Satker.findOne({ code });
    if (existingSatker) {
      return res.status(400).json({ message: "Satker code already exists" });
    }

    const newSatker = await Satker.create({
      name,
      code,
      address,
      phone,
      email,
      description,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Satker created successfully",
      data: newSatker,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSatker = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code, address, phone, email, description } = req.body;

    const satker = await Satker.findById(id);

    if (!satker) {
      return res.status(404).json({ message: "Satker not found" });
    }

    // Check if code is being updated and if it conflicts
    if (code && code !== satker.code) {
      const existingSatker = await Satker.findOne({ code });
      if (existingSatker) {
        return res.status(400).json({ message: "Satker code already exists" });
      }
    }

    satker.name = name || satker.name;
    satker.code = code || satker.code;
    satker.address = address || satker.address;
    satker.phone = phone || satker.phone;
    satker.email = email || satker.email;
    satker.description = description || satker.description;

    const updatedSatker = await satker.save();

    res.status(200).json({
      message: "Satker updated successfully",
      data: updatedSatker,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSatker = async (req, res) => {
  try {
    const { id } = req.params;

    const satker = await Satker.findById(id);

    if (!satker) {
      return res.status(404).json({ message: "Satker not found" });
    }

    await satker.deleteOne();

    res.status(200).json({ message: "Satker deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
