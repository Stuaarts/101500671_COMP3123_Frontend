import React, { useEffect, useState } from 'react';
import { Card, Form, Row, Col, Button, Alert } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  position: '',
  department: '',
  salary: '',
  dateOfJoining: '',
};

const EmployeeForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(initialState);
  const [avatar, setAvatar] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      api
        .get(`/employees/${id}`)
        .then(({ data }) => {
          setForm({
            firstName: data.firstName || '',
            lastName: data.lastName || '',
            email: data.email || '',
            position: data.position || '',
            department: data.department || '',
            salary: data.salary || '',
            dateOfJoining: data.dateOfJoining ? data.dateOfJoining.substring(0, 10) : '',
          });
        })
        .catch(() => setError('Unable to load employee details'));
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => payload.append(key, value));
      if (avatar) {
        payload.append('avatar', avatar);
      }
      if (isEdit) {
        await api.put(`/employees/${id}`, payload, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        await api.post('/employees', payload, { headers: { 'Content-Type': 'multipart/form-data' } });
      }
      navigate('/employees');
    } catch (err) {
      const message = err.response?.data?.message || 'Could not save employee';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title className="mb-3">{isEdit ? 'Update Employee' : 'Add Employee'}</Card.Title>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group controlId="firstName">
                <Form.Label>First Name</Form.Label>
                <Form.Control name="firstName" value={form.firstName} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="lastName">
                <Form.Label>Last Name</Form.Label>
                <Form.Control name="lastName" value={form.lastName} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" name="email" value={form.email} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="position">
                <Form.Label>Position</Form.Label>
                <Form.Control name="position" value={form.position} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="department">
                <Form.Label>Department</Form.Label>
                <Form.Control name="department" value={form.department} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="salary">
                <Form.Label>Salary</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="dateOfJoining">
                <Form.Label>Date of Joining</Form.Label>
                <Form.Control type="date" name="dateOfJoining" value={form.dateOfJoining} onChange={handleChange} />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="avatar">
                <Form.Label>Profile Picture</Form.Label>
                <Form.Control type="file" accept="image/*" onChange={(e) => setAvatar(e.target.files?.[0])} />
              </Form.Group>
            </Col>
          </Row>
          <div className="d-flex justify-content-end mt-4 gap-2">
            <Button variant="outline-secondary" onClick={() => navigate('/employees')}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? 'Saving...' : isEdit ? 'Update' : 'Save'}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default EmployeeForm;
