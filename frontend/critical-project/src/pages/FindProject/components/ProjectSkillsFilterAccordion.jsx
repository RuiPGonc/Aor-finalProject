import React, { useState, useEffect } from "react";
import Accordion from "react-bootstrap/Accordion";
import Checkbox from "@mui/material/Checkbox";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useStore } from "../../../stores/UserStore";
import { useNavigate } from "react-router-dom";
import {
  getCategorySkills,
  getAllSkills,
} from "../../PersonalArea/actions/Skills";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectSkillsFilterAccordion(props) {
  // const [checked, setChecked] = React.useState(true);
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const[skillList,setSkillList]=useState([])
  const [search, setSearch] = useState("");


useEffect(()=>{
  getAllSkills(token, userId, navigate).then((response) => {

const result = response.map((obj) => ({
  skillName: obj.skillName,
  categoryname: obj.skillCategory.skillCategory,
}));
setSkillList(result)
console.log(result)
  })

},[])


  const handleSelect = (event) => {
    if (event.target.checked === true) {
     // console.log("include " + event.target.value + " in the search");
     console.log(event.target.value)
      props.addSkillSearch(event.target.value)
    } else {
      console.log("exclude " + event.target.value + " from the search");
      props.removeSkillSearch(event.target.value)
    }
  };

  const searchKeyword = () => {
    console.log("Search for keyword");
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
    console.log(event.target.value);
    console.log(filteredSkills);
  };
  const filteredSkills = skillList.filter((skill) => {
    const sugest_skills = `${skill.skillName || ""}`.toLowerCase();

    return sugest_skills.includes(search.toLowerCase());
  });



  return (
    <>    <ToastContainer />
    <div className="filterAccordionContainer">
      <Accordion alwaysOpen>
        <Accordion.Item eventKey="0">
          <div className="filterAccordionHeader">
            <Accordion.Header>
              <div> Skills </div>
            </Accordion.Header>
          </div>

          <div className="filterAccordionBody" >
            <Accordion.Body>
              <input
                className="filterSearchTextInput"
                type="text"
                placeholder="Search..."
                name="keyword"
                onChange={(event)=>handleSearch(event)}
              />
              {filteredSkills.map((skill) => (
                <div className="checkboxFilter" key={"SKL" + skill.id}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        id={skill.skillName
                        }
                        size="small"
                        value={skill.skillName}
                        onChange={handleSelect}
                        color="error"
                      />
                    }
                    label={skill.skillName
                    }
                  />
                </div>
              ))}
            </Accordion.Body>
          </div>
        </Accordion.Item>
      </Accordion>
    </div>
    </>

  );
}

export default ProjectSkillsFilterAccordion;
