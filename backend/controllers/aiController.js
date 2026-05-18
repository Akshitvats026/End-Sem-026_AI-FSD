const axios = require("axios");
const Employee = require("../models/Employee");

const getRecommendations = async (req, res) => {
  try {
    const { employeeId, type } = req.body;
    let employee = null;

    if (employeeId) {
      employee = await Employee.findById(employeeId);
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }
    }

    let prompt = "";
    if (type === "promotion" && employee) {
      prompt = `Analyze this employee for a promotion. Name: ${employee.name}, Department: ${employee.department}, Experience: ${employee.experience} years, Skills: ${employee.skills.join(", ")}, Performance Score: ${employee.performanceScore}/100. Provide a short recommendation (max 3 sentences) on whether they are ready for a promotion and why.`;
    } else if (type === "training" && employee) {
      prompt = `Analyze this employee for training suggestions. Name: ${employee.name}, Department: ${employee.department}, Experience: ${employee.experience} years, Skills: ${employee.skills.join(", ")}, Performance Score: ${employee.performanceScore}/100. Provide 2-3 specific training topics they should focus on to improve.`;
    } else if (type === "feedback" && employee) {
      prompt = `Generate a short constructive AI feedback for this employee. Name: ${employee.name}, Department: ${employee.department}, Performance Score: ${employee.performanceScore}/100. Be encouraging but point out areas of growth.`;
    } else if (type === "ranking") {
      const employees = await Employee.find({}).sort({ performanceScore: -1 });
      const topEmployees = employees.slice(0, 5).map(e => `${e.name} (${e.performanceScore}/100, ${e.department})`).join(", ");
      prompt = `Here are the top performing employees: ${topEmployees}. Write a short congratulatory summary and general team feedback based on this ranking.`;
    } else {
      return res.status(400).json({ message: "Invalid recommendation type or missing employee data" });
    }

    // Try primary model
    const MODELS = [
      "deepseek/deepseek-v4-flash:free",
      "meta-llama/llama-3.3-70b-instruct:free",
      "google/gemma-3-27b-it:free",
      "mistralai/mistral-7b-instruct:free",
    ];

    let aiResponse = "";
    let success = false;
    
    for (const model of MODELS) {
      try {
        const response = await axios.post(
          "https://openrouter.ai/api/v1/chat/completions",
          {
            model: model,
            messages: [{ role: "user", content: prompt }],
          },
          {
            headers: {
              Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
              "Content-Type": "application/json",
            },
          }
        );
        aiResponse = response.data.choices[0].message.content;
        success = true;
        break; // Stop if successful
      } catch (err) {
        console.error(`Model ${model} failed:`, err.message);
        // Continue to the next model
      }
    }

    if (!success) {
      return res.status(500).json({ message: "All AI models failed to respond" });
    }

    res.json({ recommendation: aiResponse });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRecommendations };
