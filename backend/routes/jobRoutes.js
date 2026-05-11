const express = require("express");

const Job = require("../models/Job");
const User = require("../models/User");
const Application = require("../models/Application");

const auth = require("../middleware/authMiddleware");

const router = express.Router();



// POST JOB

router.post("/", auth, async(req,res)=>{

    try {

        if(req.user.role !== "recruiter") {

            return res.status(403).json({
                message: "Recruiters only"
            });
        }

        const job = await Job.create({
            ...req.body,
            createdBy: req.user.id
        });

        res.json(job);

    } catch(error) {

        res.status(500).json({
            error: error.message
        });
    }
});



// GET ALL JOBS

router.get("/", async(req,res)=>{

    try {

        const page =
            Number(req.query.page) || 1;

        const limit = 5;

        const keyword =
            req.query.keyword || "";

        const location =
            req.query.location;

        const salary =
            req.query.salary;

        let filter = {

            title: {
                $regex: keyword,
                $options: "i"
            }
        };



        if(location) {

            filter.location = location;
        }



        if(salary) {

            filter.salary = {
                $gte: salary
            };
        }



        const totalJobs =
            await Job.countDocuments(filter);

        const totalPages =
            Math.ceil(totalJobs / limit);




        const jobs = await Job.find(filter)

            .skip((page - 1) * limit)

            .limit(limit);




        res.json({

            jobs,

            totalPages

        });

    } catch(error) {

        res.status(500).json({
            error: error.message
        });
    }
});



// APPLY JOB

router.post(
    "/apply/:id",
    auth,
    async(req,res)=>{

        try {

            if(req.user.role !== "user") {

                return res.status(403).json({
                    message: "Only users can apply"
                });
            }

            const alreadyApplied =
                await Application.findOne({

                    user: req.user.id,

                    job: req.params.id
                });

            if(alreadyApplied) {

                return res.status(400).json({
                    message: "Already Applied"
                });
            }

            const application =
                await Application.create({

                    user: req.user.id,

                    job: req.params.id,

                    status: "Pending"
                });

            res.json(application);

        } catch(error) {

            res.status(500).json({
                error: error.message
            });
        }
});



// SAVE JOB

router.post(
    "/save/:id",
    auth,
    async(req,res)=>{

        try {

            const user =
                await User.findById(req.user.id);

            if(
                !user.savedJobs.includes(
                    req.params.id
                )
            ) {

                user.savedJobs.push(
                    req.params.id
                );
            }

            await user.save();

            res.json(user);

        } catch(error) {

            res.status(500).json({
                error: error.message
            });
        }
});



// USER APPLIED JOBS

router.get(
    "/applied",
    auth,
    async(req,res)=>{

        try {

            const applications =
                await Application.find({

                    user: req.user.id

                }).populate("job");

            res.json(applications);

        } catch(error) {

            res.status(500).json({
                error: error.message
            });
        }
});



// RECRUITER VIEW APPLICATIONS

router.get(
    "/recruiter/applications",
    auth,
    async(req,res)=>{

        try {

            if(req.user.role !== "recruiter") {

                return res.status(403).json({
                    message: "Recruiters only"
                });
            }

            const jobs = await Job.find({
                createdBy: req.user.id
            });

            const jobIds = jobs.map(
                (job)=>job._id
            );

            const applications =
                await Application.find({
                    job: { $in: jobIds }
                })
                .populate("user")
                .populate("job");

            res.json(applications);

        } catch(error) {

            res.status(500).json({
                error: error.message
            });
        }
});



// ACCEPT OR REJECT

router.put(
    "/application-status/:id",
    auth,
    async(req,res)=>{

        try {

            if(req.user.role !== "recruiter") {

                return res.status(403).json({
                    message: "Recruiters only"
                });
            }

            const application =
                await Application.findById(
                    req.params.id
                );

            application.status =
                req.body.status;

            await application.save();

            res.json(application);

        } catch(error) {

            res.status(500).json({
                error: error.message
            });
        }
});



module.exports = router;