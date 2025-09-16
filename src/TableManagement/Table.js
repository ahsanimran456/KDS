// import React, { useState, useEffect } from "react";
// import { FaSearch, FaUsers, FaUtensils, FaEdit, FaCheck, FaTimes, FaHistory, FaRedo, FaSync } from "react-icons/fa"
// import "./tablemanagement.css";
// import TableReservationAction from "./component/TableReservationAction";
// import TableResHeader from "./component/TableResHeader";

// const Dining = ["all", "break", "lunch", "snack", "dinner", "midnight"]

// const TableManagementApp = () => {
//   const [floors, setFloors] = useState([])
//   const [customers, setCustomers] = useState([])
//   const [tableFilter, setTableFilter] = useState("all")
//   const [mealFilter, setMealFilter] = useState("all")
//   const [searchTerm, setSearchTerm] = useState("");
//   const [showReservationModal, setShowReservationModal] = useState(false)
//   const [reservationType, setReservationType] = useState("")

//   // Initialize floors and tables
//   useEffect(() => {
//     const floorNames = ["FIRST FLOOR", "SECOND FLOOR", "THIRD FLOOR", "4 ROOF", "5 LOWER DECK", "6 UPPER DECK"]
//     const initialFloors = floorNames.map((name, floorIndex) => ({
//       id: floorIndex + 1,
//       name,
//       tables: Array.from({ length: 20 }, (_, tableIndex) => ({
//         id: floorIndex * 20 + tableIndex + 1,
//         number: `${floorIndex + 1}${String(tableIndex + 1).padStart(2, "0")}`,
//         status:
//           Math.random() > 0.5 ? "occupied" : (Math.random() > 0.6 ? "billing" : (Math.random() > 0.7 ? "hold" : "free")),
//         time: new Date(Date.now() - Math.random() * 3600000).toLocaleTimeString("en-US", {
//           hour: "2-digit",
//           minute: "2-digit",
//           hour12: false,
//         }),
//       })),
//     }))
//     setFloors(initialFloors)

//     // Sample customers
//     const sampleCustomers = [
//       { id: 1, name: "KENNETH ASSAM", phone: "9876543210", guestCount: 4, tokenNumber: "101", mealType: "lunch" },
//       { id: 2, name: "AFZAL ALI", phone: "9876543211", guestCount: 2, tokenNumber: "102", mealType: "dinner" },
//       { id: 3, name: "SOHAIL ZUBAIR", phone: "9876543212", guestCount: 6, tokenNumber: "103", mealType: "lunch" },
//       { id: 4, name: "MOHSIN ALI", phone: "9876543213", guestCount: 3, tokenNumber: "104", mealType: "snack" },
//       { id: 5, name: "HASSAN", phone: "9876543214", guestCount: 5, tokenNumber: "105", mealType: "dinner" },
//     ]
//     setCustomers(sampleCustomers)
//   }, [])

//   const filteredTables = (tables) => {
//     if (tableFilter === "all") return tables
//     return tables.filter((table) => table.status === tableFilter)
//   }

//   const filteredCustomers = customers.filter((customer) => {
//     const matchesMeal = mealFilter === "all" || customer.mealType === mealFilter
//     const matchesSearch =
//       searchTerm === "" ||
//       customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       customer.tokenNumber.includes(searchTerm)
//     return matchesMeal && matchesSearch
//   })

//   const getTableStatusClass = (status) => {
//     switch (status) {
//       case "occupied":
//         return "border-red bg-red text-white"
//       case "billing":
//         return "border-warning bg-warning text-white"
//       case "hold":
//         return "border-primary bg-primary text-white"
//       default:
//         return ""
//     }
//   }

//   const handleReservationClick = (type) => {
//     setReservationType(type)
//     setShowReservationModal(true)
//   }

