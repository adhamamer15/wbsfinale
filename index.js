const courses = [
  { id: 'MIS101', name: 'Introduction to Information Systems', credits: 3 },
  { id: 'CS201', name: 'Web Development', credits: 3 },
  { id: 'DB301', name: 'Database Management Systems', credits: 3 },
  { id: 'NET210', name: 'Computer Networks', credits: 3 },
  { id: 'BUS220', name: 'Business Analytics', credits: 3 }
];

let registrations = [];

function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
}

function validateRegistration(data) {
  const errors = [];

  if (!data.fullName || data.fullName.trim().length < 3) {
    errors.push('Full name must be at least 3 characters.');
  }

  if (!data.studentId || data.studentId.trim().length < 4) {
    errors.push('Student ID is required.');
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('A valid email address is required.');
  }

  if (!data.course) {
    errors.push('Please select a course.');
  }

  if (!data.level) {
    errors.push('Please select your academic level.');
  }

  if (!data.section) {
    errors.push('Please choose a preferred section.');
  }

  if (!data.paymentStatus) {
    errors.push('Please select a payment status.');
  }

  if (!data.confirmed) {
    errors.push('You must confirm the information is correct.');
  }

  return errors;
}

export default async function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;

  if (req.method === 'OPTIONS') {
    return sendJson(res, 200, { message: 'CORS OK' });
  }

  if (path === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, {
      status: 'ok',
      message: 'Student Course Registration API is running.'
    });
  }

  if (path === '/api/courses' && req.method === 'GET') {
    return sendJson(res, 200, { courses });
  }

  if (path === '/api/registrations' && req.method === 'GET') {
    return sendJson(res, 200, { registrations });
  }

  if (path === '/api/register' && req.method === 'POST') {
    try {
      const data = await readBody(req);
      const errors = validateRegistration(data);

      if (errors.length > 0) {
        return sendJson(res, 400, {
          success: false,
          message: 'Registration failed. Please fix the errors.',
          errors
        });
      }

      const newRegistration = {
        id: `REG-${Date.now()}`,
        fullName: data.fullName.trim(),
        studentId: data.studentId.trim(),
        email: data.email.trim(),
        phone: data.phone?.trim() || '',
        course: data.course,
        level: data.level,
        section: data.section,
        paymentStatus: data.paymentStatus,
        needsLaptop: Boolean(data.needsLaptop),
        wantsEmailUpdates: Boolean(data.wantsEmailUpdates),
        notes: data.notes?.trim() || '',
        submittedAt: new Date().toISOString()
      };

      registrations.unshift(newRegistration);

      return sendJson(res, 201, {
        success: true,
        message: 'Registration submitted successfully.',
        registration: newRegistration
      });
    } catch (error) {
      return sendJson(res, 500, {
        success: false,
        message: 'Server error while processing registration.'
      });
    }
  }

  return sendJson(res, 404, {
    success: false,
    message: 'API endpoint not found.'
  });
}
