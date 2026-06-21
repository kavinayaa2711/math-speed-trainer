import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { useApp } from "@/context/AppContext";
import { useTheme } from "@/context/ThemeContext";
import { exportData, importData } from "@/lib/storage";
import type { Difficulty, Operation } from "@/types";
import {
  DIFFICULTY_LABELS,
  OPERATION_LABELS,
} from "@/types";

export function SettingsPage() {
  const { data, updateSettings, resetData, refresh } = useApp();
  const { preference, setPreference } = useTheme();
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleExport = () => {
    const blob = new Blob([exportData()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `math-trainer-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        importData(text);
        refresh();
        setImportStatus("Data imported successfully.");
      } catch {
        setImportStatus("Import failed. Check the file format.");
      }
    };
    input.click();
  };

  return (
    <Layout title="Settings">
      <div className="page-container space-y-6">
        <section className="card space-y-3">
          <h2 className="font-semibold">Appearance</h2>
          <div className="grid grid-cols-3 gap-2">
            {(["light", "dark", "system"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPreference(mode)}
                className={`min-h-[44px] rounded-xl border-2 text-sm font-medium capitalize ${
                  preference === mode
                    ? "border-brand-500 bg-brand-50 dark:bg-brand-950/50"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </section>

        <section className="card space-y-3">
          <h2 className="font-semibold">Default practice</h2>
          <label className="block text-sm text-slate-500">Operation</label>
          <select
            value={data.settings.defaultOperation}
            onChange={(e) =>
              updateSettings({ defaultOperation: e.target.value as Operation })
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900"
          >
            {(Object.keys(OPERATION_LABELS) as Operation[]).map((op) => (
              <option key={op} value={op}>
                {OPERATION_LABELS[op]}
              </option>
            ))}
          </select>

          <label className="block text-sm text-slate-500">Difficulty</label>
          <select
            value={data.settings.defaultDifficulty}
            onChange={(e) =>
              updateSettings({ defaultDifficulty: e.target.value as Difficulty })
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900"
          >
            {(Object.keys(DIFFICULTY_LABELS) as Difficulty[]).map((d) => (
              <option key={d} value={d}>
                {DIFFICULTY_LABELS[d]}
              </option>
            ))}
          </select>
        </section>

        <section className="card space-y-3">
          <h2 className="font-semibold">Preferences</h2>
          <label className="flex items-center justify-between">
            <span className="text-sm">Haptic feedback</span>
            <input
              type="checkbox"
              checked={data.settings.hapticEnabled}
              onChange={(e) =>
                updateSettings({ hapticEnabled: e.target.checked })
              }
              className="h-5 w-5 accent-brand-600"
            />
          </label>
        </section>

        <section className="card space-y-3">
          <h2 className="font-semibold">Data</h2>
          <button type="button" onClick={handleExport} className="btn-secondary">
            Export backup
          </button>
          <button type="button" onClick={handleImport} className="btn-secondary">
            Import backup
          </button>
          {importStatus && (
            <p className="text-sm text-brand-600 dark:text-brand-400">{importStatus}</p>
          )}
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  "Delete all progress, sessions, and achievements? This cannot be undone."
                )
              ) {
                resetData();
              }
            }}
            className="btn-danger"
          >
            Reset all data
          </button>
        </section>

        <section className="card">
          <h2 className="font-semibold">Install app</h2>
          <p className="mt-2 text-sm text-slate-500">
            On Android: tap the browser menu and choose &quot;Install app&quot; or
            &quot;Add to Home screen&quot;. On iPhone: tap Share → Add to Home Screen.
          </p>
        </section>

        <p className="text-center text-xs text-slate-400">
          Math Speed Trainer v1.0 · Data stored locally on your device
        </p>
      </div>
    </Layout>
  );
}
