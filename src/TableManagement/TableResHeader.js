import React from "react";
import "./TableResHeader.css";
import { BsFillExclamationCircleFill } from "react-icons/bs";
import { TfiReload } from "react-icons/tfi";
import { IoReloadCircleSharp, IoReloadOutline } from "react-icons/io5";
import { FaPersonWalking } from "react-icons/fa6";
import { RiBookFill } from "react-icons/ri";
import { TiEdit } from "react-icons/ti";
const data = [
  { key: "all", label: "All", count: 13, tone: "mint" },
  { key: "Free", label: "Free", count: 5, tone: "blue" },
  { key: "Occupied", label: "Occupied", count: 7, tone: "orange" },
  { key: "Billing", label: "Billing", count: 2, tone: "pink" },
  { key: "Hold", label: "Hold", count: 2, tone: "pink" },
];

const data2 = [
  { key: "all2", label: "All", count: 67, tone: "mint" },
  { key: "bar", label: "BAR", count: 7, tone: "green" },
  { key: "bbq", label: "BBQ", count: 24, tone: "green" },
  { key: "chi", label: "CHI", count: 7, tone: "green" },
  { key: "csf", label: "CSF", count: 14, tone: "green" },
  // { key: "k&h", label: "K&H", count: 4, tone: "green" },
  // { key: "tan", label: "TAN", count: 11, tone: "green" },
  // { key: "all2", label: "All", count: 67, tone: "mint" },
  // { key: "bar", label: "BAR", count: 7, tone: "green" },
  // { key: "bbq", label: "BBQ", count: 24, tone: "green" },
  // { key: "chi", label: "CHI", count: 7, tone: "green" },
  // { key: "csf", label: "CSF", count: 14, tone: "green" },
  // { key: "k&h", label: "K&H", count: 4, tone: "green" },
  // { key: "tan", label: "TAN", count: 11, tone: "green" },
];

export default function TableResHeader({handleReservationClick}) {
  return (
    <div className="tmq-header new-tableres-header">
      <div className="tmq-toolbar">


        <div className="tmq-left">
          <div className="tmq-pill-row">
            {data.map((item) => (
              <button
                key={item.key}
                onClick={()=>handleReservationClick(item.key)}
                className={`tmq-pill tmq-pill--${item.tone} tmq-pill--${item.key}  `}
              >
                <span className="tmq-pill__label" title={item.label}>
                  {item.label}
                </span>
                {item.count > 0 && (
                  <span
                    className={`tmq-badge tmq-badge--${item.tone} tmq-badge--${item.key}` }
                    aria-label={`${item.count} orders`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div>
          {/* <div className="tmq-cat-scroll">
            {data2.map((item) => (
              <button
                key={item.key}
                className={`tmq-pill tmq-pill--cat  `}
              >
                <span className="tmq-pill__label" title={item.label}>
                  {item.label}
                </span>
                {item.count > 0 && (
                  <span
                    className={`tmq-badge `}
                    aria-label={`${item.count} orders`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div> */}
        </div>

        <div className="tmq-actions">
          <button
            className="tmq-input"
          >
          <FaPersonWalking size={16} /> {" "}  A La Carte Walk-In
          </button>
          <button
            className="tmq-input"
          >
          <RiBookFill  size={16} /> {" "}  A La Carte Booking
          </button>
          <button
            className="tmq-input"
          >
           <TiEdit size={16} /> {" "}  Edit Reservation
          </button>
          <button
            className="tmq-input check-in"
          >Check-In</button>
          <button className="tmq-btn tmq-btn--success tmq-btn--undoprocess cancel">Cancel</button>
          <button className="tmq-btn tmq-btn--success tmq-btn--undoprocess reset"> <BsFillExclamationCircleFill size={16} />Reset</button>
          <button className="tmq-btn tmq-btn--success tmq-btn--undoprocess refresh"> <IoReloadCircleSharp  size={30} />Refresh</button>
        </div>
      </div>
    </div>
  );
}
