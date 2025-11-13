const express = require('express');
const router = express.Router();
const getAllCourses = require('../coursesFunction/getAllCourses');
const getOneCourse = require('../coursesFunction/getOneCourse');
const isLoggedIn = require('../middleware/isLoggedIn')
const fetchLectures = require('../lecturesFuction/fetchAllLectures');
const fetchOneLectures = require('../lecturesFuction/fetchOneLecture');
const getMyCourses = require('../coursesFunction/getMyCourses');
const checkout = require('../coursesFunction/CheckOut');
const paymentVarification = require('../coursesFunction/paymentVarification');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
// Get all courses

router.get('/course/all' , getAllCourses);
router.get('/course/:id' , isLoggedIn, getOneCourse);

router.get('/lectures/:id', isLoggedIn, fetchLectures);

router.get('/lecture/:id', isLoggedIn, fetchOneLectures);
router.get('/mycourses', isLoggedIn, getMyCourses);

router.post('/course/checkout/:id', isLoggedIn, checkout)
router.post('/verification/:id', isLoggedIn, paymentVarification);


// Route to handle student doubts
router.post("/ask-doubt", async (req, res) => {
  const { question, detailed, lectureId } = req.body;

  if (!question) {
    return res.status(400).json({ error: "Question is required" });
  }

  try {
    // Create base prompt
    let promptContext = lectureId ? `[Regarding lecture ${lectureId}] ` : '';
    
    // Build different prompts based on whether detailed explanation is requested
    let prompt;
    if (detailed) {
      prompt = `${promptContext}Please provide a detailed explanation for this question: "${question}"
      
Format your answer with:
1. Clear section headings using markdown (## Heading) where appropriate
2. Short paragraphs with line breaks between them
3. Bullet points for lists
4. Bold text (**important terms**) for key concepts
5. Code examples in code blocks if relevant
6. 2-3 sentence summary at the beginning

Make sure the explanation is comprehensive but well-structured for easy reading.`;
    } else {
      prompt = `${promptContext}Please provide a brief and concise answer (2-3 sentences) to this question: "${question}"`;
    }

    // Generate AI response
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let answer = response.text();
    
    // For detailed answers, ensure proper formatting is preserved
    if (detailed) {
      // Optional: You could process the answer here to ensure consistent formatting
      // For example, adding spacing between sections if missing
      
      // If your frontend renders markdown, make sure it's properly escaped
      // If not, you might want to convert markdown to HTML here
    }

    res.json({ answer });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to get AI response" });
  }
});

module.exports = router;