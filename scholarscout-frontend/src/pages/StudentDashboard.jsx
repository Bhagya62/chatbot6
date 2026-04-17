import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

import "../styles/StudentDashboard.css";
import Chat from "./Chat";
export default function StudentDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  // Load student profile
  const loadProfile = async () => {
    try {
      const res = await api.get("/profile");
      if (res.data) {
        setProfile(res.data);
        generateSuggestions(res.data);
      }
    } catch (err) {
      console.log("No profile found.");
      navigate("/profile"); // redirect if profile not set
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  // Generate AI-like suggestions based on profile
  const generateSuggestions = ({ interests = [], skills = [] }) => {
    const lowerInterests = interests.map((i) => i.toLowerCase());
    const lowerSkills = skills.map((s) => s.toLowerCase());

    let sug = [];

    if (lowerInterests.includes("ai") || lowerSkills.includes("machine learning"))
      sug.push("AI CHATBOT In progress... ");

    if (lowerInterests.includes("web") || lowerSkills.includes("javascript"))
      sug.push("Build modern web apps using React and NodeJS.");

    if (lowerInterests.includes("data") || lowerSkills.includes("sql"))
      sug.push("Practice Data Analysis & SQL queries on HackerRank.");

    if (lowerInterests.includes("competitive") || lowerSkills.includes("algorithms"))
      sug.push("Solve algorithm problems on LeetCode and Codeforces.");

    if (sug.length === 0)
      sug.push("Keep exploring new skills to get personalized career suggestions!");

    setSuggestions(sug);
  };

  if (!profile) return <p>Loading Dashboard...</p>;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome, {profile.name || "Student"}!</h1>
        <p>Your personalized AI career guide dashboard</p>
      </header>

      <section className="ai-suggestor">
        <h2>AI Suggestor</h2>
        <div className="flashcards-container">
          {suggestions.map((s, index) => (
            <div key={index} className="flashcard">
              <p>{s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="career-guide">
        <h2>Career Guide</h2>
        <div className="career-cards">
          <div className="career-card">
            <h3>Recommended Fields</h3>
            <p>
              Based on your interests in {profile.interests.join(", ")}, you may explore:
              AI, Web Development, Data Analysis, or Competitive Programming.
            </p>
          </div>
          <div className="career-card">
            <h3>Skill Enhancement</h3>
            <p>
              Improve your skills in {profile.skills.join(", ")} by taking online courses,
              practicing coding challenges, and building projects.
            </p>
          </div>
          <div className="career-card">
            <h3>College  Prediction Module</h3>
            <p>
               Based on your Rank and category know the colleges that best alligned with your goals.
            </p>
          </div>
        </div>
        <div className="feature-card" onClick={() => navigate("/Chat")}>
  <span className="card-icon">🤖</span>
  <h3>AI Chatbot</h3>
  <p>Get personalized career guidance</p>
  <button className="card-btn">Start Chat</button>
</div>
      </section>
    </div>
  );
}
