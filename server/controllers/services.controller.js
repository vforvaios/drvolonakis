const db = require("../services/db");

const getAdminServices = async (req, res, next) => {
  try {
    const { rows: services } = await db.query(`
      SELECT DISTINCT
        s.id,
        s.short_description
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

// const updateArtist = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const name = req.body.name?.trim();

//     if (!name) {
//       return res.status(400).json({
//         message: "Το όνομα του καλλιτέχνη είναι υποχρεωτικό.",
//       });
//     }

//     const result = await db.query(
//       `
//         UPDATE ARTISTS
//         SET name = $1
//         WHERE id = $2
//         RETURNING id, name
//       `,
//       [name, id],
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({
//         message: "Ο καλλιτέχνης δεν βρέθηκε.",
//       });
//     }

//     return res.status(200).json({
//       message: "Artist updated successfully",
//       artist: result.rows[0],
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// const deleteArtist = async (req, res, next) => {
//   try {
//     const { id } = req.params;

//     // Δεν διαγράφουμε καλλιτέχνη που έχει τραγούδια.
//     const result = await db.query(
//       `
//         DELETE FROM ARTISTS a
//         WHERE a.id = $1
//           AND NOT EXISTS (
//             SELECT 1
//             FROM SONGS s
//             WHERE s.artist_id = a.id
//           )
//         RETURNING a.id
//       `,
//       [id],
//     );

//     if (result.rows.length === 0) {
//       const artistExists = await db.query(
//         `SELECT id FROM ARTISTS WHERE id = $1`,
//         [id],
//       );

//       if (artistExists.rows.length === 0) {
//         return res.status(404).json({
//           message: "Ο καλλιτέχνης δεν βρέθηκε.",
//         });
//       }

//       return res.status(409).json({
//         message:
//           "Δεν μπορεί να διαγραφεί ο καλλιτέχνης επειδή έχει συνδεδεμένα τραγούδια.",
//       });
//     }

//     return res.status(200).json({
//       message: "Artist deleted successfully",
//     });
//   } catch (error) {
//     next(error);
//   }
// };

module.exports = {
  addService,
  getServices,
  getAdminServices,
  getServiceBySlug,
  getHomeServices,
  // updateArtist,
  // deleteArtist,
};
