const express = require("express");

const router = express.Router();

const User = require("../models/User");
const Job = require("../models/Job");

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

router.get(
    "/stats",
    auth,
    admin,
    async (req, res) => {

        try {

            const users = await User.countDocuments();
            const jobs = await Job.countDocuments();

            res.json({
                totalUsers: users,
                totalJobs: jobs
            });

        } catch(error) {

            res.status(500).json({
                error: error.message
            });
        }
    }
);

router.delete(
    "/delete-user/:id",
    auth,
    admin,
    async(req,res)=>{

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message: "User deleted"
        });
});

router.delete(
    "/delete-job/:id",
    auth,
    admin,
    async(req,res)=>{

        await Job.findByIdAndDelete(req.params.id);

        res.json({
            message: "Job deleted"
        });
});

module.exports = router;