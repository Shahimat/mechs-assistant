export const ICONS_BASE_URL = 'data/icons/';

// iconPath формата `<catalog>/<key>.webp`; иконки копируются CopyRspackPlugin
// из packages/shared/data/icons в dist/data/icons. publicPath у COP = '/'.
export function resolveIconUrl(iconPath: string): string {
  return `${__webpack_public_path__}${ICONS_BASE_URL}${iconPath}`;
}
