/**
 * 认证文件相关类型
 * 基于原项目 src/modules/auth-files.js
 */

export type AuthFileType =
  | 'qwen'
  | 'kimi'
  | 'gemini'
  | 'gemini-cli'
  | 'aistudio'
  | 'claude'
  | 'codex'
  | 'antigravity'
  | 'iflow'
  | 'vertex'
  | 'empty'
  | 'unknown';

export interface AuthFileItem {
  name: string;
  type?: AuthFileType | string;
  provider?: string;
  size?: number;
  authIndex?: string | number | null;
  runtimeOnly?: boolean | string;
  disabled?: boolean;
  unavailable?: boolean;
  status?: string;
  statusMessage?: string;
  quarantined?: boolean;
  consecutiveFailures?: number;
  tempDisabledUntil?: string;
  cleanupCandidate?: boolean;
  lastRefresh?: string | number;
  modified?: number;
  [key: string]: unknown;
}

export interface AuthFilesResponse {
  files: AuthFileItem[];
  total?: number;
}

export interface AuthHealthItem {
  id: string;
  name?: string;
  provider?: string;
  status?: string;
  disabled?: boolean;
  quarantined?: boolean;
  consecutive_failures?: number;
  temp_disabled_until?: string;
  guard_window_failures?: number;
  guard_window_successes?: number;
  cleanup_candidate?: boolean;
}

export interface AuthHealthResponse {
  window_hours: number;
  total: number;
  candidates: number;
  items: AuthHealthItem[];
}

export interface AuthCleanupResponse {
  status: string;
  dry_run: boolean;
  window_hours: number;
  candidates: number;
  updated: number;
}
