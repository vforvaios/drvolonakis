const db = require("../services/db");

const getAdminServices = async (req, res, next) => {
  try {
    const { rows: services } = await db.query(`
      SELECT DISTINCT
        s.id,
        s.short_description,
        s.slug
      FROM dr_services s
      ORDER BY s.id;
    `);

    res.status(200).json({
      services,
    });
  } catch (error) {
    next(error);
  }
};

const getServices = async (req, res, next) => {
  try {
    const { rows: services } = await db.query(`
      SELECT DISTINCT
        s.id,
        s.short_description,
        s.slug
      FROM dr_services s
      WHERE s.is_active=true 
      ORDER BY s.id;
    `);

    res.status(200).json({
      services,
    });
  } catch (error) {
    next(error);
  }
};

const getHomeServices = async (req, res, next) => {
  try {
    const { rows: services } = await db.query(`
      SELECT 
        s.id,
        s.short_description,
        s.slug
      FROM dr_services s
      WHERE s.is_active=true 
      ORDER BY s.id
      LIMIT 3;
    `);

    res.status(200).json({
      services,
    });
  } catch (error) {
    next(error);
  }
};

const getServiceBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const { rows: service } = await db.query(
      `
      SELECT
        s.id,
        s.short_description,
        s.large_description 
      FROM dr_services s 
      WHERE s.slug = $1
    `,
      [slug],
    );

    res.status(200).json({
      service,
    });
  } catch (error) {
    next(error);
  }
};

const addService = async (req, res, next) => {
  try {
    const shortDescription = req.body.shortDescription?.trim();
    const largeDescription = req.body.largeDescription?.trim();
    const slug = req.body.slug?.trim();

    if (!shortDescription || !largeDescription || !slug) {
      return res.status(400).json({
        message: "Λείπουν υποχρεωτικά πράγματα",
      });
    }

    const result = await db.query(
      `
        INSERT INTO dr_services (short_description, large_description, slug)
        VALUES ($1, $2, $3)
      `,
      [shortDescription, largeDescription, slug],
    );

    return res.status(201).json({
      message: "Η υπηρεσία προστέθηκε επιτυχώς",
    });
  } catch (error) {
    next(error);
  }
};

const getAdminServiceById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { rows } = await db.query(
      `
        SELECT
          id,
          short_description,
          large_description,
          slug
        FROM dr_services
        WHERE id = $1
      `,
      [id],
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Η υπηρεσία δεν βρέθηκε.",
      });
    }

    return res.status(200).json({
      service: rows[0],
    });
  } catch (error) {
    next(error);
  }
};

const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;

    const shortDescription = req.body.shortDescription?.trim();
    const largeDescription = req.body.largeDescription?.trim();
    const slug = req.body.slug?.trim();

    if (!shortDescription || !largeDescription || !slug) {
      return res.status(400).json({
        message: "Όλα τα πεδία είναι υποχρεωτικά.",
      });
    }

    const { rows } = await db.query(
      `
        UPDATE dr_services
        SET
          short_description = $1,
          large_description = $2,
          slug = $3
        WHERE id = $4
        RETURNING id, short_description, large_description, slug
      `,
      [shortDescription, largeDescription, slug, id],
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Η υπηρεσία δεν βρέθηκε.",
      });
    }

    return res.status(200).json({
      message: "Η υπηρεσία ενημερώθηκε επιτυχώς.",
      service: rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        message: "Υπάρχει ήδη υπηρεσία με αυτό το slug.",
      });
    }

    next(error);
  }
};

const deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { rows } = await db.query(
      `
        DELETE FROM dr_services
        WHERE id = $1
        RETURNING id
      `,
      [id],
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Η υπηρεσία δεν βρέθηκε.",
      });
    }

    return res.status(200).json({
      message: "Η υπηρεσία διαγράφηκε επιτυχώς.",
    });
  } catch (error) {
    if (error.code === "23503") {
      return res.status(409).json({
        message:
          "Η υπηρεσία δεν μπορεί να διαγραφεί επειδή υπάρχουν συνδεδεμένα δεδομένα.",
      });
    }

    next(error);
  }
};
module.exports = {
  addService,
  getServices,
  getAdminServices,
  getServiceBySlug,
  getHomeServices,
  updateService,
  getAdminServiceById,
  deleteService,
};
