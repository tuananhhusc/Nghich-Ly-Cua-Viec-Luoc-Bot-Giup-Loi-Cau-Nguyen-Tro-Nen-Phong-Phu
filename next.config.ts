import type { NextConfig } from 'next';

const REPO_NAME = 'Nghich-Ly-Cua-Viec-Luoc-Bot-Giup-Loi-Cau-Nguyen-Tro-Nen-Phong-Phu';
const usePagesBasePath =
  process.env.GITHUB_ACTIONS === 'true' || process.env.DEPLOY_PAGES === 'true';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: usePagesBasePath ? `/${REPO_NAME}` : '',
  assetPrefix: usePagesBasePath ? `/${REPO_NAME}/` : undefined,
};

export default nextConfig;
