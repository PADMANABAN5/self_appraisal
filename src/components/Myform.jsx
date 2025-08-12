import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import Collapse from 'react-bootstrap/Collapse';
import axios from 'axios';

// Main component for the full-page employee registration form
const MyForm = () => {
  // Base URL for the OTP API endpoint
  const OTP_API_URL = 'https://piquota.com/payslip-apis/send_otp.php';
  // API URL for submitting the self-appraisal
  const SUBMIT_API_URL = 'https://piquota.com/payslip-apis/submit_self_appraisal.php';

  // State to control the visibility of the OTP input section
  const [showOtp, setShowOtp] = useState(false);
  // State to control the visibility of the employee details section
  const [showDetails, setShowDetails] = useState(false);
  // State to hold all form data
  const [formData, setFormData] = useState({
    email: '',
    otp: '',
    employeeName: '',
    employeeEmail: '',
    employeeId: '',
    achievements: '',
    selfImprovement: ''
  });
  // State for displaying success or error messages
  const [message, setMessage] = useState('');
  // State for showing a loading spinner
  const [loading, setLoading] = useState(false);

  // Handles changes to form input fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handles the "Send OTP" button click
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    if (!formData.email) {
      setMessage('Please enter your email.');
      setLoading(false);
      return;
    }

    // API call to send an OTP using axios
    try {
      const response = await axios.post(OTP_API_URL, {
        action: 'send_otp',
        email: formData.email
      });

      if (response.data.message) {
        setMessage(response.data.message);
        setShowOtp(true);
      } else {
        setMessage('OTP sent! Please check your inbox.');
        setShowOtp(true);
      }

    } catch (error) {
      if (error.response) {
        // The request was made and the server responded with a status code that falls out of the range of 2xx
        setMessage(error.response.data.error || 'Failed to send OTP.');
      } else if (error.request) {
        // The request was made but no response was received
        setMessage('No response received from the server.');
      } else {
        // Something happened in setting up the request that triggered an Error
        setMessage(`Error: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  // Handles the "Verify OTP" button click
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    if (!formData.otp) {
      setMessage('Please enter the OTP.');
      setLoading(false);
      return;
    }

    // API call to verify the OTP using axios
    try {
      const response = await axios.post(OTP_API_URL, {
        action: 'verify_otp',
        email: formData.email,
        otp: formData.otp
      });

      if (response.data.message && response.data.employees && response.data.employees.length > 0) {
        const employee = response.data.employees[0];
        setFormData(prevData => ({
          ...prevData,
          employeeName: employee.name,
          employeeEmail: employee.email,
          employeeId: employee.employee_id
        }));
        setMessage(response.data.message);
        setShowDetails(true);
      } else {
        setMessage('OTP verified, but employee data not found.');
      }

    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.error || 'Failed to verify OTP.');
      } else if (error.request) {
        setMessage('No response received from the server.');
      } else {
        setMessage(`Error: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  // Handles the "Submit Details" button click
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    if (!formData.employeeName || !formData.employeeEmail || !formData.employeeId) {
      setMessage('Please fill in all required employee details.');
      setLoading(false);
      return;
    }

    // New API call to submit the self-appraisal using axios
    try {
      const response = await axios.post(SUBMIT_API_URL, {
        email: formData.employeeEmail,
        name: formData.employeeName,
        employee_id: formData.employeeId,
        achievements: formData.achievements,
        areas_of_improvement: formData.selfImprovement,
      });

      if (response.data.message) {
        setMessage(response.data.message);
      } else {
        setMessage('Self-appraisal submitted successfully!');
      }

      // Reset the form after successful submission
      setTimeout(() => handleReset(), 2000);

    } catch (error) {
      if (error.response) {
        // Handle specific error messages from the API
        setMessage(error.response.data.error || 'Failed to submit self-appraisal.');
      } else if (error.request) {
        setMessage('No response received from the server.');
      } else {
        setMessage(`Error: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  // Resets the entire form to its initial state
  const handleReset = () => {
    setFormData({
      email: '',
      otp: '',
      employeeName: '',
      employeeEmail: '',
      employeeId: '',
      achievements: '',
      selfImprovement: ''
    });
    setShowOtp(false);
    setShowDetails(false);
    setMessage('');
    setLoading(false);
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100 p-4" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="bg-white rounded-3 shadow-lg p-4 p-md-5" style={{ width: '100%', maxWidth: '600px' }}>
        {/* Image at the top of the form */}
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGtPCb8agTllEwRU8uL3glzg_sz_6ZXcUTbg&s"
          alt="Company Logo"
          className="img-fluid mb-4 rounded"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/96x96/e2e8f0/64748b?text=Logo";
          }}
        />
        <h2 className="text-center mb-4">Employee Appraisal</h2>

        {/* Display messages for user feedback */}
        {message && (
          <Alert variant={message.includes('success') ? 'success' : 'danger'} className="text-center mb-4">
            {message}
          </Alert>
        )}

        {/* Display a loading spinner when an action is in progress */}
        {loading && (
          <div className="d-flex justify-content-center mb-4">
            <Spinner animation="border" variant="primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        )}

        <Form onSubmit={(e) => e.preventDefault()}>
          {/* Conditional rendering: show email and OTP fields only if showDetails is false */}
          {!showDetails && (
            <>
              {/* Email Input Section */}
              <Form.Group className="mb-3" controlId="formGridEmail">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                  disabled={showOtp || loading}
                />
              </Form.Group>

              {/* Send OTP Button */}
              {!showOtp && (
                <div className="d-grid gap-2 d-md-flex justify-content-md-end mb-3">
                  <Button variant="primary" onClick={handleSendOtp} disabled={loading}>
                    Send OTP
                  </Button>
                </div>
              )}

              {/* OTP Verification Section (appears after sending OTP) */}
              <Collapse in={showOtp}>
                <div>
                  <Form.Group className="mb-3" controlId="formGridOtp">
                    <Form.Label>OTP</Form.Label>
                    <Form.Control
                      type="text"
                      name="otp"
                      value={formData.otp}
                      onChange={handleChange}
                      placeholder="Enter 6-digit OTP"
                      className="text-center"
                      maxLength="6"
                      required
                      disabled={showDetails || loading}
                    />
                  </Form.Group>
                  {!showDetails && (
                    <div className="d-grid gap-2 d-md-flex justify-content-md-end mb-3">
                      <Button
                        variant="outline-secondary"
                        onClick={() => {
                          setShowOtp(false);
                          setFormData(prev => ({ ...prev, otp: '' }));
                          setMessage('');
                        }}
                        disabled={loading}
                      >
                        Back
                      </Button>
                      <Button variant="primary" onClick={handleVerifyOtp} disabled={loading}>
                        Verify OTP
                      </Button>
                    </div>
                  )}
                </div>
              </Collapse>
            </>
          )}

          {/* Employee Details Section (appears after successful OTP verification) */}
          <Collapse in={showDetails}>
            <div>
              <Form.Group className="mb-3" controlId="formGridName">
                <Form.Label>Employee Name</Form.Label>
                <Form.Control
                  type="text"
                  name="employeeName"
                  value={formData.employeeName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  disabled={loading}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formGridEmployeeId">
                <Form.Label>Employee ID</Form.Label>
                <Form.Control
                  type="text"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleChange}
                  placeholder="e.g., EMP12345"
                  required
                  disabled={loading}
                />
              </Form.Group>


              <Form.Group className="mb-3" controlId="formGridAchievements">
                <Form.Label>Achievements</Form.Label>
                <Form.Control
                  as="textarea"
                  name="achievements"
                  value={formData.achievements}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Describe your key professional achievements."
                  disabled={loading}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formGridSelfImprovement">
                <Form.Label>Self-Improvement Goals</Form.Label>
                <Form.Control
                  as="textarea"
                  name="selfImprovement"
                  value={formData.selfImprovement}
                  onChange={handleChange}
                  rows={3}
                  placeholder="What areas are you focusing on for self-improvement?"
                  disabled={loading}
                />
              </Form.Group>

              <div className="d-grid gap-2 d-md-flex justify-content-md-end mt-4">
                <Button variant="outline-secondary" onClick={handleReset} disabled={loading}>
                  Reset
                </Button>
                <Button variant="primary" onClick={handleSubmit} disabled={loading}>
                  Submit Details
                </Button>
              </div>
            </div>
          </Collapse>
        </Form>
      </div>
    </Container>
  );
};

export default MyForm;
