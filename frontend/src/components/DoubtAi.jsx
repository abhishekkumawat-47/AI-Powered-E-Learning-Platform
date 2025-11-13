import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { server } from "../main";
import { FaUserNinja } from "react-icons/fa";
import { IoChatbubbleEllipsesOutline, IoClose } from "react-icons/io5";
import { FiCornerDownRight } from "react-icons/fi";
import ReactMarkdown from 'react-markdown';

// Optional CSS for markdown styling
const markdownStyles = `
.markdown-content a {
  color: #3b82f6;
  text-decoration: underline;
}

.markdown-content blockquote {
  border-left: 3px solid #6b7280;
  padding-left: 1rem;
  margin-left: 0;
  margin-right: 0;
  font-style: italic;
  color: #9ca3af;
}

.markdown-content code {
  font-family: monospace;
}

.markdown-content h2::after,
.markdown-content h3::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, #3b82f6, transparent);
}
`;

const DoubtChat = ({ lectureId }) => {
  const [question, setQuestion] = useState("");
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  
  const chatEndRef = useRef(null);
  
  // Scroll to bottom when new answers come in
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [answers]);

  const askDoubt = async (detailed = false) => {
    if (!question.trim()) return;
    
    setLoading(true);
    try {
      const { data } = await axios.post(`${server}/user/ask-doubt`, {
        question,
        detailed,
        lectureId // Pass lecture context
      });
      
      // Add new response to chat history
      setAnswers([
        ...answers,
        { 
          question, 
          answer: data.answer, 
          detailed,
          timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        }
      ]);
      
      // Clear input after sending
      setQuestion("");
    } catch (error) {
      setAnswers([
        ...answers,
        { 
          question, 
          answer: "Failed to get a response. Please try again.", 
          detailed: false,
          timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        }
      ]);
    }
    setLoading(false);
  };

  const requestDetailedAnswer = async (index) => {
    const originalQuestion = answers[index].question;
    
    setLoading(true);
    try {
      const { data } = await axios.post(`${server}/user/ask-doubt`, {
        question: originalQuestion,
        detailed: true,
        lectureId
      });
      
      // Update the answer with detailed explanation
      const updatedAnswers = [...answers];
      updatedAnswers[index] = {
        ...updatedAnswers[index],
        detailedAnswer: data.answer,
        detailed: true
      };
      
      setAnswers(updatedAnswers);
    } catch (error) {
      const updatedAnswers = [...answers];
      updatedAnswers[index] = {
        ...updatedAnswers[index],
        detailedAnswer: "Failed to get a detailed explanation. Please try again.",
        detailed: true
      };
      setAnswers(updatedAnswers);
    }
    setLoading(false);
  };

  return (
    <>
      {/* Include markdown styles */}
      <style>{markdownStyles}</style>
      
      <div className="relative z-50">
        {/* Floating Button to Open Chat */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg flex items-center justify-center"
          aria-label="Toggle doubt chat"
        >
          {isOpen ? (
            <IoClose className="text-xl" />
          ) : (
            <IoChatbubbleEllipsesOutline className="text-xl" />
          )}
        </motion.button>

        {/* Chat Box */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-20 right-6 w-80 md:w-96 bg-gray-800 rounded-lg shadow-xl overflow-hidden border border-gray-700 flex flex-col"
            >
              {/* Header */}
              <div className="bg-blue-600 p-3 text-white font-medium flex items-center justify-between">
                <div className="flex items-center">
                  <FaUserNinja className="mr-2" />
                  <span>Lecture Assistant</span>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-blue-700 rounded-full p-1"
                >
                  <IoClose />
                </button>
              </div>
              
              {/* Chat Messages */}
              <div className="flex-1 p-3 overflow-y-auto max-h-80 bg-gray-900">
                {answers.length === 0 ? (
                  <div className="text-gray-400 text-center py-8">
                    Ask any questions about the lecture
                  </div>
                ) : (
                  <div className="space-y-4">
                    {answers.map((item, index) => (
                      <div key={index} className="space-y-2">
                        {/* Question */}
                        <div className="flex justify-end">
                          <div className="bg-blue-600 text-white px-3 py-2 rounded-lg max-w-3/4 text-sm">
                            {item.question}
                          </div>
                        </div>
                        
                        {/* Basic Answer */}
                        <div className="flex items-start space-x-2">
                          <FaUserNinja className="text-yellow-400 mt-1 text-lg flex-shrink-0" />
                          <div className="bg-gray-800 text-white px-3 py-2 rounded-lg text-sm max-w-3/4">
                            {item.answer}
                            <div className="text-xs text-gray-400 mt-1">
                              {item.timestamp}
                            </div>
                          </div>
                        </div>
                        
                        {/* Detailed Answer Button */}
                        {!item.detailedAnswer && (
                          <div className="flex justify-center">
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => requestDetailedAnswer(index)}
                              className="bg-gray-700 hover:bg-gray-600 text-xs text-gray-300 px-3 py-1 rounded flex items-center"
                              disabled={loading}
                            >
                              <FiCornerDownRight className="mr-1" />
                              {loading && index === answers.length - 1 ? "Loading..." : "Explain in detail"}
                            </motion.button>
                          </div>
                        )}
                        
                        {/* Detailed Answer with Markdown */}
                        {item.detailedAnswer && (
                          <div className="flex items-start space-x-2">
                            <FaUserNinja className="text-yellow-400 mt-1 text-lg flex-shrink-0" />
                            <div className="bg-gray-700 text-white px-3 py-2 rounded-lg text-sm max-w-3/4 markdown-content">
                              <ReactMarkdown
                                components={{
                                  h2: ({ node, ...props }) => <h2 className="text-blue-300 font-bold mt-3 mb-1 text-base" {...props} />,
                                  h3: ({ node, ...props }) => <h3 className="text-blue-200 font-bold mt-2 mb-1 text-sm" {...props} />,
                                  p: ({ node, ...props }) => <p className="mb-2" {...props} />,
                                  ul: ({ node, ...props }) => <ul className="list-disc pl-4 mb-2" {...props} />,
                                  ol: ({ node, ...props }) => <ol className="list-decimal pl-4 mb-2" {...props} />,
                                  li: ({ node, ...props }) => <li className="mb-1" {...props} />,
                                  code: ({ node, inline, ...props }) => 
                                    inline ? 
                                      <code className="bg-gray-800 px-1 rounded" {...props} /> : 
                                      <pre className="bg-gray-900 p-2 rounded overflow-x-auto my-2"><code {...props} /></pre>,
                                  strong: ({ node, ...props }) => <strong className="text-yellow-200" {...props} />
                                }}
                              >
                                {item.detailedAnswer}
                              </ReactMarkdown>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>
                )}
              </div>
              
              {/* Input Area */}
              <div className="p-3 bg-gray-800 border-t border-gray-700">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && askDoubt(false)}
                    placeholder="Ask about this lecture..."
                    className="flex-1 bg-gray-700 text-white px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={loading}
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => askDoubt(false)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm flex-shrink-0"
                    disabled={loading}
                  >
                    {loading ? "..." : "Ask"}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default DoubtChat;