const express = require("express");
// const verifyToken = require("../utils/verifyToken");
const Services = require("../controllers/services.controller");

const router = express.Router();

// Public routes
router.get("/active", Services.getServices);
router.get("/home", Services.getHomeServices);
router.get("/:slug", Services.getServiceBySlug);

// Admin routes
router.get("/", Services.getAdminServices);
router.get("/admin/:id", Services.getAdminServiceById);
router.post("/", Services.addService);
router.put("/:id", Services.updateService);
router.delete("/:id", Services.deleteService);

module.exports = router;
