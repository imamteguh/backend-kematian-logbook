import Register from "../models/register.js";

const createRegister = async (req, res) => {
    try {
        let {
            firstName,
            lastName,
            dateOfBirth,
            dateOfDeath,
            placeOfDeath,
            causeOfDeath,
            gender,
            nationality,
            idNumber,
            address,
            nextOfKinName,
            nextOfKinPhone,
            nextOfKinRelationship,
            registrationDate,
            registrationNumber,
            status,
        } = req.body;

        if (!registrationDate) {
            registrationDate = new Date();
        }

        if (!status) {
            status = "Pending";
        }

        if (!registrationNumber) {
            const date = new Date();
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const random = Math.floor(1000 + Math.random() * 9000);
            registrationNumber = `REG-${year}${month}${day}-${random}`;
        }

        const register = new Register({
            firstName,
            lastName,
            dateOfBirth,
            dateOfDeath,
            placeOfDeath,
            causeOfDeath,
            gender,
            nationality,
            idNumber,
            address,
            nextOfKinName,
            nextOfKinPhone,
            nextOfKinRelationship,
            registrationDate,
            registrationNumber,
            status,
            createdBy: req.user._id,
            satker: req.user.satker,
        });

        await register.save();

        res.status(201).json(register);
    } catch (error) {
        console.log(error);
        res.status(400).json({
            message: "Register creation failed",
            error: error,
        });
    }
}

const getRegisters = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || "";
        const status = req.query.status || "";
        const skip = (page - 1) * limit;

        const query = {};

        // Role based filtering
        if (req.user.role === "user") {
            query.satker = req.user.satker;
        }

        if (search) {
            query.$or = [
                { firstName: { $regex: search, $options: "i" } },
                { lastName: { $regex: search, $options: "i" } },
                { registrationNumber: { $regex: search, $options: "i" } },
            ];
        }

        if (status && status !== "All") {
            query.status = status;
        }

        const register = await Register.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Register.countDocuments(query);

        res.status(200).json({
            message: "Registers fetched successfully",
            data: register,
            pagination: {
                current_page: page,
                per_page: limit,
                total_pages: Math.ceil(total / limit),
                total_items: total,
            },
        });
    } catch (error) {
        console.log(error.message);
        res.status(400).json({
            message: "Registers fetch failed",
            error: error.message,
        });
    }
}

const getRegisterById = async (req, res) => {
    try {
        const register = await Register.findById(req.params.id)
            .populate("createdBy", "name email")
            .populate("satker", "name code");

        if (!register) {
            return res.status(404).json({
                message: "Register not found",
            });
        }

        res.status(200).json({
            message: "Register fetched successfully",
            register,
        });
    } catch (error) {
        console.log(error.message);
        res.status(400).json({
            message: "Register fetch failed",
            error: error.message,
        });
    }
}

const updateStatus = async (req, res) => {
    try {
        const register = await Register.findById(req.params.id);

        if (!register) {
            return res.status(404).json({
                message: "Register not found",
            });
        }

        register.status = req.body.status;
        await register.save();

        res.status(200).json({
            message: "Register status updated successfully",
            register,
        });
    } catch (error) {
        console.log(error.message);
        res.status(400).json({
            message: "Register status update failed",
            error: error.message,
        });
    }
}

const deleteRegister = async (req, res) => {
    try {
        const register = await Register.findById(req.params.id);

        if (!register) {
            return res.status(404).json({
                message: "Register not found",
            });
        }

        await register.deleteOne();

        res.status(200).json({
            message: "Register deleted successfully",
            register,
        });
    } catch (error) {
        console.log(error.message);
        res.status(400).json({
            message: "Register deletion failed",
            error: error.message,
        });
    }
}

export {
    createRegister,
    getRegisters,
    getRegisterById,
    updateStatus,
    deleteRegister,
}
