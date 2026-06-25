const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roleMiddleware");
const { pool } = require("../config/db");

// GET ALL CATEGORIES
router.get("/", auth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM course_categories ORDER BY name"
    );

    res.json(rows);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

// CREATE CATEGORY
router.post("/", auth, role(1), async (req, res) => {
  try {

    const { name } = req.body;

    await pool.query(
      "INSERT INTO course_categories(name) VALUES(?)",
      [name]
    );

    res.json({
      success: true,
      message: "Category created successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

router.delete("/:id", auth, role(1), async (req,res)=>{
  try {

    await pool.query(
      "DELETE FROM course_categories WHERE id=?",
      [req.params.id]
    );

    res.json({
      success:true,
      message:"Category deleted successfully"
    });

  } catch(err){
    res.status(500).json({
      message: err.message
    });
  }
});
module.exports = router;