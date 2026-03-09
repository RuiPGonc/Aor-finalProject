import React, { useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import { VscFilter } from "react-icons/vsc";
import { Tooltip } from "@mui/material";
import { Calendar } from "primereact/calendar";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";
//theme
import "primereact/resources/themes/lara-light-indigo/theme.css";
//core
import "primereact/resources/primereact.min.css";

function StartingDateFilterAccordion(props) {
  //define um array com duas datas para cada intervalo: a inicial e a final
  const [startingRange, setStartingRange] = useState(null);
  const locale = useStore((state) => state.language);

  function filterByStartingDate() {
    console.log(startingRange);
    if (startingRange !== null) {
      const dates = startingRange.map((date) => {
        const convertedDate = new Date(date);
        const day = convertedDate.getDate().toString().padStart(2, "0");
        const month = (convertedDate.getMonth() + 1)
          .toString()
          .padStart(2, "0");
        const year = convertedDate.getFullYear().toString();

        // const formattedDate = `${day}-${month}-${year}`;
        const formattedDate = `${year}-${month}-${day}`;

        return { date: formattedDate };
      });
      console.log(dates);
      props.startingDates(dates);
      //console.log(startingRange);
    } else {
      props.startingDates(null);
    }
  }

  const handle_selectDates = (event) => {
    console.log(event.value);
    setStartingRange(event.value);
  };

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div className="filterAccordionContainer">
        <Accordion defaultActiveKey="0">
          <Accordion.Item eventKey="0">
            <div className="filterAccordionHeader">
              <Accordion.Header>
                <div> <FormattedMessage id="gen_starting-date" /> </div>
              </Accordion.Header>
            </div>
            <div className="filterAccordionBody">
              <Accordion.Body>
                <table className="findContestDateRangeTable">
                  <tbody>
                    <tr>
                      <td className="findContestDateRangeDatesCell">
                        <div className="card flex justify-content-center">
                          <Calendar
                            value={startingRange}
                            onChange={(e) => handle_selectDates(e)}
                            dateFormat="dd/mm/yy"
                            selectionMode="range"
                            placeholder="Choose date interval"
                            showButtonBar
                            readOnlyInput
                            required
                          />
                        </div>
                      </td>
                      <td className="findContestDateRangeIconCell">
                        <Tooltip title="filter by date range">
                          <div>
                            <VscFilter onClick={filterByStartingDate} />
                          </div>
                        </Tooltip>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </Accordion.Body>
            </div>
          </Accordion.Item>
        </Accordion>
      </div>
    </IntlProvider>
  );
}

export default StartingDateFilterAccordion;
