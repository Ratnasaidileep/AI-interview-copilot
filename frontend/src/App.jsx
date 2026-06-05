import { useState } from "react";

function App() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");
  const [atsResult, setAtsResult] = useState(null);

  const uploadResume = async () => {
    if (!resume) {
      alert("Select a resume first");
      return;
    }

    const formData = new FormData();
    formData.append("file", resume);

    try {
      await fetch(
        "http://127.0.0.1:8000/upload-resume",
        {
          method: "POST",
          body: formData,
        }
      );

      alert("Resume Uploaded Successfully");
    } catch (error) {
      console.error(error);
      alert("Upload Failed");
    }
  };

  const analyzeATS = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/analyze-resume",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            job_description: jobDescription,
          }),
        }
      );

      const data = await response.json();

      setAtsResult(data);
    } catch (error) {
      console.error(error);
    }
  };

  const generateQuestions = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/ai-generate-questions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            job_description: jobDescription,
          }),
        }
      );

      const data = await response.json();

      setResult(data.questions);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      <div className="max-w-6xl mx-auto p-8">

        <div className="text-center mb-12">
          <h1 className="text-7xl font-extrabold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            AI Interview Copilot
          </h1>

          <p className="text-slate-400 mt-4 text-lg">
            ATS Analysis • Resume Intelligence • AI Interview Preparation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Resume Upload Card */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

            <div className="flex items-center gap-3 mb-6">
              📄
              <h2 className="text-2xl font-semibold">
                Upload Resume
              </h2>
            </div>

            <label
              className="
                flex flex-col items-center justify-center
                w-full h-40
                border-2 border-dashed border-cyan-400/40
                rounded-2xl
                cursor-pointer
                hover:border-cyan-400
                hover:bg-cyan-500/5
                transition-all duration-300
              "
            >
              <div className="text-5xl mb-2">📄</div>

              <p className="text-slate-300 font-medium">
                Click to upload your resume
              </p>

              <p className="text-slate-500 text-sm mt-1">
                PDF files only
              </p>

              {resume && (
                <p className="mt-3 text-cyan-400 font-semibold">
                  {resume.name}
                </p>
              )}

              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setResume(e.target.files[0])}
                className="hidden"
              />
            </label>

            <button
              onClick={uploadResume}
              className="mt-6 w-full bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 rounded-xl py-3 font-semibold shadow-lg"
            >
              Upload Resume
            </button>

          </div>

          {/* Job Description Card */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

            <div className="flex items-center gap-3 mb-6">
              💼
              <h2 className="text-2xl font-semibold">
                Job Description
              </h2>
            </div>

            <textarea
              rows="8"
              value={jobDescription}
              onChange={(e) =>
                setJobDescription(e.target.value)
              }
              placeholder="Paste Job Description Here..."
              className="w-full bg-slate-800 rounded-xl p-4 resize-none"
            />

            <button
              onClick={analyzeATS}
              className="mt-4 w-full bg-green-600 hover:bg-green-500 transition-all duration-300 rounded-xl py-3 font-semibold shadow-lg"
            >
              Analyze ATS Score
            </button>

            <button
              onClick={generateQuestions}
              className="mt-4 w-full bg-violet-500 hover:bg-violet-400 transition-all duration-300 rounded-xl py-3 font-semibold shadow-lg"
            >
              ✨ Generate AI Questions
            </button>

          </div>

        </div>

        {/* ATS Results Card */}
        {atsResult && (
          <div className="mt-10 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

            <h2 className="text-3xl font-bold mb-8 text-center">
              ATS Analysis
            </h2>

            <div className="text-center mb-8">

              <div
                className={`text-7xl font-bold ${
                  atsResult.ats_score >= 70
                    ? "text-green-400"
                    : atsResult.ats_score >= 40
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}
              >
                {atsResult.ats_score}%
              </div>

              <p className="text-slate-400 mt-2">
                ATS Match Score
              </p>

            </div>

            <h3 className="text-xl font-semibold mb-4">
              Missing Skills
            </h3>

            <div className="flex flex-wrap gap-3">
              {atsResult.missing_keywords?.map(
                (skill, index) => (
                  <span
                    key={index}
                    className="bg-red-500/20 text-red-300 px-4 py-2 rounded-full"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>

          </div>
        )}

        {/* Questions Card */}
        <div className="mt-10 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

          <div className="flex items-center gap-3 mb-6">
            📝
            <h2 className="text-2xl font-semibold">
              Generated Questions
            </h2>
          </div>

          <div className="whitespace-pre-wrap text-slate-200 leading-8">
            {result || "Questions will appear here..."}
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;