//   return (
//     <div className="main-container">
//       {/* Top Navigation Bar */}
//       <div className="top-bar">
//         <div className="container-fluid px-2">
//           <div className="row g-1">
//             <div className="col-12">
//               <div className="d-flex justify-content-between align-items-center flex-wrap">
//                 <div className="filter-buttons d-flex gap-1 flex-wrap">
//                   <button
//                     className={`btn px-2 ${tableFilter === "all" ? "btn-primary" : "btn-outline-primary"}`}
//                     onClick={() => setTableFilter("all")}
//                   >
//                     All
//                   </button>
//                   <button
//                     className={`btn px-2 ${tableFilter === "free" ? "btn-success" : "btn-outline-success"}`}
//                     onClick={() => setTableFilter("free")}
//                   >
//                     Free
//                   </button>
//                   <button
//                     className={`btn px-2 ${tableFilter === "occupied" ? "btn-danger" : "btn-outline-danger"}`}
//                     onClick={() => setTableFilter("occupied")}
//                   >
//                     Occupied
//                   </button>
//                   <button
//                     className={`btn px-2 ${tableFilter === "billing" ? "btn-warning" : "btn-outline-warning"}`}
//                     onClick={() => setTableFilter("billing")}
//                   >
//                     Billing
//                   </button>
//                   <button
//                     className={`btn px-2 ${tableFilter === "hold" ? "btn-secondary" : "btn-outline-secondary"}`}
//                     onClick={() => setTableFilter("hold")}
//                   >
//                     Hold
//                   </button>
//                   <div className="d-flex gap-1 flex-wrap justify-content-center">
//                     <button className="btn px-2 btn-outline-success" onClick={() => handleReservationClick("walk-in")}>
//                       <FaUtensils className="me-1" /> Ala Carte (Walk-in)
//                     </button>
//                     <button className="btn px-2 btn-outline-success" onClick={() => handleReservationClick("dine-in")}>
//                       <FaUsers className="me-1" /> Ala Carte (Dine-in)
//                     </button>
//                     <button className="btn px-2 btn-outline-secondary">
//                       <FaEdit className="me-1" /> Edit Reservation
//                     </button>
//                     <button className="btn px-2 btn-outline-success">
//                       <FaCheck className="me-1" /> Check In
//                     </button>
//                     <button className="btn px-2 btn-outline-red">
//                       <FaTimes className="me-1" /> Cancel
//                     </button>
//                     <button className="btn px-2 btn-outline-success">
//                       <FaHistory className="me-1" /> Activity
//                     </button>
//                     <button className="btn px-2 btn-outline-warning">
//                       <FaRedo className="me-1" /> Reset
//                     </button>
//                     <button className="btn px-2 btn-outline-success">
//                       <FaSync className="me-1" /> Refresh
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <TableResHeader/>

//       <div className="main-content table-management-new ">
//         {/* Left Panel - 80% */}
//         <div className="left-panel">
//           <div className="floors-container bill_modal_scroll">
//             {floors.map((floor) => (
//               <div key={floor.id} className="floor-section">
//                 <div className="floor-header">{floor.name}</div>
//                 <div className="tables-grid bill_modal_scroll">
//                   {filteredTables(floor.tables).map((table) => (
//                     <div
//                       key={table.id}
//                       className={`table-item ${getTableStatusClass(table.status)}`}
//                       onClick={() => console.log(`Table ${table.number} clicked`)}
//                     >
//                       <div className="table-header-num">
//                           {table.number}
//                       </div>
//                       <div className="table-content">
//                         <div className="table-number">{table.number}</div>
//                         <div className="table-time">{table.time}</div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right Panel - 20% */}
//         <div className="right-panel">
//           <div className="meal-filter-section">
//             <div className="meal-buttons-grid">
//               {
//                 Dining.map((item)=>(
//                   <button
//                   className={`btn rounded-sm text-capitalize ${mealFilter === item ? "btn-primary" : "btn-outline-primary"}`}
//                   onClick={() => setMealFilter(item)}
//                 >
//                   {item}
//                 </button>
//                 ))
//               }
//             </div>
//           </div>

//           <div className="search-container">
//             <div className="input-group input-group-sm" style={{ width: "250px" }}>
//               <span className="input-group-text">
//                 <FaSearch />
//               </span>
//               <input
//                 type="text"
//                 className="form-control"
//                 placeholder="Search by name or token"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//           </div>

//           {/* Customer List */}
//           <div className="customer-list">
//             <div className="customer-list-header">
//               <h6 className="mb-2">Customer List</h6>
//             </div>
//             <div className="customer-list-content">
//               {filteredCustomers.map((customer) => (
//                 <div key={customer.id} className="customer-item">
//                   <div className="customer-name">{customer.name}</div>
//                   <div className="customer-details">
//                     <small>Phone: {customer.phone}</small>
//                     <small>
//                       Guests: {customer.guestCount} | Token: {customer.tokenNumber}
//                     </small>
//                     <small className="text-capitalize">Meal: {customer.mealType}</small>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//       <TableReservationAction
//         show={showReservationModal}
//         onHide={() => setShowReservationModal(false)}
//         reservationType={reservationType}
//       />
//     </div>
//   )
// }

