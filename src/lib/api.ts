import { resolveImageUrl, resolveMediaUrl } from '@/lib/image';
import { API_BASE_URL } from '@/config/api';

export const getImageUrl = resolveImageUrl;
export const getMediaUrl = resolveMediaUrl;

export interface User {
  id: number;
  username: string;
  role: string;
  created_at: string;
}

export interface Admission {
  id: number;
  student_name: string;
  parent_name: string;
  mobile_number: string;
  class_name: string;
  school_name?: string;
  address?: string;
  status: string;
  created_at: string;
}

export interface Enquiry {
  id: number;
  name: string;
  email?: string;
  mobile_number: string;
  message: string;
  status: string;
  created_at: string;
}

export interface Notice {
  id: number;
  title: string;
  content?: string;
  is_active: boolean;
  created_at: string;
}

export interface Result {
  id: number;
  student_name: string;
  score: string;
  class_name: string;
  exam_name: string;
  academic_year: string;
  photo_url?: string;
  created_at: string;
}

export interface GalleryImage {
  id: number;
  title: string;
  category: string;
  image_url: string;
  description?: string;
  created_at: string;
}

export interface Note {
  id: number;
  title: string;
  class_name: string;
  subject: string;
  file_url: string;
  created_at: string;
}

export interface DashboardStats {
  total_admissions: number;
  pending_admissions: number;
  total_enquiries: number;
  pending_enquiries: number;
  total_notices: number;
  total_results: number;
  total_notes: number;
  total_gallery_images: number;
}

// Token helpers
export const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('gkec_admin_token');
  }
  return null;
};

export const setToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('gkec_admin_token', token);
  }
};

export const removeToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('gkec_admin_token');
  }
};

// Generic fetch wrapper
async function request<T>(
  path: string,
  method: string = 'GET',
  body?: unknown,
  isMultipart: boolean = false
): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {};

  if (!isMultipart) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options: RequestInit = {
    method,
    headers,
  };

  if (body) {
    options.body = isMultipart ? (body as BodyInit) : JSON.stringify(body);
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, options);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Network request failed';
    throw new Error(`Unable to reach the backend. ${message}`);
  }

  if (response.status === 204) {
    return {} as T;
  }

  if (!response.ok) {
    const errorText = await response.text();
    let errorMessage = 'Something went wrong with the backend request.';
    try {
      const errorJson = JSON.parse(errorText);
      errorMessage = errorJson.detail || errorJson.message || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }
    throw new Error(errorMessage);
  }

  try {
    return (await response.json()) as T;
  } catch {
    return {} as T;
  }
}

// API Endpoints
export const api = {
  // Auth
  login: async (username: string, password: string): Promise<{ access_token: string; token_type: string }> => {
    return request('/api/auth/login', 'POST', { username, password });
  },
  
  getProfile: async (): Promise<User> => {
    return request('/api/auth/me', 'GET');
  },

  // Admissions
  submitAdmission: async (data: Omit<Admission, 'id' | 'status' | 'created_at'>): Promise<Admission> => {
    return request('/api/admissions', 'POST', data);
  },

  listAdmissions: async (filters?: { class_name?: string; status?: string }): Promise<Admission[]> => {
    let url = '/api/admissions';
    const params = new URLSearchParams();
    if (filters?.class_name) params.append('class_name', filters.class_name);
    if (filters?.status) params.append('status', filters.status);
    const queryStr = params.toString();
    if (queryStr) url += `?${queryStr}`;
    return request<Admission[]>(url, 'GET');
  },

  updateAdmissionStatus: async (id: number, status: string): Promise<Admission> => {
    return request(`/api/admissions/${id}`, 'PUT', { status });
  },

  deleteAdmission: async (id: number): Promise<void> => {
    return request(`/api/admissions/${id}`, 'DELETE');
  },

  // Enquiries
  submitEnquiry: async (data: Omit<Enquiry, 'id' | 'status' | 'created_at'>): Promise<Enquiry> => {
    return request('/api/enquiries', 'POST', data);
  },

  listEnquiries: async (statusFilter?: string): Promise<Enquiry[]> => {
    let url = '/api/enquiries';
    if (statusFilter) url += `?status=${statusFilter}`;
    return request<Enquiry[]>(url, 'GET');
  },

  updateEnquiryStatus: async (id: number, status: string): Promise<Enquiry> => {
    return request(`/api/enquiries/${id}`, 'PUT', { status });
  },

  deleteEnquiry: async (id: number): Promise<void> => {
    return request(`/api/enquiries/${id}`, 'DELETE');
  },

  // Notices
  listNotices: async (activeOnly: boolean = true): Promise<Notice[]> => {
    return request(`/api/notices?active_only=${activeOnly}`, 'GET');
  },

  createNotice: async (data: { title: string; content?: string; is_active?: boolean }): Promise<Notice> => {
    return request('/api/notices', 'POST', data);
  },

  updateNotice: async (id: number, data: Partial<Notice>): Promise<Notice> => {
    return request(`/api/notices/${id}`, 'PUT', data);
  },

  deleteNotice: async (id: number): Promise<void> => {
    return request(`/api/notices/${id}`, 'DELETE');
  },

  // Results
  listResults: async (): Promise<Result[]> => {
    return request('/api/results', 'GET');
  },

  createResult: async (data: Omit<Result, 'id' | 'created_at'>): Promise<Result> => {
    return request('/api/results', 'POST', data);
  },

  deleteResult: async (id: number): Promise<void> => {
    return request(`/api/results/${id}`, 'DELETE');
  },

  // Gallery
  listGalleryImages: async (category?: string): Promise<GalleryImage[]> => {
    let url = '/api/gallery';
    if (category) url += `?category=${category}`;
    return request<GalleryImage[]>(url, 'GET');
  },

  createGalleryImage: async (data: Omit<GalleryImage, 'id' | 'created_at'>): Promise<GalleryImage> => {
    return request('/api/gallery', 'POST', data);
  },

  deleteGalleryImage: async (id: number): Promise<void> => {
    return request(`/api/gallery/${id}`, 'DELETE');
  },

  // Notes
  listNotes: async (filters?: { class_name?: string; subject?: string }): Promise<Note[]> => {
    let url = '/api/notes';
    const params = new URLSearchParams();
    if (filters?.class_name) params.append('class_name', filters.class_name);
    if (filters?.subject) params.append('subject', filters.subject);
    const queryStr = params.toString();
    if (queryStr) url += `?${queryStr}`;
    return request<Note[]>(url, 'GET');
  },

  createNote: async (data: Omit<Note, 'id' | 'created_at'>): Promise<Note> => {
    return request('/api/notes', 'POST', data);
  },

  deleteNote: async (id: number): Promise<void> => {
    return request(`/api/notes/${id}`, 'DELETE');
  },

  // File Upload
  uploadFile: async (file: File): Promise<{ url: string; filename: string }> => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/api/uploads', 'POST', formData, true);
  },

  // Dashboard Stats
  getStats: async (): Promise<DashboardStats> => {
    return request('/api/admin/stats', 'GET');
  }
};
