const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: String,
  price: Number,
  description: String,
  oldPrice: Number,
  daysLeft: Number,
  duration: String,
  enrolled: Number,
  lectures: Number,
  skillLevel: String,
  language: String,
  details: {
    overviewParagraph: String,
    whatYouWillLearn: [String],
    loremText: String,
    courseContent: [
      {
        title: String,
        lessons: [String]
      }
    ],
    instructor: {
      name: String,
      title: String,
      rating: Number,
      students: Number,
      courses: Number,
      bio: String
    },
    reviewsSection: [
      {
        name: String,
        rating: Number,
        comment: String,
        date: String
      }
    ]
  }
});


module.exports = mongoose.model("Course", courseSchema);
