import React, { useEffect, useState } from 'react';
import { Card, Button, Spinner, Alert, Row, Col, Image } from 'react-bootstrap';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';

const backendBase = (process.env.REACT_APP_BACKEND_URL || '').replace(/\/api$/, '');

const EmployeeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/employees/${id}`)
      .then(({ data }) => setEmployee(data))
      .catch(() => setError('Unable to load employee'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error || !employee) {
    return <Alert variant="danger">{error || 'Employee not found'}</Alert>;
  }

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <div className="d-flex align-items-center gap-3">
            {employee.avatar ? (
              <Image
                src={employee.avatar.startsWith('http') ? employee.avatar : `${backendBase}${employee.avatar}`}
                alt={employee.firstName}
                roundedCircle
                width={72}
                height={72}
              />
            ) : (
              <div className="avatar-placeholder large">{employee.firstName?.[0]}</div>
            )}
            <div>
              <Card.Title className="mb-0">
                {employee.firstName} {employee.lastName}
              </Card.Title>
              <div className="text-muted">{employee.email}</div>
            </div>
          </div>
          <div className="d-flex gap-2">
            <Button as={Link} to={`/employees/${employee._id}/edit`} variant="outline-primary">
              Edit
            </Button>
            <Button variant="outline-secondary" onClick={() => navigate('/employees')}>
              Back
            </Button>
          </div>
        </div>

        <Row className="mt-4 g-3">
          <Col md={6}>
            <div className="detail-tile">
              <div className="label">Department</div>
              <div className="value">{employee.department}</div>
            </div>
          </Col>
          <Col md={6}>
            <div className="detail-tile">
              <div className="label">Position</div>
              <div className="value">{employee.position}</div>
            </div>
          </Col>
          <Col md={6}>
            <div className="detail-tile">
              <div className="label">Salary</div>
              <div className="value">${Number(employee.salary || 0).toLocaleString()}</div>
            </div>
          </Col>
          <Col md={6}>
            <div className="detail-tile">
              <div className="label">Joined</div>
              <div className="value">
                {employee.dateOfJoining ? new Date(employee.dateOfJoining).toLocaleDateString() : 'N/A'}
              </div>
            </div>
          </Col>
          <Col md={6}>
            <div className="detail-tile">
              <div className="label">Created</div>
              <div className="value">{new Date(employee.createdAt).toLocaleString()}</div>
            </div>
          </Col>
          <Col md={6}>
            <div className="detail-tile">
              <div className="label">Updated</div>
              <div className="value">{new Date(employee.updatedAt).toLocaleString()}</div>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default EmployeeDetail;
