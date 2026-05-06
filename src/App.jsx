import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="header">
        <h1>AI Workflow Automation Platform</h1>
      </div>

      <div className="workflow-card">
        <h2>Meeting Summarizer Workflow</h2>

        <div className="workflow-steps">
          <p>Workflow Steps:</p>

          <ul>
            <li>Summarize Text</li>
            <li>Generate Tasks</li>
          </ul>
        </div>

        <button className="execute-btn">
          Execute Workflow
        </button>
      </div>
    </div>
  );
}

export default App;