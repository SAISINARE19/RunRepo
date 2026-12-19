import { useState } from "react";
import {
  AlertCircle,
  Eye,
  EyeOff,
  FileUp,
  KeyRound,
  Plus,
  Save,
  X,
} from "lucide-react";
import {
  sampleEnvironmentVariables,
  type EnvironmentVariable,
} from "../mocks/environmentVariables";

type DialogMode = "add" | "edit" | "import" | null;

interface EnvironmentVariablesPageProps {
  onNotice: (message: string) => void;
}

const variableNamePattern = /^[A-Za-z_][A-Za-z0-9_]*$/;
const sensitiveNamePattern = /(KEY|SECRET|TOKEN|PASSWORD|CREDENTIAL)/i;

export default function EnvironmentVariablesPage({
  onNotice,
}: EnvironmentVariablesPageProps) {
  const [variables, setVariables] = useState(sampleEnvironmentVariables);
  const [visibleValues, setVisibleValues] = useState<Set<string>>(new Set());
  const [dialogMode, setDialogMode] = useState<DialogMode>(null);
  const [editingName, setEditingName] = useState<string | null>(null);
  const [variableName, setVariableName] = useState("");
  const [variableValue, setVariableValue] = useState("");
  const [importContent, setImportContent] = useState("");
  const [formError, setFormError] = useState("");

  function openEditor(variable?: EnvironmentVariable) {
    setEditingName(variable?.name ?? null);
    setVariableName(variable?.name ?? "");
    setVariableValue(variable?.value ?? "");
    setFormError("");
    setDialogMode(variable ? "edit" : "add");
  }

  function closeDialog() {
    setDialogMode(null);
    setEditingName(null);
    setFormError("");
  }

  function saveVariable(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = variableName.trim();
    const value = variableValue.trim();

    if (!variableNamePattern.test(name)) {
      setFormError(
        "Use letters, numbers, and underscores; the name must start with a letter or underscore.",
      );
      return;
    }
    if (!value) {
      setFormError("Enter a value before saving.");
      return;
    }
    if (
      editingName === null &&
      variables.some((variable) => variable.name === name)
    ) {
      setFormError("A variable with this name already exists.");
      return;
    }

    setVariables((current) =>
      editingName
        ? current.map((variable) =>
            variable.name === editingName ? { ...variable, value } : variable,
          )
        : [
            ...current,
            {
              name,
              value,
              required: false,
              sensitive: sensitiveNamePattern.test(name),
            },
          ],
    );
    closeDialog();
    onNotice(
      "Variable updated in this preview only; nothing was written to disk.",
    );
  }

  function importVariables(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedVariables = importContent
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => {
        const separator = line.indexOf("=");
        if (separator <= 0) return null;
        const name = line.slice(0, separator).trim();
        const value = line
          .slice(separator + 1)
          .trim()
          .replace(/^(['"])(.*)\1$/, "$2");
        return variableNamePattern.test(name) && value
          ? {
              name,
              value,
              required: false,
              sensitive: sensitiveNamePattern.test(name),
            }
          : null;
      })
      .filter((variable): variable is EnvironmentVariable => variable !== null);

    if (parsedVariables.length === 0) {
      setFormError("Enter at least one valid NAME=value line.");
      return;
    }

    setVariables((current) => {
      const imported = new Map(
        parsedVariables.map((variable) => [variable.name, variable]),
      );
      return [
        ...current.map((variable) => {
          const replacement = imported.get(variable.name);
          if (!replacement) return variable;
          imported.delete(variable.name);
          return { ...variable, value: replacement.value };
        }),
        ...imported.values(),
      ];
    });
    setImportContent("");
    closeDialog();
    onNotice(
      `${parsedVariables.length} variable${parsedVariables.length === 1 ? "" : "s"} imported into this preview only; no file was read or written.`,
    );
  }

  function toggleValue(name: string) {
    setVisibleValues((current) => {
      const next = new Set(current);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }

  return (
    <div className="environment-variables-page">
      <header className="environment-variables-heading">
        <div>
          <h1>Environment Variables</h1>
          <p>
            next-learn-dashboard · Auto-detected from .env.example and source
            imports
          </p>
        </div>
        <div className="environment-variables-actions">
          <button
            className="environment-action-button"
            type="button"
            onClick={() => {
              setImportContent("");
              setFormError("");
              setDialogMode("import");
            }}
          >
            <FileUp size={14} aria-hidden="true" />
            Import .env
          </button>
          <button
            className="environment-action-button"
            type="button"
            onClick={() => openEditor()}
          >
            <Plus size={14} aria-hidden="true" />
            Add Variable
          </button>
          <button
            className="environment-save-button"
            type="button"
            onClick={() =>
              onNotice(
                "Save & Restart is preview-only; no variables were persisted and no project was restarted.",
              )
            }
          >
            <Save size={14} aria-hidden="true" />
            Save &amp; Restart
          </button>
        </div>
      </header>

      <div className="environment-security-note" role="note">
        <KeyRound size={15} aria-hidden="true" />
        <p>
          Values are masked by default. This preview does not persist or encrypt
          secrets, read local files, or inject values into a container.
        </p>
      </div>

      <div className="environment-table-wrap">
        <table className="environment-table">
          <thead>
            <tr>
              <th scope="col">Variable Name</th>
              <th scope="col">Value</th>
              <th scope="col">Requirement</th>
              <th scope="col" className="environment-actions-heading">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {variables.map((variable) => {
              const isVisible = visibleValues.has(variable.name);
              const isMissing = variable.required && !variable.value;

              return (
                <tr key={variable.name}>
                  <td className="environment-variable-name">
                    <code>{variable.name}</code>
                  </td>
                  <td className="environment-variable-value">
                    {variable.value ? (
                      <code>
                        {!variable.sensitive || isVisible
                          ? variable.value
                          : "•".repeat(26)}
                      </code>
                    ) : (
                      <span className="environment-missing-value">
                        Missing value
                      </span>
                    )}
                  </td>
                  <td>
                    <span
                      className={`environment-requirement${isMissing ? " is-missing" : variable.required ? " is-set" : " is-optional"}`}
                    >
                      {variable.required
                        ? `Required · ${isMissing ? "Missing" : "Set"}`
                        : "Optional"}
                    </span>
                  </td>
                  <td className="environment-row-actions">
                    {variable.value ? (
                      variable.sensitive && (
                        <button
                          className="environment-row-button"
                          type="button"
                          aria-label={`${isVisible ? "Hide" : "Show"} ${variable.name}`}
                          onClick={() => toggleValue(variable.name)}
                        >
                          {isVisible ? (
                            <EyeOff size={12} aria-hidden="true" />
                          ) : (
                            <Eye size={12} aria-hidden="true" />
                          )}
                          {isVisible ? "Hide" : "Show"}
                        </button>
                      )
                    ) : (
                      <button
                        className="environment-row-button is-primary"
                        type="button"
                        aria-label={`Set value for ${variable.name}`}
                        onClick={() => openEditor(variable)}
                      >
                        Set Value
                      </button>
                    )}
                    {variable.value && !variable.required && (
                      <button
                        className="environment-row-button"
                        type="button"
                        onClick={() => openEditor(variable)}
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {dialogMode && (
        <div
          className="environment-dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <section
            className="environment-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="environment-dialog-title"
          >
            <header>
              <div>
                <h2 id="environment-dialog-title">
                  {dialogMode === "import"
                    ? "Import .env"
                    : dialogMode === "add"
                      ? "Add Variable"
                      : `Edit ${editingName}`}
                </h2>
                <p>Changes remain in this screen preview only.</p>
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={closeDialog}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </header>

            {dialogMode === "import" ? (
              <form onSubmit={importVariables}>
                <label htmlFor="environment-import-content">
                  Paste .env content
                </label>
                <textarea
                  id="environment-import-content"
                  value={importContent}
                  onChange={(event) => setImportContent(event.target.value)}
                  placeholder={
                    "API_URL=http://localhost:3000\n# lines beginning with # are ignored"
                  }
                  rows={6}
                />
                <p className="environment-dialog-hint">
                  This does not open or read a file from your computer.
                </p>
                {formError && (
                  <p className="environment-form-error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    {formError}
                  </p>
                )}
                <footer>
                  <button
                    className="environment-action-button"
                    type="button"
                    onClick={closeDialog}
                  >
                    Cancel
                  </button>
                  <button className="environment-save-button" type="submit">
                    Import variables
                  </button>
                </footer>
              </form>
            ) : (
              <form onSubmit={saveVariable}>
                <label htmlFor="environment-variable-name">Variable name</label>
                <input
                  id="environment-variable-name"
                  value={variableName}
                  onChange={(event) => setVariableName(event.target.value)}
                  disabled={editingName !== null}
                  autoComplete="off"
                  spellCheck={false}
                />
                <label htmlFor="environment-variable-value">Value</label>
                <input
                  id="environment-variable-value"
                  type="password"
                  value={variableValue}
                  onChange={(event) => setVariableValue(event.target.value)}
                  autoComplete="new-password"
                />
                {formError && (
                  <p className="environment-form-error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    {formError}
                  </p>
                )}
                <footer>
                  <button
                    className="environment-action-button"
                    type="button"
                    onClick={closeDialog}
                  >
                    Cancel
                  </button>
                  <button className="environment-save-button" type="submit">
                    Save in preview
                  </button>
                </footer>
              </form>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
