const express = require("express");
const router = express.Router();
const controller = require("../controllers/studentController");

router.get("/", controller.getStudents);
router.post("/add", controller.addStudent);
router.get("/delete/:id", controller.deleteStudent);

module.exports = router;
router.get("/edit/:id", controller.editForm);
router.post("/update/:id", controller.updateStudent);