import { API_BASE_URL } from '@/config/api';

export const IMAGE_FALLBACK = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDQwMCAyNTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSIyNTAiIGZpbGw9IiNlMGUwZTAiLz48dGV4dCB4PSIyMCIgeT0iMTQwIiBmb250LXNpemU9IjQ0IiBmaWxsPSIjY2NjY2NjIiBmb250LWZhbWlseT0iQXJpYWwiPkltYWdlPC90ZXh0Pjwvc3ZnPg==';
export const IMAGE_BLUR_DATA_URL = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiByeD0iNSIgcnk9IjUiIGZpbGw9IiNlZWVlZWUiIC8+PC9zdmc+';

const normalizePath = (path?: string | null) => {
  if (!path) return '';
  return path.toString().trim();
};

export const resolveImageUrl = (path?: string | null): string => {
  const trimmed = normalizePath(path);
  if (!trimmed) {
    return IMAGE_FALLBACK;
  }

  if (/^(https?:|data:)/.test(trimmed)) {
    return trimmed;
  }

  const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return API_BASE_URL ? `${API_BASE_URL}${cleanPath}` : cleanPath;
};

export const resolveMediaUrl = resolveImageUrl;
