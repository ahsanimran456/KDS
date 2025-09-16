import React, { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col, InputGroup } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Select from "react-select";
import { FaTimes } from "react-icons/fa";
import "./table-reservation.css";

const TableCheckInModal = ({ show, onHide }) => {
    const [size, setSize] = useState("xl");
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


    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 2500) {
                setSize("xl"); // bari screen
            } else {
                setSize("xl"); // choti screen
            }
        };

        handleResize(); // first time run
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <Modal show={show} onHide={onHide} centered size="lg" className="reservation-modal-tmq checkin-guest-modal-parent">
            <Modal.Header>
                <Modal.Title className="mb-0">Client Check In</Modal.Title>
                <Button variant="light" onClick={onHide} className="close-btn">
                    <FaTimes />
                </Button>
            </Modal.Header>

            <Modal.Body>
                <div className="section-box checkin-guest-modal">
                    <h6 className="section-title client-infor">Check In Guest Detail</h6>
                    <div className="guest-detail-box">
                        <p className="guest-name">
                            <strong>Guest Name:</strong>{" "}
                            <span className="text-danger">Fahad</span>
                        </p>
                        <p>
                            <strong>Dining Table:</strong>{" "}
                            <span className="text-danger">515</span>{" "}
                            <Button variant="success" size="sm">
                                Change Dining Table
                            </Button>
                        </p>
                        <p>
                            <strong>Reservation:</strong> <span className="text-danger">4</span>
                        </p>
                        <p>
                            <strong>Seated Guest:</strong> <span className="text-danger">0</span>
                        </p>
                        <Form.Group className="d-flex align-items-center gap-2">
                            <Form.Label className="mb-0" >
                                <strong>
                                No of Guest : 
                                </strong>
                            </Form.Label>
                            <Form.Control
                                type="number"
                                className="form-control w-50"
                                placeholder="Enter No of Guests"
                            />
                        </Form.Group>
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Button className="w-100" variant="success">Check In</Button>
            </Modal.Footer>
        </Modal>
    );
};

export default TableCheckInModal;
