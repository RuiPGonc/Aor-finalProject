import React, { useState, useEffect } from "react";
import Accordion from "react-bootstrap/Accordion";
import Checkbox from "@mui/material/Checkbox";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { getContestStates } from "../../ContestPage/actions/getContestStates";
import { useStore } from "../../../stores/UserStore";
import { useNavigate } from "react-router-dom";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";

function ContestStateFilterAccordion(props) {
  // const [checked, setChecked] = React.useState(true);
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const [stateValue, setStateValue] = useState();
  const [contestStates, setContestStates] = useState([]);
  const locale = useStore((state) => state.language);

  const handleSelect = (event) => {
    if (event.target.checked === true) {
      props.addStateSearch(event.target.value);
      console.log("include " + event.target.value + " in the search");
    } else {
      props.removeStateSearch(event.target.value);

      console.log("exclude " + event.target.value + " from the search");
    }
  };

  useEffect(() => {
    //estados do concurso
    getContestStates(token, userId, navigate).then((response) => {
      console.log(response);
    });
    const states = [
      { id: "1", name: "Planning" },
      { id: "9", name: "OnGoing" },
      { id: "8", name: "Open" },
      { id: "10", name: "Concluded" },
    ];
    console.log(states);
    setContestStates(states);
  }, []);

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
                {contestStates.map((state) => (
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

export default ContestStateFilterAccordion;
