import React, { useEffect, useState } from 'react';
import { Table, Button, Spinner, Alert, Row, Col, Form, Card, Image } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const backendBase = (process.env.REACT_APP_BACKEND_URL || '').replace(/\/api$/, '');

const EmployeeList = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ department: '', position: '' });

  const loadEmployees = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/employees');
      setEmployees(data);
    } catch (err) {
      setError('Unable to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm('Delete this employee?');
    if (!confirm) return;
    try {
      await api.delete(`/employees/${id}`);
      setEmployees((prev) => prev.filter((emp) => emp._id !== id));
    } catch (err) {
      setError('Failed to delete employee');
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.department) params.department = filters.department;
      if (filters.position) params.position = filters.position;
      const endpoint = Object.keys(params).length ? '/employees/search' : '/employees';
      const { data } = await api.get(endpoint, { params });
      setEmployees(data);
    } catch (err) {
      setError('Search failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 className="mb-0">Employees</h3>
          <small className="text-muted">Manage your team roster</small>
        </div>
        <Button onClick={() => navigate('/employees/new')}>Add Employee</Button>
      </div>

      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <Form onSubmit={handleSearch}>
            <Row className="g-2 align-items-end">
              <Col md={4}>
                <Form.Label>Department</Form.Label>
                <Form.Control
                  placeholder="e.g. Engineering"
                  value={filters.department}
                  onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                />
              </Col>
              <Col md={4}>
                <Form.Label>Position</Form.Label>
                <Form.Control
                  placeholder="e.g. Developer"
                  value={filters.position}
                  onChange={(e) => setFilters({ ...filters, position: e.target.value })}
                />
              </Col>
              <Col md={2} className="d-grid">
                <Button type="submit" variant="outline-primary">
                  Search
                </Button>
              </Col>
              <Col md={2} className="d-grid">
                <Button variant="outline-secondary" onClick={loadEmployees}>
                  Reset
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger">{error}</Alert>}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
        </div>
      ) : (
        <Card className="shadow-sm">
          <Table responsive hover className="mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th>Avatar</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Position</th>
                <th>Salary</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-4">
                    No employees yet.
                  </td>
                </tr>
              )}
              {employees.map((emp) => (
                <tr key={emp._id}>
                  <td>
                    {emp.avatar ? (
                      <Image
                        src={emp.avatar.startsWith('http') ? emp.avatar : `${backendBase}${emp.avatar}`}
                        alt={emp.firstName}
                        roundedCircle
                        width={40}
                        height={40}
                      />
                    ) : (
                      <div className="avatar-placeholder">{emp.firstName?.[0]}</div>
                    )}
                  </td>
                  <td>{emp.firstName} {emp.lastName}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td>{emp.position}</td>
                  <td>${Number(emp.salary || 0).toLocaleString()}</td>
                  <td className="text-end">
                    <Button as={Link} to={`/employees/${emp._id}`} size="sm" variant="outline-secondary" className="me-2">
                      View
                    </Button>
                    <Button as={Link} to={`/employees/${emp._id}/edit`} size="sm" variant="outline-primary" className="me-2">
                      Edit
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(emp._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}
    </div>
  );
};

export default EmployeeList;
