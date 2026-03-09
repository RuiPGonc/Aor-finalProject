import React, { useState, useEffect } from "react";
import Accordion from "react-bootstrap/Accordion";
import Checkbox from "@mui/material/Checkbox";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import CustomCheckbox from "../../../components/CustomCheckbox";
import { useStore } from "../../../stores/UserStore";
import { useNavigate } from "react-router-dom";
import { getallInterests } from "../../PersonalArea/actions/addInterest";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectKeywordsFilterAccordion(props) {
  // const [checked, setChecked] = React.useState(true);
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const [keywordsList, setKeyWords] = useState([]);
  const [search, setSearch] = useState("");
  const locale = useStore((state) => state.language);

  const handleSelect = (event) => {
    if (event.target.checked === true) {
      console.log("include " + event.target.value + " in the search");
      props.addKeySearch(event.target.value);
    } else {
      console.log("exclude " + event.target.value + " from the search");
      props.removeKeySearch(event.target.value);
    }
  };

  const searchKeyword = () => {
    console.log("Search for keyword");
  };
  useEffect(() => {
    //estados do concurso
    getallInterests(token, userId, navigate).then((response) => {
      console.log(response);
      const words = response.map((obj) => {
        return obj.interest;
      });
      setKeyWords(words);
    });
  }, []);

  const handleSearch = (event) => {
    console.log(event);
    setSearch(event.target.value);
    console.log(search);
    console.log(filteredKeyWords);
  };
  const filteredKeyWords = keywordsList.filter((int) => {
    const word = `${int || ""}`.toLowerCase();

    return word.includes(search.toLowerCase());
  });

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />

      <div className="filterAccordionContainer">
        <Accordion alwaysOpen>
          <Accordion.Item eventKey="0">
            <div className="filterAccordionHeader">
              <Accordion.Header>
                <div> <FormattedMessage id="gen_keywords" /> </div>
              </Accordion.Header>
            </div>
            <div className="filterAccordionBody">
            
              <Accordion.Body>
                <input
                  className="filterSearchTextInput"
                  type="text"
                  placeholder="Search..."
                  name="keyword"
                  onChange={(event)=>handleSearch(event)}
                />
                {filteredKeyWords.map((keyword) => (
                  <div className="checkboxFilter" key={"KRD" + keyword}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          id="1"
                          size="small"
                          value={keyword}
                          onChange={handleSelect}
                          color="error"
                        />
                      }
                      label={keyword}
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

export default ProjectKeywordsFilterAccordion;
