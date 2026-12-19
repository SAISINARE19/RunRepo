  import { useState } from "react";
import {
  AlertTriangle,
  ClipboardPaste,
  FolderOpen,
  Github,
  Play,
  ScanSearch,
} from "lucide-react";
import {
  recentRepositoryExamples,
  sampleExecutionPlan,
  sampleRepositoryAnalysis,
  sampleRepositoryUrl,
} from "../mocks/importRepository";

interface ImportRepositoryPageProps {
  onNotice: (message: string) => void;
  onReviewRun: () => void;
}

const branches = ["main", "canary", "feat/app-router"];

export default function ImportRepositoryPage({
  onNotice,
  onReviewRun,
}: ImportRepositoryPageProps) {
  const [repositoryUrl, setRepositoryUrl] = useState(sampleRepositoryUrl);
  const [branch, setBranch] = useState(branches[0]);
  const [baseImage, setBaseImage] = useState<string>(
    sampleExecutionPlan.baseImage,
  );
  const [installCommand, setInstallCommand] = useState<string>(
    sampleExecutionPlan.installCommand,
  );
  const [startupCommand, setStartupCommand] = useState<string>(
    sampleExecutionPlan.startupCommand,
  );
  const [containerPort, setContainerPort] = useState<string>(
    sampleExecutionPlan.containerPort,
  );
  
  const [memoryLimit, setMemoryLimit] = useState<string>(
    sampleExecutionPlan.memoryLimit,
  );

  function analyzeRepository(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const githubUrlPattern = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/i;

    if (!githubUrlPattern.test(repositoryUrl.trim())) {
      onNotice("Enter a valid GitHub repository URL to continue.");
      return;
    }

    onNotice(
      "Analysis is a preview only. No repository was fetched; the details below are sample data.",
    );
  }

  return (
    <div className="import-page">
      <header className="import-page-heading">
        <div>
          <h1>Import New Repository</h1>
          <p>
            Analyze a GitHub repository or local folder to generate an isolated
            Docker execution plan
          </p>
        </div>
        <button
          className="import-local-button"
          type="button"
          onClick={() =>
            onNotice(
              "Local folder import isn't connected; no files were accessed.",
            )
          }
        >
          <FolderOpen size={14} />
          Import Local Folder
        </button>
      </header>

      <form className="repository-form-card" onSubmit={analyzeRepository}>
        <div className="repository-form-grid">
          <label className="repository-field">
            <span>GitHub Repository URL</span>
            <span className="repository-field-control">
              <Github size={14} aria-hidden="true" />
              <input
                type="url"
                required
                value={repositoryUrl}
                onChange={(event) => setRepositoryUrl(event.target.value)}
                aria-label="GitHub Repository URL"
                spellCheck={false}
              />
            </span>
          </label>

          <label className="repository-field branch-field">
            <span>Branch</span>
            <select
              value={branch}
              onChange={(event) => setBranch(event.target.value)}
              aria-label="Branch"
            >
              {branches.map((branchName) => (
                <option key={branchName} value={branchName}>
                  {branchName}
                </option>
              ))}
            </select>
          </label>

          <div className="repository-form-actions">
            <button
              className="import-secondary-button"
              type="button"
              onClick={() =>
                onNotice("Clipboard access isn't connected in this preview.")
              }
            >
              <ClipboardPaste size={14} />
              Clipboard
            </button>
            <button className="import-primary-button" type="submit">
              <ScanSearch size={14} />
              Analyze
            </button>
          </div>
        </div>

        <div className="recent-repositories">
          <span>Recent:</span>
          {recentRepositoryExamples.map((repository) => (
            <button
              className="recent-repository-chip"
              key={repository.name}
              type="button"
              onClick={() => setRepositoryUrl(repository.url)}
            >
              {repository.name}
            </button>
          ))}
        </div>
      </form>

      <div className="import-results-grid">
        <section
          className="repository-analysis-card"
          aria-labelledby="sample-repository-title"
        >
          <header className="repository-analysis-heading">
            <span className="repository-avatar">
              {sampleRepositoryAnalysis.initials}
            </span>
            <div className="repository-summary">
              <h2 id="sample-repository-title">
                {sampleRepositoryAnalysis.name}
              </h2>
              <p>{sampleRepositoryAnalysis.description}</p>
            </div>
            <span className="analysis-preview-badge">Sample preview</span>
          </header>

          <div className="repository-metadata-grid">
            {sampleRepositoryAnalysis.metadata.map((item) => (
              <div className="repository-metadata-item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>

          <div className="environment-variable-section">
            <h3>Detected Environment Variables</h3>
            <div className="environment-variable-list">
              {sampleRepositoryAnalysis.environmentVariables.map((variable) => (
                <span
                  className={`environment-variable-chip${variable.required ? " is-required" : ""}`}
                  key={variable.name}
                >
                  {variable.name} ({variable.required ? "Required" : "Optional"}
                  )
                </span>
              ))}
            </div>
          </div>

          <div className="lifecycle-warning">
            <AlertTriangle size={15} aria-hidden="true" />
            <div>
              <h3>1 Lifecycle Script Notice</h3>
              <p>
                Sample dependency{" "}
                <code>
                  {sampleRepositoryAnalysis.lifecycleScript.dependency}
                </code>{" "}
                has a{" "}
                <code>{sampleRepositoryAnalysis.lifecycleScript.script}</code>{" "}
                script. This preview does not execute it.
              </p>
            </div>
          </div>
        </section>

        <section
          className="execution-plan-card"
          aria-labelledby="execution-plan-title"
        >
          <header>
            <h2 id="execution-plan-title">Execution Plan</h2>
            <p>Customize container commands before launching</p>
          </header>

          <label className="execution-field">
            <span>Base Docker Image</span>
            <input
              value={baseImage}
              onChange={(event) => setBaseImage(event.target.value)}
            />
          </label>
          <label className="execution-field">
            <span>Install Command</span>
            <input
              value={installCommand}
              onChange={(event) => setInstallCommand(event.target.value)}
            />
          </label>
          <label className="execution-field">
            <span>Startup Command</span>
            <input
              value={startupCommand}
              onChange={(event) => setStartupCommand(event.target.value)}
            />
          </label>

          <div className="execution-limits">
            <label className="execution-field">
              <span>Container Port</span>
              <input
                inputMode="numeric"
                value={containerPort}
                onChange={(event) => setContainerPort(event.target.value)}
              />
            </label>
            <label className="execution-field">
              <span>Memory Limit</span>
              <input
                value={memoryLimit}
                onChange={(event) => setMemoryLimit(event.target.value)}
              />
            </label>
          </div>

          <button
            className="review-run-button"
            type="button"
            onClick={onReviewRun}
          >
            <Play size={14} />
            Review &amp; Run Project
          </button>
        </section>
      </div>
    </div>
  );
}
