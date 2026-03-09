import React, { useState, useEffect } from "react";

import Accordion from "react-bootstrap/Accordion";
import Checkbox from "@mui/material/Checkbox";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useStore } from "../../../stores/UserStore";
import { useNavigate } from "react-router-dom";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";

function ProjectStateFilterAccordion(props) {
  // const [checked, setChecked] = React.useState(true);
  const [projStates, setProjStates] = useState([]);
  const locale = useStore((state) => state.language);

  useEffect(() => {
    const states = [
      { id: "1", name: "Planning" },
      { id: "2", name: "Ready" },
      { id: "3", name: "Proposed for Contest" },
      { id: "11", name: "Refused for Contest" },
      { id: "4", name: "Approved for Contest" },
      { id: "5", name: "In Progress" },
      { id: "6", name: "Finished" },
      { id: "7", name: "Cancelled" },
    ];
    console.log(states);
    setProjStates(states);
  }, []);

  const handleSelect = (event) => {
    if (event.target.checked === true) {
      props.addStateSearch(event.target.value);
      console.log("include " + event.target.value + " in the search");
    } else {
      props.removeStateSearch(event.target.value);
      console.log("exclude " + event.target.value + " from the search");
    }
  };

  // DUMMY STATES
  const statesList = [
    { id: 1, title: "First State" },
    { id: 2, title: "Second State" },
    { id: 3, title: "Third State" },
    { id: 4, title: "Fourth State" },
  ];

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div className="filterAccordionContainer">
        <Accordion alwaysOpen>
          <Accordion.Item eventKey="0">
            <div className="filterAccordionHeader">
              <Accordion.Header>
                <div> <FormattedMessage id="gen_state" /> </div>
              </Accordion.Header>
            </div>
            <div className="filterAccordionBody">
              <Accordion.Body>
                {projStates.map((state) => (
                  <div className="checkboxFilter" key={"STA" + state.id}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          id={state.id}
                          size="small"
                          value={state.name}
                          onChange={handleSelect}
                          color="error"
                        />
                      }
                      label={state.name}
                    />
                  </div>
                ))}
              </Accordion.Body>
            </div>
          </Accordion.Item>
        </Accordion>
      </div>
    </IntlProvider>
  );
}

export default ProjectStateFilterAccordion;
