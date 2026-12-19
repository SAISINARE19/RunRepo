import { Box, CheckCircle2, Code2, Copy, Github, Sparkles } from "lucide-react";
import {
  cliInstallCommands,
  cliReferenceCommands,
  cliVersion,
  integrationCards,
} from "../mocks/cliIntegrations";

interface CliIntegrationsPageProps {
  onNotice: (message: string) => void;
}

export default function CliIntegrationsPage({
  onNotice,
}: CliIntegrationsPageProps) {
  async function copyCommand(command: string, label: string) {
    try {
      await navigator.clipboard.writeText(command);
      onNotice(`${label} copied to the clipboard.`);
    } catch {
      onNotice(
        `Could not copy ${label.toLowerCase()}. Clipboard access was denied.`,
      );
    }
  }

  return (
    <div className="cli-integrations-page">
      <header className="cli-integrations-heading">
        <div>
          <h1>CLI &amp; Integrations</h1>
          <p>
            Launch repositories from your terminal and connect VS Code, GitHub,
            Docker, and AI providers
          </p>
        </div>
        <button
          className="cli-integrations-verify"
          type="button"
          onClick={() =>
            onNotice(
              "Verify CLI in PATH is preview-only; no local CLI check was performed.",
            )
          }
        >
          <CheckCircle2 size={14} aria-hidden="true" />
          Verify CLI in PATH
        </button>
      </header>

      <section
        className="cli-install-card"
        aria-labelledby="cli-install-heading"
      >
        <div className="cli-install-heading">
          <div>
            <h2 id="cli-install-heading">Install RepoRun CLI</h2>
            <p>
              Control containers and launch GitHub repos directly from any
              shell.
            </p>
          </div>
          <span className="cli-status-badge">{cliVersion} Installed</span>
        </div>
        <div className="cli-install-commands">
          {cliInstallCommands.map(({ id, label, command }) => (
            <div className="cli-install-command" key={id}>
              <code>{command}</code>
              <button
                type="button"
                aria-label={`Copy ${label}`}
                onClick={() => copyCommand(command, label)}
              >
                <Copy size={14} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section
        className="cli-reference-card"
        aria-labelledby="cli-reference-heading"
      >
        <h2 id="cli-reference-heading">Quick Reference Commands</h2>
        <ul>
          {cliReferenceCommands.map(({ id, command, description }) => (
            <li key={id}>
              <div>
                <code>{command}</code>
                <p>{description}</p>
              </div>
              <button
                type="button"
                onClick={() => copyCommand(command, "Sample command")}
              >
                <Copy size={13} aria-hidden="true" />
                Copy
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="cli-integrations-grid"
        aria-label="Sample integrations"
      >
        {integrationCards.map((integration) => {
          const Icon =
            integration.icon === "code"
              ? Code2
              : integration.icon === "github"
                ? Github
                : integration.icon === "docker"
                  ? Box
                  : Sparkles;
          return (
            <article
              className={`cli-integration-card is-${integration.id}`}
              key={integration.id}
            >
              <div className="cli-integration-icon" aria-hidden="true">
                <Icon size={17} />
              </div>
              <div className="cli-integration-copy">
                <div className="cli-integration-title">
                  <h3>{integration.name}</h3>
                  <span>{integration.status}</span>
                </div>
                <p>{integration.description}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNotice(
                    `${integration.action} ${integration.name} is preview-only; no integration settings were changed.`,
                  )
                }
              >
                {integration.action}
              </button>
            </article>
          );
        })}
      </section>

      <p className="cli-integrations-disclaimer">
        Sample configuration · CLI status and integrations are illustrative;
        this preview does not connect to local tools or external services.
      </p>
    </div>
  );
}
