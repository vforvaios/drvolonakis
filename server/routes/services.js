const express = require("express");
const verifyToken = require("../utils/verifyToken");

const Services = require("../controllers/services.controller");

const router = express.Router();

router.get("/", Services.getAdminServices);
router.get("/active", Services.getServices);
router.get("/home", Services.getHomeServices);
router.get("/:slug", Services.getServiceBySlug);
router.post("/", Services.addService);
// router.put("/:id", [verifyToken], Artists.updateArtist);
// router.delete("/:id", [verifyToken], Artists.deleteArtist);
// router.get("/:id/songs", Artists.getArtistsSongsById);
// router.get("/by-category", Artists.getArtistsByCategory);

module.exports = router;
