import React, { useState } from "react";
import { Modal, Button, Form, Row, Col, InputGroup } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Select from "react-select";
import { FaTimes } from "react-icons/fa";
import "./table-reservation.css";

const TableReservationAction = ({ show, onHide }) => {
  const [formData, setFormData] = useState({
    client: "",
    transactionDate: new Date(),
    orderSource: null,
    date: new Date(),
    time: new Date(),
    diningSession: null,
    persons: "",
    reserved: "",
    guestType: null,
    noOfGuest: "",
    commentsCustomer: "",
    commentsManagement: "",
    clientCheckIn: false,
    tableNo: ""
  });

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const orderSources = [
    { value: "walk-in", label: "Walk In" },
    { value: "online", label: "Online" },
    { value: "phone", label: "Phone" },
  ];

  const diningSessions = [
    { value: "breakfast", label: "Breakfast 8:00 AM - 11:00 AM" },
    { value: "lunch", label: "Lunch 12:00 PM - 3:00 PM" },
    { value: "snacks", label: "Snacks 4:00 PM - 7:59 PM" },
    { value: "dinner", label: "Dinner 8:00 PM - 11:59 PM" },
  ];

  const guestTypes = [
    { value: "family", label: "Family" },
    { value: "couple", label: "Couple" },
    { value: "friends", label: "Friends" },
  ];

  return (
    <Modal show={show} onHide={onHide} centered size="xl" className="reservation-modal-tmq">
      <Modal.Header>
        <Modal.Title className="mb-0">A La Carte Walk-in</Modal.Title>
        <Button variant="light" onClick={onHide} className="close-btn">
          <FaTimes />
        </Button>
      </Modal.Header>

      <Modal.Body>
        {/* Client Information */}
        <div className="section-box">
          <h6 className="section-title client-infor">Client Information</h6>
          <Row >
            <Col md={4} className=" pe-0 me-0">
              <Form.Control
                type="text"
                placeholder="Table No"
                value={formData.tableNo}
                className="client-info-input h-100"
                style={{ borderRight: 0 }}
                onChange={(e) => handleChange("tableNo", e.target.value)}
              />
            </Col>
            <Col md={1} className="p-0 m-0">
              <Button variant="success cli-btn" className="w-100">CLI</Button>
            </Col>

          </Row>
          <Row className="my-3  align-items-end modal-gaping-all">
            <Col md={3} className="">
              <Button variant="success" className="w-100">Select Client</Button>
            </Col>
            <Col md={3} className="p-0">
              <Form.Label>Transaction Date</Form.Label>
              <DatePicker
                selected={formData.transactionDate}
                onChange={(date) => handleChange("transactionDate", date)}
                className="form-control w-100"
                dateFormat="dd-MM-yyyy"
              />
            </Col>
            <Col md={3} className="">
              <Form.Label>Postal Address</Form.Label>
              <Form.Control
                type="text"
                placeholder="Postal Address"
                className="mt-2"
                value={formData.tableNo}
                onChange={(e) => handleChange("tableNo", e.target.value)}
              />
            </Col>
            <Col md={3}>
              <Form.Label>Order Sources</Form.Label>
              <Select
                options={orderSources}
                value={formData.orderSource}
                onChange={(val) => handleChange("orderSource", val)}
              />
            </Col>
          </Row>
        </div>

        {/* Reservation Information */}
        <div className="section-box">
          <h6 className="section-title reservation-infor">Reservation Information</h6>
          <Row className="mb-3">
            <Col md={4}>
              <Form.Label>Date</Form.Label>
              <DatePicker
                selected={formData.date}
                onChange={(date) => handleChange("date", date)}
                className="form-control"
                dateFormat="dd-MM-yyyy"
              />
            </Col>
            <Col md={4}>
              <Form.Label>Time</Form.Label>
              <DatePicker
                selected={formData.time}
                onChange={(date) => handleChange("time", date)}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={15}
                timeCaption="Time"
                dateFormat="h:mm aa"
                className="form-control"
              />
            </Col>
            <Col md={4}>
              <Form.Label>Dining Session</Form.Label>
              <Select
                options={diningSessions}
                value={formData.diningSession}
                onChange={(val) => handleChange("diningSession", val)}
              />
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={2}>
              <Form.Label>Persons</Form.Label>
              {/* <InputGroup> */}
              <Form.Control
                type="number"
                placeholder="Persons"
                value={formData.persons}
                onChange={(e) => handleChange("persons", e.target.value)}
              />

              {/* </InputGroup> */}
            </Col>
            <Col md={2}>
              <Form.Label>Reserved</Form.Label>
              {/* <InputGroup> */}
              <Form.Control
                type="number"
                placeholder="Reserved"
                value={formData.reserved}
                onChange={(e) => handleChange("reserved", e.target.value)}
              />

              {/* </InputGroup> */}
            </Col>
            <Col md={4}>
              <Form.Label>Order Sources</Form.Label>
              <Select
                options={orderSources}
                value={formData.orderSource}
                onChange={(val) => handleChange("orderSource", val)}
              />
            </Col>
            <Col md={2}>
              <Form.Label>Persons</Form.Label>
              {/* <InputGroup> */}
              <Form.Control
                type="number"
                placeholder="Persons"
                value={formData.persons}
                onChange={(e) => handleChange("persons", e.target.value)}
              />

              {/* </InputGroup> */}
            </Col>
            <Col md={2}>
              <Form.Label>Reserved</Form.Label>
              {/* <InputGroup> */}
              <Form.Control
                type="number"
                placeholder="Reserved"
                value={formData.reserved}
                onChange={(e) => handleChange("reserved", e.target.value)}
              />

              {/* </InputGroup> */}
            </Col>

          </Row>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Label>Guest Type</Form.Label>
              <Select
                options={guestTypes}
                value={formData.guestType}
                onChange={(val) => handleChange("guestType", val)}
              />
            </Col>
            <Col md={6}>
              <Form.Label>No Of Guest</Form.Label>
              <Form.Control
                type="number"
                placeholder="Reserved"
                value={formData.reserved}
                onChange={(e) => handleChange("reserved", e.target.value)}
              />
            </Col>
          </Row>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Label>Comments (Customer)</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={formData.commentsCustomer}
                onChange={(e) => handleChange("commentsCustomer", e.target.value)}
              />
            </Col>
            <Col md={6}>
              <Form.Label>Comments (Management)</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={formData.commentsManagement}
                onChange={(e) => handleChange("commentsManagement", e.target.value)}
              />
            </Col>
          </Row>
        </div>

        {/* Check-In */}
        <div className="section-box">
          <h6 className="section-title check-in">Check-In</h6>
          <Row>
            <Col md={4} className="mb-3 d-flex align-items-center"  >
              <Form.Check
                type="checkbox"
                label="Client Check-in"
                checked={formData.clientCheckIn}
                className="d-flex align-items-center res-check-in"
                onChange={(e) => handleChange("clientCheckIn", e.target.checked)}
              />
            </Col>
            <Col md={12} >
              <Form.Label >Table No : </Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                className=""
                value={formData.tableNo}
                onChange={(e) => handleChange("tableNo", e.target.value)}
              />
            </Col>
          </Row>

        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary  secondary-btnn" onClick={onHide}>New</Button>
        <Button variant="success">Save</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default TableReservationAction;
