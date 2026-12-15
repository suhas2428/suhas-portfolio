"use client";

import { Activity, AudioWaveform, ShieldCheck, TrendingUp } from "lucide-react";
import type { ProjectItem } from "@/config/portfolio";

export function ProjectPreview({
  type,
}: {
  type: ProjectItem["previewType"];
}) {
  if (type === "finwise") {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#071127] via-[#060d1f] to-[#030712] p-4 sm:h-56">
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-10 h-36 w-36 rounded-full bg-blue-500/20 blur-2xl"
        />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                <TrendingUp className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-medium text-slate-200">
                FinWise Telemetry
              </span>
            </div>
            <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
              AI Forecast Active
            </span>
          </div>

          {/* Minimal UI chart bars */}
          <div className="grid grid-cols-7 items-end gap-2 pt-3">
            {[42, 68, 54, 82, 61, 90, 72].map((height, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div
                  style={{ height: `${Math.round(height * 0.72)}px` }}
                  className={`w-full rounded-t-md ${
                    i === 5
                      ? "bg-gradient-to-t from-blue-600 to-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.35)]"
                      : "bg-blue-500/30"
                  }`}
                />
                <span className="font-mono text-[9px] text-slate-500">
                  M{i + 1}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[11px] text-slate-400">
            <span>Smart Categorization</span>
            <span className="text-cyan-300">Predictive Budget</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "fraud") {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#061529] via-[#070f21] to-[#030712] p-4 sm:h-56">
        <div
          aria-hidden="true"
          className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-cyan-500/20 blur-2xl"
        />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-medium text-slate-200">
                Anomaly Guard
              </span>
            </div>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
              98%+ Accuracy
            </span>
          </div>

          <div className="space-y-2 py-2">
            {[
              { id: "TX-8941", risk: "Low Risk", score: "0.03", flag: false },
              { id: "TX-8942", risk: "Anomaly Alert", score: "0.96", flag: true },
              { id: "TX-8943", risk: "Verified", score: "0.05", flag: false },
            ].map((row) => (
              <div
                key={row.id}
                className={`flex items-center justify-between rounded-lg border px-3 py-1.5 font-mono text-[11px] ${
                  row.flag
                    ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-200"
                    : "border-white/5 bg-white/[0.03] text-slate-400"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Activity className="h-3 w-3 text-blue-400" />
                  {row.id}
                </span>
                <span>{row.risk}</span>
                <span className="text-slate-300">Score {row.score}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[11px] text-slate-400">
            <span>Scikit-learn Pipeline</span>
            <span className="text-blue-300">Real-Time Alerts</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0b1330] via-[#060d20] to-[#030712] p-4 sm:h-56">
      <div
        aria-hidden="true"
        className="absolute -top-8 right-6 h-32 w-32 rounded-full bg-indigo-500/20 blur-2xl"
      />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
              <AudioWaveform className="h-4 w-4" />
            </span>
            <span className="font-mono text-xs font-medium text-slate-200">
              BusX Voice Engine
            </span>
          </div>
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] text-blue-300">
            Speech Guided
          </span>
        </div>

        {/* Voice waveform bars */}
        <div className="my-2 flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-slate-950/60 px-4 py-4">
          {[18, 32, 46, 28, 52, 38, 60, 36, 48, 24, 40, 22].map((h, i) => (
            <span
              key={i}
              style={{ height: `${Math.round(h * 0.72)}px` }}
              className={`w-1.5 rounded-full ${
                i % 3 === 0
                  ? "bg-cyan-400"
                  : "bg-gradient-to-t from-blue-600 to-blue-400"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[11px] text-slate-400">
          <span>Accessible Route Search</span>
          <span className="text-cyan-300">Voice Ticket Booking</span>
        </div>
      </div>
    </div>
  );
}
