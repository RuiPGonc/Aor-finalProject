import React from "react";
import Accordion from "react-bootstrap/Accordion";
import Checkbox from "@mui/material/Checkbox";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function WinnerFilterAccordion(props) {
  // const [checked, setChecked] = React.useState(true);
  const locale = useStore((state) => state.language);

  const handleSelect = (e) => {
    if (e.target.checked === true) {
      console.log("include winner in the search");
      props.filter_Winner(true);
    } else {
      console.log("exclude winner from the search");
      props.filter_Winner(false);
    }
  };

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div className="filterAccordionContainer">
        <Accordion alwaysOpen>
          <Accordion.Item eventKey="0">
            <div className="filterAccordionHeader">
              <Accordion.Header>
                <div> <FormattedMessage id="gen_winners" /> </div>
              </Accordion.Header>
            </div>
            <div className="filterAccordionBody">
              <Accordion.Body>
                <div className="checkboxFilter">
                  <FormControlLabel
                    control={
                      <Checkbox
                        id="1"
                        size="small"
                        value="winner"
                        onChange={handleSelect}
                        color="error"
                      />
                    }
                    label="Only winners"
                  />
                </div>
              </Accordion.Body>
            </div>
          </Accordion.Item>
        </Accordion>
      </div>
    </IntlProvider>
  );
}

export default WinnerFilterAccordion;
