import React, { useEffect, useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function ContestTitleFilterAccordion(props) {
  // const [checked, setChecked] = React.useState(true);
  const [search, setSearch] = useState();
  const locale = useStore((state) => state.language);

  const handleSearch = (event) => {
    setSearch(event.target.value);
    props.newSearch(event.target.value);
  };

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div className="filterAccordionContainer">
        <Accordion defaultActiveKey="0">
          <Accordion.Item eventKey="0">
            <div className="filterAccordionHeader">
              <Accordion.Header>
                <div> <FormattedMessage id="gen_title" /> </div>
              </Accordion.Header>
            </div>
            <div className="filterAccordionBody">
              <Accordion.Body>
                <div className="checkboxFilter">
                  <input
                    className="filterSearchTextInput"
                    type="text"
                    placeholder="Search..."
                    name="keyword"
                    onChange={(event) => handleSearch(event)}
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

export default ContestTitleFilterAccordion;
