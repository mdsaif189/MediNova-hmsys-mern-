import Medicine from "../Models/medicineModel.js";

// ADD MEDICINE
export const addMedicine = async (req, res) => {
  try {
    // If strips is empty or null, remove it so the Mongoose 'default' logic triggers
    if (
      req.body.strips === "" ||
      req.body.strips === null ||
      req.body.strips === undefined
    ) {
      delete req.body.strips;
    }

    const newMedicine = new Medicine(req.body);
    await newMedicine.save();

    res.status(201).json({
      success: true,
      message: "Medicine added successfully!",
      data: newMedicine,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "This medicine already exists.",
      });
    }
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET ALL MEDICINES
// GET ALL MEDICINES (PAGINATED & BULLETPROOF)
export const getAllMedicines = async (req, res) => {
  try {
    // 1. Extract page and limit from query params, set safe defaults
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    // 2. Perform both operations efficiently
    // We use Promise.all to run these simultaneously for extra speed
    const [total, meds] = await Promise.all([
      Medicine.countDocuments(),
      Medicine.find()
        .sort({ createdAt: -1 }) // Uses your new index
        .skip(skip)
        .limit(limit)
    ]);

    // 3. Return clean, structured response
    res.status(200).json({
      success: true,
      pagination: {
        totalItems: total,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        itemsPerPage: limit
      },
      count: meds.length, // Number of items in this specific chunk
      data: meds,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET ONE MEDICINE
export const getMedicineById = async (req, res) => {
  try {
    const med = await Medicine.findById(req.params.id);
    if (!med) {
      return res
        .status(404)
        .json({ success: false, message: "Medicine not found" });
    }
    res.status(200).json({ success: true, data: med });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE MEDICINE
export const updateMedicine = async (req, res) => {
  try {
    const med = await Medicine.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!med) {
      return res
        .status(404)
        .json({ success: false, message: "Medicine not found" });
    }
    res.status(200).json({ success: true, data: med });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE MEDICINE
export const deleteMedicine = async (req, res) => {
  try {
    const med = await Medicine.findByIdAndDelete(req.params.id);
    if (!med) {
      return res
        .status(404)
        .json({ success: false, message: "Medicine not found" });
    }
    res.status(200).json({ success: true, message: "Medicine removed" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
