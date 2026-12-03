import { extensionVersion, pluginVersion } from '@/lib/versions';

/**
 * The current releases, read at build time from the release notes (`lib/versions`), so a page
 * that names them never lags a release the way a typed number does.
 *
 * ```mdx
 * | DreamShader plugin | **<PluginVersion />** |
 * ```
 */
export function PluginVersion() {
  return <code>{pluginVersion()}</code>;
}

export function ExtensionVersion() {
  return <code>{extensionVersion()}</code>;
}
