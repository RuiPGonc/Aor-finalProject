import React, { useState,useEffect } from "react";
import { addIncident } from "../actions/actions";

function AddIncidentForm(props) {
    const [newIncident, setNewIncident] = useState({});
    const [reload, setReload] = useState();

    const handleChange = (event) => {
      const name = event.target.name;
      const value = event.target.value;
      setNewIncident((values) => ({ ...values, [name]: value }));
    };

    useEffect(() => {
      setReload(false)
      setNewIncident("")
    },[reload])

    // envia mensagem do formulário
    const handleSubmit = (event) => {
      event.preventDefault();
      props.onClick(newIncident);
      setNewIncident("")
      setReload(true)
    };

  return (
    <form onSubmit={handleSubmit}>
      <table className="newMessageInputTable">
        <tbody>
          <tr>
            <td className="newLogInputCell">
              <textarea
                type="text"
                name="incidentText"
                className="newLogInput"
                placeholder="Register new incident..."
                onChange={handleChange}
                value={newIncident?newIncident.incidentText:""}
              />
            </td>
            <td className="newMessageButtonCell">
              <input type="submit" className="newMessageButton" value="enter" />
            </td>
          </tr>
        </tbody>
      </table>
    </form>
  );
}

export default AddIncidentForm;
