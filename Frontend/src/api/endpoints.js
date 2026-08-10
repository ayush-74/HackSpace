import client from './client';

/* -------------------------------- api/auth -------------------------------- */
export const AuthAPI = {
  // {name,email,password} -> "User Registered Successfully" (role is always forced to USER server-side)
  register: (data) => client.post('/api/auth/register', { name: data.name, email: data.email, password: data.password }),
  // {email,password} -> {token, userId}
  login: (data) => client.post('/api/auth/login', data),
};

export const UserAPI = {
  getById: (userId) => client.get(`/api/users/${userId}`),
  getAll: () => client.get('/api/users'), // ADMIN only
  update: (userId, data) => client.put(`/api/users/${userId}`, data), // {name,email}
  remove: (userId) => client.delete(`/api/users/${userId}`), // ADMIN only
};

/* ------------------------------ api/payments ------------------------------ */
// Backed by Razorpay. Buying "premium" unlocks Note downloads (see NoteAPI.download).
export const PaymentAPI = {
  // USER only, and only while not already premium -> {orderId, amount, currency, key}
  createOrder: () => client.post('/api/payments/create-order'),
  // {razorpayOrderId, razorpayPaymentId, razorpaySignature} -> PaymentResponseDto
  verify: (data) => client.post('/api/payments/verify', data),
};

/* ---------------------------- api/problems ------------------------------ */
export const ProblemAPI = {
  getAll: () => client.get('/api/problems'),
  search: (keyword) => client.get('/api/problems/search', { params: { keyword } }),
  create: (data) => client.post('/api/problems', data), // ADMIN {title,difficulty,problemUrl,youtubeUrl}
  update: (problemId, data) => client.put(`/api/problems/${problemId}`, data), // ADMIN
  remove: (problemId) => client.delete(`/api/problems/${problemId}`), // ADMIN
};

/* ----------------------------- api/sheets -------------------------------- */
export const SheetAPI = {
  getAll: () => client.get('/api/sheets'),
  getById: (sheetId) => client.get(`/api/sheets/${sheetId}`),
  create: (data) => client.post('/api/sheets', data), // ADMIN {title,description}
  update: (sheetId, data) => client.put(`/api/sheets/${sheetId}`, data), // ADMIN
  remove: (sheetId) => client.delete(`/api/sheets/${sheetId}`), // ADMIN
};

/* ------------------------ api/sheets/{id}/problems ----------------------- */
export const SheetProblemsAPI = {
  getProblemsBySheet: (sheetId) => client.get(`/api/sheets/${sheetId}/problems`),
  addProblemToSheet: (sheetId, problemId) =>
    client.post(`/api/sheets/${sheetId}/problems/${problemId}`),
  removeProblemFromSheet: (sheetId, problemId) =>
    client.delete(`/api/sheets/${sheetId}/problems/${problemId}`),
  getProblemCount: (sheetId) => client.get(`/api/sheets/${sheetId}/problem-count`),
  getAvailableProblems: (sheetId) => client.get(`/api/sheets/${sheetId}/available-problems`), // ADMIN
};

/* ------------------------------ api/progress ------------------------------ */
export const ProgressAPI = {
  markSolved: (userId, problemId) => client.post('/api/progress/solve', { userId, problemId }),
  markUnsolved: (userId, problemId) => client.post('/api/progress/unsolve', { userId, problemId }),
  getSolvedProblems: (userId) => client.get(`/api/progress/user/${userId}/solved`),
  getSolvedCount: (userId) => client.get(`/api/progress/user/${userId}/solved-count`),
  getDifficultyStats: (userId) => client.get(`/api/progress/user/${userId}/difficulty-stats`),
  getSheetProgress: (userId, sheetId) => client.get(`/api/progress/user/${userId}/sheet/${sheetId}`),
};

/* -------------------------------- api/notes -------------------------------- */
// Managed entirely by ADMIN (upload/update/remove). USER + ADMIN can both browse the
// library (title/description), but the actual file is gated behind Premium — see download().
export const NoteAPI = {
  getAll: () => client.get('/api/notes'),
  getById: (id) => client.get(`/api/notes/${id}`),
  upload: (formData) => // ADMIN only — {title, description, file}
    client.post('/api/notes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id, data) => client.put(`/api/notes/${id}`, data), // ADMIN only — {title,description}
  remove: (id) => client.delete(`/api/notes/${id}`), // ADMIN only
  // Requires the logged-in user to have isPremium=true, or backend throws
  // "Purchase Premium to access Notes." -> returns the raw fileUrl string.
  download: (id) => client.get(`/api/notes/download/${id}`),
};

/* ------------------------ api/interview-experiences ------------------------ */
export const InterviewExperienceAPI = {
  getAll: () => client.get('/api/interview-experiences'),
  getById: (id) => client.get(`/api/interview-experiences/${id}`),
  add: (data) => client.post('/api/interview-experiences', data),
  update: (id, data) => client.put(`/api/interview-experiences/${id}`, data),
  remove: (id) => client.delete(`/api/interview-experiences/${id}`), // ADMIN only
  searchByCompany: (companyName) => client.get(`/api/interview-experiences/company/${companyName}`),
  getByUser: (userId) => client.get(`/api/interview-experiences/user/${userId}`),
};
