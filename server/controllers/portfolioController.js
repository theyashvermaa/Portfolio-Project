// @desc    Get Portfolio Data
// @route   GET /api/portfolio
// @access  Public
const getPortfolioData = async (req, res) => {
  const portfolioInfo = {
    personal: {
      name: "Yash Verma",
      role: "Full Stack MERN Developer",
      tagline: "Building High-Performance Full-Stack Applications, AI Integrations & Scalable REST APIs",
      location: "New Delhi, India",
      phone: "+91 7065599641",
      email: "tyv912005@gmail.com",
      github: "https://github.com/yashverma",
      linkedin: "https://linkedin.com/in/yashverma",
      summary: "Computer Science undergraduate who has Architected and Shipped Full-Stack Web Applications using the MERN Stack and Next.js. Led end-to-end development cycles including System Design, REST API Engineering, AI Integration, and real-time feature delivery. Backed by 500+ solved LeetCode Problems, Two Hackathon Deployments, and a solid foundation in Data Structures, Algorithms, and Software Engineering."
    },
    stats: {
      leetcodeSolved: "500+",
      hackathonsDeployed: "2",
      cgpa: "7.9 / 10",
      acceptanceRate: "80%+"
    }
  };

  res.json({
    success: true,
    data: portfolioInfo
  });
};

module.exports = {
  getPortfolioData
};
