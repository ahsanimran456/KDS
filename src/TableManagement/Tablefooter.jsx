import React from "react";
import "./tableFooter.css";
import { BsFillExclamationCircleFill } from "react-icons/bs";
import { TfiReload } from "react-icons/tfi";
import { IoReloadCircleSharp, IoReloadOutline } from "react-icons/io5";
import { FaQuestionCircle } from "react-icons/fa";

const data = [
  { key: "all", label: "activity detail (ctrl+f)", count: 13, tone: "mint" },
];

const data2 = [
  { key: "Free", label: "expecting", count: 5, tone: "blue" },
  { key: "Occupied", label: "seated", count: 7, tone: "orange" },
  { key: "Billing", label: "waiting", count: 19, tone: "pink" },
];


export default function TableFooter() {
  return (
    <div className="tmq-footer-header new-tableres-header table-res-new--footer">
      <div className="tmq-footer-toolbar">
        <div className="tmq-footer-left">
          <div className="footer-table-inputs d-flex">
            <label htmlFor="">search table</label>
            <input type="text" placeholder="enter table #" />
            <input type="text" placeholder="search" />
          </div>
          <div className="footer-table-inputs d-flex">
            <label htmlFor="">note</label>
            <div>
              <div className="counttable reserved">
                89
              </div>
              <div className="text-footerinput">
                reserved person
              </div>
            </div>
            <div>
              <div className="counttable">
                892
              </div>
             <div className="text-footerinput">
                  dining table capacity
              </div>
            </div>
          </div>
          <div className="footer-table-inputs d-flex">
            <label htmlFor="">seated guest</label>
            <div>
              <div className="counttable ">
                3
              </div>
              <div className="text-footerinput">
                walk-in
              </div>
            </div>
            <div>
              <div className="counttable">
                89
              </div>
             <div className="text-footerinput">
                booking
              </div>
            </div>
            <div>
              <div className="counttable">
                89
              </div>
             <div className="text-footerinput">
                total guest
              </div>
            </div>
          </div>
          <div className="tmq-footer-pill-row">
            {data.map((item) => (
              <button
                key={item.key}
                className={`tmq-footer-pill tmq-footer-pill--${item.tone} tmq-footer-pill--${item.key}  `}
              >
                <span className="tmq-footer-pill__label" title={item.label}>
                  {item.label}
                </span>
              </button>
            ))}
            <button
                className={`tmq-footer-pill tmq-footer-pill--help tmq-footer-pill--help  `}
              >
                <span className="tmq-footer-pill__label" >
                  <FaQuestionCircle size={20} color="#FF7343" />  help (alt+h)
                </span> 
              </button>
          </div>
          {/* <div className="tmq-footer-cat-scroll">
            {data2.map((item) => (
              <button
                key={item.key}
                className={`tmq-footer-pill tmq-footer-pill--cat  `}
              >
                <span className="tmq-footer-pill__label" title={item.label}>
                  {item.label}
                </span>
                {item.count > 0 && (
                  <span
                    className={`tmq-footer-badge `}
                    aria-label={`${item.count} orders`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div> */}
        </div>

        <div className="tmq-footer-actions">
        <div className="tmq-footer-pill-row">
            {data2.map((item) => (
              <button
                key={item.key}
                className={`tmq-footer-pill tmq-footer-pill--${item.tone} tmq-footer-pill--${item.key}  `}
              >
                <span className="tmq-footer-pill__label" title={item.label}>
                  {item.label}
                </span>
                {item.count > 0 && (
                  <span
                    className={`tmq-footer-badge tmq-footer-badge--${item.tone} tmq-footer-badge--${item.key}` }
                    aria-label={`${item.count} orders`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
