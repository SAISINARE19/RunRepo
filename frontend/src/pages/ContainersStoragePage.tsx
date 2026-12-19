import { useState } from "react";
import {
  Check,
  Database,
  HardDrive,
  Layers3,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  dockerDiskAllocation,
  sampleStorageResources,
  storageTabs,
  type StorageResource,
  type StorageTab,
} from "../mocks/containersStorage";

interface ContainersStoragePageProps {
  onNotice: (message: string) => void;
}

type CleanupMode = "cache" | "unused" | null;

export default function ContainersStoragePage({
  onNotice,
}: ContainersStoragePageProps) {
  const [activeTab, setActiveTab] = useState<StorageTab>("active");
  const [selectedResourceId, setSelectedResourceId] = useState(
    sampleStorageResources.active[0].id,
  );
  const [cleanupMode, setCleanupMode] = useState<CleanupMode>(null);

  const resources = sampleStorageResources[activeTab];
  const selectedResource =
    resources.find((resource) => resource.id === selectedResourceId) ??
    resources[0];
  const isContainerTab = activeTab === "active" || activeTab === "stopped";

  function selectTab(tab: StorageTab) {
    setActiveTab(tab);
    setSelectedResourceId(sampleStorageResources[tab][0]?.id ?? "");
  }

  function showPreviewNotice(action: string, resource?: StorageResource) {
    onNotice(
      `${action}${resource ? ` ${resource.name}` : ""} is preview-only; no container or storage was changed.`,
    );
  }

  function confirmCleanup() {
    const action =
      cleanupMode === "cache" ? "Clean Build Cache" : "Prune Unused";
    setCleanupMode(null);
    showPreviewNotice(action);
  }

  return (
    <div className="containers-storage-page">
      <header className="containers-storage-heading">
        <div>
          <h1>Containers &amp; Storage</h1>
          <p>
            Manage isolated Docker containers, cached images, build layers, and
            disk allocation
          </p>
        </div>
        <div className="containers-storage-actions">
          <button
            className="containers-storage-secondary-button"
            type="button"
            onClick={() => setCleanupMode("cache")}
          >
            <Trash2 size={13} aria-hidden="true" />
            Clean Build Cache
          </button>
          <button
            className="containers-storage-primary-button"
            type="button"
            onClick={() => setCleanupMode("unused")}
          >
            <Sparkles size={13} aria-hidden="true" />
            Prune Unused (4.8 GB)
          </button>
        </div>
      </header>

      <section
        className="docker-disk-card"
        aria-label="Sample Docker disk allocation"
      >
        <div className="docker-disk-card-heading">
          <div>
            <span className="docker-disk-eyebrow">Docker Disk Allocation</span>
            <div className="docker-disk-total">
              <strong>{dockerDiskAllocation.used}</strong>
              <span>used of {dockerDiskAllocation.allocated} allocated</span>
            </div>
          </div>
          <div className="docker-disk-legend">
            {dockerDiskAllocation.segments.map((segment) => (
              <span key={segment.label}>
                <i className={`docker-disk-dot is-${segment.tone}`} />
                {segment.label} <code>{segment.value}</code>
              </span>
            ))}
          </div>
        </div>
        <div
          className="docker-disk-bar"
          role="img"
          aria-label="Illustrative disk allocation: 18 percent images, 10 percent containers, 8 percent build cache"
        >
          {dockerDiskAllocation.segments.map((segment) => (
            <span
              className={`docker-disk-bar-segment is-${segment.tone}`}
              key={segment.label}
              style={{ width: `${segment.percent}%` }}
            />
          ))}
        </div>
        <div className="docker-disk-reclaimable">
          <p>
            Reclaimable: <strong>{dockerDiskAllocation.reclaimable}</strong>{" "}
            {dockerDiskAllocation.reclaimableDescription}
          </p>
          <button type="button" onClick={() => setCleanupMode("unused")}>
            Review cleanup plan <span aria-hidden="true">→</span>
          </button>
        </div>
        <span className="docker-disk-sample">Illustrative storage values</span>
      </section>

      <div className="storage-tabs-row">
        <div
          className="storage-tabs"
          role="tablist"
          aria-label="Container and storage resources"
        >
          {storageTabs.map((tab) => (
            <button
              className={activeTab === tab.id ? "is-active" : ""}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              key={tab.id}
              onClick={() => selectTab(tab.id)}
            >
              {tab.label}
              {tab.count && ` (${tab.count})`}
            </button>
          ))}
        </div>
        <span className="storage-tabs-summary">
          {activeTab === "active" || activeTab === "stopped"
            ? "4 running · 2 stopped"
            : activeTab === "images"
              ? "7 images · sample entries"
              : "4.2 GB build cache"}
        </span>
      </div>

      <div className="containers-storage-content">
        <section
          className="storage-resource-table-wrap"
          aria-label={`${storageTabs.find((tab) => tab.id === activeTab)?.label} list`}
        >
          <table className="storage-resource-table">
            <thead>
              <tr>
                <th scope="col">
                  {activeTab === "images"
                    ? "Image"
                    : activeTab === "build-cache"
                      ? "Build Layer"
                      : "Container"}
                </th>
                <th scope="col">Status</th>
                <th scope="col">
                  {isContainerTab
                    ? "CPU / RAM"
                    : activeTab === "images"
                      ? "Layers"
                      : "Last Used"}
                </th>
                <th scope="col">Size</th>
                <th scope="col" className="storage-resource-actions-heading">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {resources.map((resource) => (
                <tr
                  className={
                    selectedResource.id === resource.id ? "is-selected" : ""
                  }
                  key={resource.id}
                >
                  <td>
                    <button
                      className="storage-resource-select"
                      type="button"
                      aria-label={`Select ${resource.name}`}
                      aria-pressed={selectedResource.id === resource.id}
                      onClick={() => setSelectedResourceId(resource.id)}
                    >
                      <strong>{resource.name}</strong>
                      <span>{resource.subtitle}</span>
                    </button>
                  </td>
                  <td>
                    <span
                      className={`storage-resource-status${resource.status === "Running" ? " is-running" : resource.status === "Stopped" || resource.status === "Unused" ? " is-muted" : ""}`}
                    >
                      {resource.status === "Running" && (
                        <i aria-hidden="true" />
                      )}
                      {resource.status}
                    </span>
                  </td>
                  <td className="storage-resource-mono">{resource.usage}</td>
                  <td className="storage-resource-mono">{resource.size}</td>
                  <td className="storage-resource-actions">
                    <button
                      className={
                        resource.action === "Remove"
                          ? "is-destructive"
                          : undefined
                      }
                      type="button"
                      aria-label={`${resource.action} ${resource.name}`}
                      onClick={() =>
                        resource.action === "Details"
                          ? setSelectedResourceId(resource.id)
                          : showPreviewNotice(resource.action, resource)
                      }
                    >
                      {resource.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="storage-resource-sample">
            Sample inventory · no Docker resources are connected.
          </p>
        </section>

        <aside className="containers-storage-sidebar">
          <section className="storage-details-card">
            <header>
              <h2>
                {isContainerTab
                  ? "Container Details"
                  : activeTab === "images"
                    ? "Image Details"
                    : "Build Cache Details"}
              </h2>
              <span
                className={`storage-detail-health${selectedResource.status === "Running" || selectedResource.status === "In use" || selectedResource.status === "Cached" ? " is-healthy" : ""}`}
              >
                {selectedResource.status === "Running"
                  ? "Healthy"
                  : selectedResource.status}
              </span>
            </header>
            <dl>
              {selectedResource.details.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="storage-cleanup-card">
            <h2>Cleanup Recommendations</h2>
            <p>
              2 exited containers and 3 dangling build layers haven&apos;t been
              used in 14 days.
            </p>
            <button type="button" onClick={() => setCleanupMode("unused")}>
              Clean 4.8 GB safely
            </button>
          </section>
        </aside>
      </div>

      {cleanupMode && (
        <div
          className="storage-cleanup-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCleanupMode(null);
          }}
        >
          <section
            className="storage-cleanup-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="storage-cleanup-title"
          >
            <header>
              <div className="storage-cleanup-icon" aria-hidden="true">
                {cleanupMode === "cache" ? (
                  <Layers3 size={17} />
                ) : (
                  <HardDrive size={17} />
                )}
              </div>
              <button
                type="button"
                aria-label="Close cleanup dialog"
                onClick={() => setCleanupMode(null)}
              >
                <X size={15} aria-hidden="true" />
              </button>
            </header>
            <h2 id="storage-cleanup-title">
              {cleanupMode === "cache"
                ? "Clean Build Cache?"
                : "Prune Unused Resources?"}
            </h2>
            <p>
              {cleanupMode === "cache"
                ? "This preview would clear stale npm/pip cache layers."
                : "This preview would remove 2 stopped containers, 3 unused images, and stale build cache layers to free 4.8 GB. Running containers would not be affected."}
            </p>
            <div className="storage-cleanup-preview-note">
              <Database size={13} aria-hidden="true" />
              Preview only · no Docker resources will be removed.
            </div>
            <footer>
              <button
                className="storage-cleanup-cancel"
                type="button"
                onClick={() => setCleanupMode(null)}
              >
                Cancel
              </button>
              <button
                className="storage-cleanup-confirm"
                type="button"
                onClick={confirmCleanup}
              >
                <Check size={13} aria-hidden="true" />
                Confirm Preview
              </button>
            </footer>
          </section>
        </div>
      )}
    </div>
  );
}
