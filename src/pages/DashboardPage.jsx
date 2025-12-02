import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Upload, FileText, Briefcase, MessageSquare, 
  DollarSign, BookOpen, AlertCircle, BarChart3, 
  Brain, LogOut, TrendingUp
} from 'lucide-react';
import authService from '../services/authService';
import aiService from '../services/aiService';
import storageService from '../services/storageService';
import { formatCurrency } from '../utils/helpers';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('matcher');
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
  }, [navigate]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setResume({ 
          name: file.name, 
          content: event.target.result
        });
      };
      reader.readAsText(file);
    }
  };

  const handleAnalyze = async () => {
    if (!resume || !jobDescription) {
      alert('Please upload resume and enter job description');
      return;
    }

    setLoading(true);
    try {
      const analysis = await aiService.analyzeResume(
        resume.content, 
        jobDescription
      );
      
      const questions = await aiService.generateInterviewQuestions(
        resume.content, 
        jobDescription
      );
      
      const salary = await aiService.predictSalary(resume.content);
      const skillsGap = await aiService.analyzeSkillsGap(resume.content, jobDescription);
      const careerPath = await aiService.visualizeCareerPath(resume.content);
      const market = await aiService.analyzeMarket();
      const bias = await aiService.detectJobBias(jobDescription);

      setAnalysisResult({ 
        ...analysis, 
        questions, 
        salary, 
        skillsGap, 
        careerPath, 
        market, 
        bias 
      });
      
      storageService.saveAnalysis({
        matchScore: analysis.matchScore,
        ...analysis
      });
      
    } catch (error) {
      alert('Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Brain className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI Resume Matcher Pro</h1>
              <p className="text-sm text-gray-600">Welcome, {user.name}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 mt-6">
        <div className="bg-white rounded-lg shadow-sm p-1 flex space-x-1 overflow-x-auto">
          {[
            { id: 'matcher', icon: FileText, label: 'Matcher' },
            { id: 'interview', icon: MessageSquare, label: 'Interview' },
            { id: 'salary', icon: DollarSign, label: 'Salary' },
            { id: 'skills', icon: BookOpen, label: 'Skills Gap' },
            { id: 'career', icon: TrendingUp, label: 'Career Path' },
            { id: 'market', icon: BarChart3, label: 'Market' },
            { id: 'bias', icon: AlertCircle, label: 'Bias Check' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="text-sm">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'matcher' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Upload Resume */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Upload Resume</h2>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileUpload}
                  className="w-full p-2 border rounded"
                />
                {resume && (
                  <p className="mt-2 text-sm text-green-600">✓ {resume.name}</p>
                )}
              </div>

              {/* Job Description */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Job Description</h2>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste job description here..."
                  className="w-full h-48 p-4 border rounded-lg"
                />
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Analyzing...' : 'Analyze with AI'}
                </button>
              </div>
            </div>

            {/* Results */}
            <div>
              {analysisResult && (
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                  <h3 className="text-lg font-semibold mb-2">Match Score</h3>
                  <div className="text-5xl font-bold">{analysisResult.matchScore}%</div>
                  <p className="mt-2">Excellent Match!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Interview Questions Tab */}
        {activeTab === 'interview' && analysisResult?.questions && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">AI Interview Questions</h2>
            <div className="space-y-4">
              {analysisResult.questions.map((q, idx) => (
                <div key={idx} className="border-l-4 border-blue-600 bg-blue-50 p-4 rounded">
                  <span className="font-bold text-blue-600">Q{idx + 1}: </span>
                  <span>{q}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Salary Tab */}
        {activeTab === 'salary' && analysisResult?.salary && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Salary Prediction</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-green-50 rounded-lg p-6">
                <p className="text-sm text-green-700">Minimum</p>
                <p className="text-3xl font-bold text-green-800">
                  {formatCurrency(analysisResult.salary.min)}
                </p>
              </div>
              <div className="bg-blue-50 rounded-lg p-6">
                <p className="text-sm text-blue-700">Maximum</p>
                <p className="text-3xl font-bold text-blue-800">
                  {formatCurrency(analysisResult.salary.max)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Skills Gap Tab */}
        {activeTab === 'skills' && analysisResult?.skillsGap && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Skills Gap Analysis</h2>
            <div className="space-y-4">
              {analysisResult.skillsGap.map((item, idx) => (
                <div key={idx} className="border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-lg">{item.skill}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      item.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.priority} Priority
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">📚 Recommended Courses:</p>
                  {item.courses.map((course, i) => (
                    <div key={i} className="bg-blue-50 p-2 rounded mb-1">
                      <span className="text-sm text-blue-800">{course}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Career Path Tab */}
        {activeTab === 'career' && analysisResult?.careerPath && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Career Path</h2>
            <div className="space-y-4">
              {analysisResult.careerPath.map((path, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="bg-purple-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <div className="flex-1 bg-purple-50 rounded-lg p-4">
                    <h3 className="font-bold">{path.role}</h3>
                    <div className="flex justify-between text-sm mt-2">
                      <span>⏱️ {path.timeframe}</span>
                      <span className="text-purple-700">{path.probability}% probability</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Market Analysis Tab */}
        {activeTab === 'market' && analysisResult?.market && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Market Analysis</h2>
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="bg-indigo-50 rounded-lg p-6">
                <h3 className="font-semibold text-indigo-900 mb-2">Demand</h3>
                <p className="text-3xl font-bold text-indigo-600">{analysisResult.market.demandTrend}</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="font-semibold text-purple-900 mb-2">Competition</h3>
                <p className="text-3xl font-bold text-purple-600">{analysisResult.market.competitionLevel}</p>
              </div>
            </div>
            <h3 className="font-semibold mb-3">Top Skills in Demand</h3>
            <div className="flex flex-wrap gap-2">
              {analysisResult.market.topSkillsInMarket.map((skill, idx) => (
                <span key={idx} className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Bias Detection Tab */}
        {activeTab === 'bias' && analysisResult?.bias && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Bias Detection</h2>
            {analysisResult.bias.hasIssues ? (
              <>
                <div className="bg-red-50 border-l-4 border-red-600 p-4 mb-6">
                  <p className="text-red-800 font-semibold">⚠️ Potential Bias Detected</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-3">Issues:</h3>
                    {analysisResult.bias.issues.map((issue, idx) => (
                      <div key={idx} className="bg-red-50 border border-red-200 rounded p-3 mb-2">
                        <p className="text-red-800 text-sm">{issue}</p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">Recommendations:</h3>
                    {analysisResult.bias.suggestions.map((suggestion, idx) => (
                      <div key={idx} className="bg-green-50 border border-green-200 rounded p-3 mb-2 flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <p className="text-green-800 text-sm">{suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-green-50 border-l-4 border-green-600 p-6 text-center">
                <p className="text-6xl mb-4">✓</p>
                <p className="text-green-800 font-semibold text-lg">No Bias Detected</p>
                <p className="text-green-700 text-sm mt-2">Your job description uses inclusive language.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;