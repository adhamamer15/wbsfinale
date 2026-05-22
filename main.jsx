import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const initialForm = {
  fullName: '',
  studentId: '',
  email: '',
  phone: '',
  course: '',
  level: '',
  section: '',
  paymentStatus: '',
  needsLaptop: false,
  wantsEmailUpdates: true,
  confirmed: false,
  notes: ''
};

function App() {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [registrations, setRegistrations] = useState([]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCourses();
    loadRegistrations();
  }, []);

  async function loadCourses() {
    try {
      const response = await fetch('/api/courses');
      const data = await response.json();
      setCourses(data.courses || []);
    } catch (error) {
      setMessage('Could not load courses. Please try again later.');
    }
  }

  async function loadRegistrations() {
    try {
      const response = await fetch('/api/registrations');
      const data = await response.json();
      setRegistrations(data.registrations || []);
    } catch (error) {
      setRegistrations([]);
    }
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    setErrors([]);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors || ['Something went wrong.']);
        setMessage(data.message || 'Registration failed.');
        return;
      }

      setMessage('Registration submitted successfully!');
      setFormData(initialForm);
      await loadRegistrations();
    } catch (error) {
      setMessage('Could not submit registration. Please check the connection.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">University Portal</p>
          <h1>Student Course Registration System</h1>
          <p>
            Register students for available courses using a professional, responsive, and backend-connected web system.
          </p>
        </div>
        <div className="heroCard">
          <span>Live API</span>
          <strong>/api/register</strong>
          <small>Frontend and backend deployed together on Vercel</small>
        </div>
      </header>

      <main className="layout">
        <section className="panel formPanel">
          <h2>Course Registration Form</h2>
          <p className="sectionText">Complete the form below to submit a new student course registration.</p>

          {message && <div className="message">{message}</div>}
          {errors.length > 0 && (
            <ul className="errors">
              {errors.map(error => <li key={error}>{error}</li>)}
            </ul>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid">
              <label>
                Full Name
                <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. Omar Ahmed" />
              </label>

              <label>
                Student ID
                <input name="studentId" value={formData.studentId} onChange={handleChange} placeholder="e.g. 900221345" />
              </label>

              <label>
                Email Address
                <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="student@example.com" />
              </label>

              <label>
                Phone Number
                <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Optional" />
              </label>

              <label>
                Select Course
                <select name="course" value={formData.course} onChange={handleChange}>
                  <option value="">Choose a course</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.id}>
                      {course.id} - {course.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Academic Level
                <select name="level" value={formData.level} onChange={handleChange}>
                  <option value="">Choose level</option>
                  <option value="Freshman">Freshman</option>
                  <option value="Sophomore">Sophomore</option>
                  <option value="Junior">Junior</option>
                  <option value="Senior">Senior</option>
                </select>
              </label>
            </div>

            <div className="fieldGroup">
              <p>Preferred Section</p>
              <div className="options">
                {['Morning', 'Afternoon', 'Evening'].map(section => (
                  <label className="option" key={section}>
                    <input type="radio" name="section" value={section} checked={formData.section === section} onChange={handleChange} />
                    {section}
                  </label>
                ))}
              </div>
            </div>

            <div className="fieldGroup">
              <p>Payment Status</p>
              <div className="options">
                {['Paid', 'Pending'].map(status => (
                  <label className="option" key={status}>
                    <input type="radio" name="paymentStatus" value={status} checked={formData.paymentStatus === status} onChange={handleChange} />
                    {status}
                  </label>
                ))}
              </div>
            </div>

            <div className="checkboxes">
              <label className="option">
                <input type="checkbox" name="needsLaptop" checked={formData.needsLaptop} onChange={handleChange} />
                I need laptop/lab access support
              </label>
              <label className="option">
                <input type="checkbox" name="wantsEmailUpdates" checked={formData.wantsEmailUpdates} onChange={handleChange} />
                Send me email updates
              </label>
              <label className="option">
                <input type="checkbox" name="confirmed" checked={formData.confirmed} onChange={handleChange} />
                I confirm that the information is correct
              </label>
            </div>

            <label>
              Additional Notes
              <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder="Write any special request or note here..."></textarea>
            </label>

            <button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit Registration'}</button>
          </form>
        </section>

        <aside className="panel sidePanel">
          <h2>Available Courses</h2>
          <div className="courseList">
            {courses.map(course => (
              <div className="course" key={course.id}>
                <strong>{course.id}</strong>
                <span>{course.name}</span>
                <small>{course.credits} credits</small>
              </div>
            ))}
          </div>

          <h2>Recent Registrations</h2>
          {registrations.length === 0 ? (
            <p className="empty">No registrations yet.</p>
          ) : (
            <div className="registrationList">
              {registrations.slice(0, 5).map(item => (
                <div className="registration" key={item.id}>
                  <strong>{item.fullName}</strong>
                  <span>{item.course} • {item.section}</span>
                  <small>{item.paymentStatus}</small>
                </div>
              ))}
            </div>
          )}
        </aside>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
