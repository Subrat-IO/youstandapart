
// Mock course data - in real app, import from '../data/courseData.js'
const courseData = {
  1: {
    id: 1,
    title: "Complete PHP & MySQL Course",
    price: 60.99,
    oldPrice: 84.99,
    daysLeft: 3,
    duration: "5 Hrs 20 Min",
    enrolled: 100,
    lectures: 50,
    skillLevel: "Basic",
    language: "English",
    details: {
      overviewParagraph:
        "Are you new to PHP or need a refresher? Then this course will help you get all the fundamentals of Procedural PHP, Object Oriented PHP, MySQLi and ending the course by building a CMS system similar to WordPress, Joomla or Drupal. Knowing PHP has allowed me to make enough money to stay home and make courses like this one for students all over the world.",
      whatYouWillLearn: [
        "Become an advanced, confident, and modern JavaScript developer from scratch.",
        "Have an intermediate skill level of Python programming.",
        "Have a portfolio of various data analysis projects.",
        "Use the numpy library to create and manipulate arrays.",
        "Use the Jupyter Notebook Environment. JavaScript developer from scratch.",
        "Use the pandas module with Python to create and structure data.",
        "Have a portfolio of various data analysis projects.",
        "Create data visualizations using matplotlib and the seaborn.",
      ],
      loremText:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Omnis, aliquam voluptas laudantium incidunt architecto nam excepturi provident rem laborum repellendus placeat neque aut doloremque ut ullam, veritatis nesciunt iusto officia alias, non est vitae. Eius repudiandae optio quam alias aperiam nemo nam tempora, dignissimos dicta excepturi ea quo ipsum totam maiores perferendis commodi voluptatum facere vel vero. Praesentium quisquam iure veritatis, perferendis adipisci sequi blanditiis quidem perspiciatis! fugiat facilis inventore.",
      courseContent: [
        {
          title: "Introduction to Course",
          lessons: [
            "Welcome to the course",
            "Course overview",
            "Setting up environment",
          ],
        },
        {
          title: "JavaScript Basics",
          lessons: [
            "Variables and data types",
            "Functions",
            "Control structures",
            "Arrays and Objects",
          ],
        },
        {
          title: "Advanced JavaScript",
          lessons: ["ES6 Features", "Async/Await", "Promises", "Modules"],
        },
        {
          title: "Python Fundamentals",
          lessons: [
            "Python syntax",
            "Data structures",
            "Functions and modules",
          ],
        },
      ],
      instructor: {
        name: "John Doe",
        title: "Senior Developer & Instructor",
        rating: 4.8,
        students: 15000,
        courses: 12,
        bio: "John is a passionate educator with over 10 years of experience in web development. He has taught thousands of students worldwide.",
      },
      reviewsSection: [
        {
          name: "Alice Johnson",
          rating: 5,
          comment: "Excellent course! Very detailed and easy to follow.",
          date: "2 days ago",
        },
        {
          name: "Bob Smith",
          rating: 4,
          comment: "Great content, would recommend to beginners.",
          date: "1 week ago",
        },
        {
          name: "Carol White",
          rating: 5,
          comment:
            "Best PHP course I've taken. The instructor explains everything clearly.",
          date: "2 weeks ago",
        },
      ],
    },
  },
};

export default courseData;