// export default TableManagementApp













import React, { useState, useEffect } from "react";
import { FaSearch, FaUsers, FaUtensils, FaEdit, FaCheck, FaTimes, FaHistory, FaRedo, FaSync, FaCalendarCheck } from "react-icons/fa"
import "./tablemanagement.css";
import DatePicker from "react-datepicker";
import TableResHeader from "./TableResHeader";
import TableReservationAction from "./TableReservationAction";
import TableFooter from "./Tablefooter";
import TableCheckInModal from "./TableCheckInModal";

const Dining = ["all", "break", "lunch", "snack", "dinner", "midnight"]


const TableManagementApp = () => {
    const [floors, setFloors] = useState([])
    const [customers, setCustomers] = useState([])
    const [tableFilter, setTableFilter] = useState("all")
    const [mealFilter, setMealFilter] = useState("all")
    const [searchTerm, setSearchTerm] = useState("");
    const [showReservationModal, setShowReservationModal] = useState(false)
    const [reservationType, setReservationType] = useState("")
    const [showCheckInModal, setShowCheckInModal] = useState(true)
    const [selectedDate, setSelectedDate] = useState(new Date());
    //   // Initialize floors and tables
    //   useEffect(() => {
    //     const floorNames = ["FIRST FLOOR", "SECOND FLOOR", "THIRD FLOOR", "4 ROOF", "5 LOWER DECK", "6 UPPER DECK"]
    //     const initialFloors = floorNames.map((name, floorIndex) => ({
    //       id: floorIndex + 1,
    //       name,
    //       tables: Array.from({ length: 20 }, (_, tableIndex) => ({
    //         id: floorIndex * 20 + tableIndex + 1,
    //         number: `${floorIndex + 1}${String(tableIndex + 1).padStart(2, "0")}`,
    //         status:
    //           Math.random() > 0.5 ? "occupied" : (Math.random() > 0.6 ? "billing" : (Math.random() > 0.7 ? "hold" : "free")),
    //         time: new Date(Date.now() - Math.random() * 3600000).toLocaleTimeString("en-US", {
    //           hour: "2-digit",
    //           minute: "2-digit",
    //           hour12: false,
    //         }),
    //       })),
    //     }))
    //     setFloors(initialFloors)

    //     // Sample customers
    //     const sampleCustomers = [
    //       { id: 1, name: "KENNETH ASSAM", phone: "9876543210", guestCount: 4, tokenNumber: "101", mealType: "lunch" },
    //       { id: 2, name: "AFZAL ALI", phone: "9876543211", guestCount: 2, tokenNumber: "102", mealType: "dinner" },
    //       { id: 3, name: "SOHAIL ZUBAIR", phone: "9876543212", guestCount: 6, tokenNumber: "103", mealType: "lunch" },
    //       { id: 4, name: "MOHSIN ALI", phone: "9876543213", guestCount: 3, tokenNumber: "104", mealType: "snack" },
    //       { id: 5, name: "HASSAN", phone: "9876543214", guestCount: 5, tokenNumber: "105", mealType: "dinner" },
    //     ]
    //     setCustomers(sampleCustomers)
    //   }, [])

    useEffect(() => {
        document.body.classList.add("table-management");
        return () => {
            document.body.classList.remove("table-management");
        };
    }, []);
    const initialFloors = [
        {
            id: 1,
            name: "FIRST FLOOR",
            tables: [
                {
                    id: 1,
                    number: "103",
                    status: "occupied",
                    time: "01:17",
                    seats: [
                        { seatNumber: 2, status: "occupied" },
                        { seatNumber: 5, status: "" }
                    ]
                },
                {
                    id: 2,
                    number: "112",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 2, status: "billing" },
                        { seatNumber: 3, status: "" }
                    ]
                },
                {
                    id: 3,
                    number: "115",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 3, status: "billing" },
                        { seatNumber: 4, status: "hold" }
                    ]
                },
                {
                    id: 4,
                    number: "116",
                    status: "occupied",
                    time: "01:18",
                    seats: [
                        { seatNumber: 4, status: "" },
                        { seatNumber: 6, status: "" }
                    ]
                },
                {
                    id: 5,
                    number: "104",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "" },
                    ]
                },
                {
                    id: 7,
                    number: "106",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "" },
                    ]
                },
                {
                    id: 8,
                    number: "110",
                    status: "hold",
                    time: "00:19",
                    seats: [
                        { seatNumber: 11, status: "hold" }
                    ]
                },
            ],
        },
        {
            id: 1,
            name: "SECOND FLOOR",
            tables: [
                {
                    id: 1,
                    number: "103",
                    status: "occupied",
                    time: "01:17",
                    seats: [
                        { seatNumber: 2, status: "occupied" },
                        { seatNumber: 5, status: "" }
                    ]
                },
                {
                    id: 2,
                    number: "112",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 2, status: "" },
                        { seatNumber: 3, status: "billing" }
                    ]
                },
                {
                    id: 3,
                    number: "115",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 4, status: "billing" }
                    ]
                },
                {
                    id: 4,
                    number: "116",
                    status: "occupied",
                    time: "01:18",
                    seats: [
                        { seatNumber: 4, status: "occupied" },
                        { seatNumber: 6, status: "billing" }
                    ]
                },
                {
                    id: 5,
                    number: "104",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "" },
                    ]
                },
                {
                    id: 7,
                    number: "106",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "free" },
                    ]
                },
                {
                    id: 8,
                    number: "110",
                    status: "hold",
                    time: "00:19",
                    seats: [
                        { seatNumber: 11, status: "hold" }
                    ]
                },
            ],
        },
        {
            id: 1,
            name: "THIRD FLOOR",
            tables: [
                {
                    id: 1,
                    number: "103",
                    status: "occupied",
                    time: "01:17",
                    seats: [
                        { seatNumber: 2, status: "occupied" },
                        { seatNumber: 5, status: "billing" }
                    ]
                },
                {
                    id: 2,
                    number: "112",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 2, status: "billing" },
                        { seatNumber: 3, status: "occupied" }
                    ]
                },
                {
                    id: 3,
                    number: "115",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 3, status: "billing" },
                        { seatNumber: 4, status: "" }
                    ]
                },
                {
                    id: 4,
                    number: "116",
                    status: "occupied",
                    time: "01:18",
                    seats: [
                        { seatNumber: 4, status: "" },
                        { seatNumber: 6, status: "" }
                    ]
                },
                {
                    id: 5,
                    number: "104",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "" },
                    ]
                },
                {
                    id: 7,
                    number: "106",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "" },
                    ]
                },
                {
                    id: 8,
                    number: "110",
                    status: "hold",
                    time: "00:19",
                    seats: [
                        { seatNumber: 11, status: "hold" }
                    ]
                },
            ],
        },
        {
            id: 1,
            name: "FOUR FLOOR",
            tables: [
                {
                    id: 1,
                    number: "103",
                    status: "occupied",
                    time: "01:17",
                    seats: [
                        { seatNumber: 2, status: "occupied" },
                        { seatNumber: 5, status: "occupied" }
                    ]
                },
                {
                    id: 2,
                    number: "112",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 2, status: "billing" },
                        { seatNumber: 3, status: "billing" }
                    ]
                },
                {
                    id: 3,
                    number: "115",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 3, status: "billing" },
                        { seatNumber: 4, status: "billing" }
                    ]
                },
                {
                    id: 4,
                    number: "116",
                    status: "occupied",
                    time: "01:18",
                    seats: [
                        { seatNumber: 4, status: "occupied" },
                        { seatNumber: 6, status: "occupied" }
                    ]
                },
                {
                    id: 5,
                    number: "104",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "free" },
                    ]
                },
                {
                    id: 7,
                    number: "106",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "free" },
                    ]
                },
                {
                    id: 8,
                    number: "110",
                    status: "hold",
                    time: "00:19",
                    seats: [
                        { seatNumber: 11, status: "hold" }
                    ]
                },
            ],
        },
        {
            id: 1,
            name: "FIVE FLOOR",
            tables: [
                {
                    id: 1,
                    number: "103",
                    status: "occupied",
                    time: "01:17",
                    seats: [
                        { seatNumber: 2, status: "occupied" },
                    ]
                },
                {
                    id: 2,
                    number: "112",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 2, status: "billing" },
                    ]
                },
                {
                    id: 3,
                    number: "115",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 3, status: "billing" },
                    ]
                },
                {
                    id: 4,
                    number: "116",
                    status: "occupied",
                    time: "01:18",
                    seats: [
                        { seatNumber: 4, status: "occupied" },
                    ]
                },
                {
                    id: 5,
                    number: "104",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "free" },
                    ]
                },
                {
                    id: 7,
                    number: "106",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "free" },
                    ]
                },
                {
                    id: 8,
                    number: "110",
                    status: "hold",
                    time: "00:19",
                    seats: [
                        { seatNumber: 11, status: "hold" }
                    ]
                },
            ],
        },
        {
            id: 1,
            name: "SIX FLOOR",
            tables: [
                {
                    id: 1,
                    number: "103",
                    status: "occupied",
                    time: "01:17",
                    seats: [
                        { seatNumber: 2, status: "occupied" },
                    ]
                },
                {
                    id: 2,
                    number: "112",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 2, status: "billing" },
                    ]
                },
                {
                    id: 3,
                    number: "115",
                    status: "billing",
                    time: "00:44",
                    seats: [
                        { seatNumber: 3, status: "billing" },
                    ]
                },
                {
                    id: 4,
                    number: "116",
                    status: "occupied",
                    time: "01:18",
                    seats: [
                        { seatNumber: 4, status: "occupied" },
                    ]
                },
                {
                    id: 5,
                    number: "104",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "free" },
                    ]
                },
                {
                    id: 7,
                    number: "106",
                    status: "free",
                    time: "00:19",
                    seats: [
                        { seatNumber: 10, status: "free" },
                    ]
                },
                {
                    id: 8,
                    number: "110",
                    status: "hold",
                    time: "00:19",
                    seats: [
                        { seatNumber: 11, status: "hold" }
                    ]
                },
            ],
        },
    ];

    useEffect(() => {
        // Sample customers
        const sampleCustomers = [
            { id: 1, name: "KENNETH ASSAM", phone: "9876543210", guestCount: 4, tokenNumber: "101", mealType: "lunch" },
            { id: 2, name: "AFZAL ALI", phone: "9876543211", guestCount: 2, tokenNumber: "102", mealType: "dinner" },
            { id: 3, name: "SOHAIL ZUBAIR", phone: "9876543212", guestCount: 6, tokenNumber: "103", mealType: "lunch" },
            { id: 4, name: "MOHSIN ALI", phone: "9876543213", guestCount: 3, tokenNumber: "104", mealType: "snack" },
            { id: 5, name: "HASSAN", phone: "9876543214", guestCount: 5, tokenNumber: "105", mealType: "dinner" },
        ]
        setCustomers(sampleCustomers)
    }, [])

    const customerData = [
        {
            timeSlot: "9-12",
            customers: [
                {
                    name: "MARYAM",
                    phone: "03272138514",
                    guests: 9,
                    tokenNumber: 9000,
                    familyDetails: "Family 4. ROOF"
                },
                {
                    name: "HASEEB",
                    phone: "03010038986",
                    guests: 30,
                    tokenNumber: 13001,
                    familyDetails: "Family 5. LOWER DECK"
                }
            ]
        },
        {
            timeSlot: "1-3",
            customers: [
                {
                    name: "MUHAMMAD UMAR",
                    phone: "03152923342",
                    guests: 13,
                    tokenNumber: 13000,
                    familyDetails: "Family 1. FIRST FLOOR"
                },
                {
                    name: "NOMAN",
                    phone: "03008291995",
                    guests: 25,
                    tokenNumber: 13003,
                    familyDetails: "Family 6. UPPER DECK"
                },
                {
                    name: "SHAHBAZ HUSSAIN",
                    phone: "03373895102",
                    guests: 2,
                    tokenNumber: 1048,
                    familyDetails: "Family 2. SECOND FLOOR"
                }
            ]
        },
        {
            timeSlot: "9-12",
            customers: [
                {
                    name: "ALINA",
                    phone: "03211123344",
                    guests: 5,
                    tokenNumber: 9001,
                    familyDetails: "Family 3. ROOF"
                },
                {
                    name: "ZUBAIR",
                    phone: "03051234567",
                    guests: 15,
                    tokenNumber: 13002,
                    familyDetails: "Family 8. LOWER DECK"
                }
            ]
        },
        {
            timeSlot: "1-3",
            customers: [
                {
                    name: "SARAH",
                    phone: "03112345678",
                    guests: 10,
                    tokenNumber: 13004,
                    familyDetails: "Family 2. FIRST FLOOR"
                },
                {
                    name: "ALI",
                    phone: "03234445566",
                    guests: 18,
                    tokenNumber: 13005,
                    familyDetails: "Family 7. SECOND FLOOR"
                },
                {
                    name: "TARIQ",
                    phone: "03023456789",
                    guests: 8,
                    tokenNumber: 13006,
                    familyDetails: "Family 9. UPPER DECK"
                }
            ]
        }
    ];





    const filteredTables = (tables) => {
        if (tableFilter === "all") return tables
        return tables.filter((table) => table.status === tableFilter)
    }

    const filteredCustomers = customers.filter((customer) => {
        const matchesMeal = mealFilter === "all" || customer.mealType === mealFilter
        const matchesSearch =
            searchTerm === "" ||
            customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            customer.tokenNumber.includes(searchTerm)
        return matchesMeal && matchesSearch
    })

    const getTableStatusClass = (status) => {
        switch (status.toLowerCase()) {
            case "free":
                return `${status.toLowerCase()}`
            case "occupied":
                return `${status.toLowerCase()}`
            case "billing":
                return `${status.toLowerCase()}`
            case "hold":
                return `${status.toLowerCase()}`
            default:
                return `${status.toLowerCase()}`
        }
    }

    const handleReservationClick = (type) => {
        setReservationType(type)
        setShowReservationModal(true)
    }

    return (
        <div className="main-container">
            {/* Top Navigation Bar */}
            {/* <div className="top-bar">
                <div className="container-fluid px-2">
                    <div className="row g-1">
                        <div className="col-12">
                            <div className="d-flex justify-content-between align-items-center flex-wrap">
                                <div className="filter-buttons d-flex gap-1 flex-wrap">
                                    <button
                                        className={`btn px-2 ${tableFilter === "all" ? "btn-primary" : "btn-outline-primary"}`}
                                        onClick={() => setTableFilter("all")}
                                    >
                                        All
                                    </button>
                                    <button
                                        className={`btn px-2 ${tableFilter === "free" ? "btn-success" : "btn-outline-success"}`}
                                        onClick={() => setTableFilter("free")}
                                    >
                                        Free
                                    </button>
                                    <button
                                        className={`btn px-2 ${tableFilter === "occupied" ? "btn-danger" : "btn-outline-danger"}`}
                                        onClick={() => setTableFilter("occupied")}
                                    >
                                        Occupied
                                    </button>
                                    <button
                                        className={`btn px-2 ${tableFilter === "billing" ? "btn-warning" : "btn-outline-warning"}`}
                                        onClick={() => setTableFilter("billing")}
                                    >
                                        Billing
                                    </button>
                                    <button
                                        className={`btn px-2 ${tableFilter === "hold" ? "btn-secondary" : "btn-outline-secondary"}`}
                                        onClick={() => setTableFilter("hold")}
                                    >
                                        Hold
                                    </button>
                                    <div className="d-flex gap-1 flex-wrap justify-content-center">
                                        <button className="btn px-2 btn-outline-success" onClick={() => handleReservationClick("walk-in")}>
                                            <FaUtensils className="me-1" /> Ala Carte (Walk-in)
                                        </button>
                                        <button className="btn px-2 btn-outline-success" onClick={() => handleReservationClick("dine-in")}>
                                            <FaUsers className="me-1" /> Ala Carte (Dine-in)
                                        </button>
                                        <button className="btn px-2 btn-outline-secondary">
                                            <FaEdit className="me-1" /> Edit Reservation
                                        </button>
                                        <button className="btn px-2 btn-outline-success">
                                            <FaCheck className="me-1" /> Check In
                                        </button>
                                        <button className="btn px-2 btn-outline-red">
                                            <FaTimes className="me-1" /> Cancel
                                        </button>
                                        <button className="btn px-2 btn-outline-success">
                                            <FaHistory className="me-1" /> Activity
                                        </button>
                                        <button className="btn px-2 btn-outline-warning">
                                            <FaRedo className="me-1" /> Reset
                                        </button>
                                        <button className="btn px-2 btn-outline-success">
                                            <FaSync className="me-1" /> Refresh
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}

            <TableResHeader handleReservationClick={handleReservationClick}  /> 

            <div className="main-content table-management-new row ">
                {/* Left Panel - 80% */}
                <div className="left-panel col-8 col-xxl-9 ">
                    <div className="floors-container bill_modal_scroll row p-0 m-0">
                        {initialFloors.map((floor) => (
                            <div key={floor.id} className="floor-section col-3 col-xxl-2 ">
                                <div className="floor-header">{floor.name}</div>
                                <div className="tables-grid bill_modal_scroll">
                                    {filteredTables(floor.tables).map((table) => (
                                        <div
                                            key={table.id}
                                            className={`table-item  ${getTableStatusClass(table.status)}`}
                                            onClick={() => console.log(`Table ${table.number} clicked`)}
                                        >
                                            <div className="table-header-num">
                                                {table.number}
                                            </div>
                                            <div className="table-content">
                                                <div className="table-number">
                                                    {table.seats?.length && table?.seats.map((seat, index) => {
                                                        return (
                                                            <div className={`seat---numbers  ${seat?.status}`} key={index}>
                                                                {seat?.seatNumber}
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                                <div className="table-time">{table.time}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Panel - 30% */}
                <div className="right-panel table-right-reservation-side col-4  col-xxl-3 ">
                    <div className="search-container">
                        <div className="input-group input-group-sm" >
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Client Name | Contact & Token No"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <div className="for-date-picker w-100 mt-2 d-flex " style={{ gap: ".4rem", }}>
                                <div className="w-75">
                                    <DatePicker
                                        selected={selectedDate}
                                        onChange={(date) => setSelectedDate(date)}
                                        dateFormat="dd-MM-yyyy"
                                        className="form-control"
                                    />
                                </div>
                                <div className="w-50">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Search"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="meal-filter-section-wrapper bill_modal_scroll">
                        <div className="meal-filter-section">
                            <div className="meal-filter-section-header">
                                <div className="d-flex align-items-center" style={{ gap: ".4rem", }}>
                                    <FaCalendarCheck size={19} color="#5E5E5E" /> Expecting
                                </div>
                                <div className="" style={{ fontWeight: "bold", }}>
                                    5/79
                                </div>
                            </div>
                            <div className="meal-buttons-grid">
                                {
                                    Dining.map((item) => (
                                        <button
                                            className={`btn rounded-sm text-capitalize btnss ${mealFilter === item ? "selected" : ""}`}
                                            onClick={() => setMealFilter(item)}
                                        >
                                            {item}
                                        </button>
                                    ))
                                }
                            </div>
                        </div>


                        {/* <div className="customer-list">
                            <div className="customer-list-content">
                                {filteredCustomers.map((customer) => (
                                    <div key={customer.id} className="customer-item">
                                        <div className="customer-name">{customer.name}</div>
                                        <div className="customer-details">
                                            <small>Phone: {customer.phone}</small>
                                            <small>
                                                Guests: {customer.guestCount} | Token: {customer.tokenNumber}
                                            </small>
                                            <small className="text-capitalize">Meal: {customer.mealType}</small>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div> */}
                        <div className="customer-list table-right-reservation-customer-list">
                            <div className="customer-list-content">
                                {customerData.map((timeSlotData, index) => (
                                    <div key={index} className="time-slot-section">
                                        <h3>{`(${timeSlotData.timeSlot})`}</h3> {/* Time slot title (e.g., 9-12) */}
                                        {timeSlotData.customers.map((customer, index) => (
                                            <div key={index} className="customer-item">
                                                <div className="for-border"></div>
                                                <div className="customer-name">{customer.name}</div>
                                                <div className="customer-details">
                                                    <div className="d-flex align-items-center" style={{ gap: "1rem" }}>
                                                        <small>{customer?.phone}</small>
                                                        <small>
                                                            Guests: {customer?.guests}
                                                        </small>
                                                        <div className="d-flex align-items-center right-side-buttons-customer">
                                                            <button>info</button>
                                                            <button>more</button>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex " style={{ gap: "1rem" }}>
                                                        <small className="text-capitalize">Token #: {customer.tokenNumber}</small>
                                                        <strong className="text-capitalize" style={{ fontWeight: 400 }}>{customer.familyDetails}</strong>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <TableFooter />
            <TableReservationAction
                show={showReservationModal}
                onHide={() => setShowReservationModal(false)}
                reservationType={reservationType}
            />
             <TableCheckInModal
                show={showCheckInModal}
                onHide={() => setShowCheckInModal(false)}
                reservationType={reservationType}
            />
        </div>
    )
}

export default TableManagementApp
