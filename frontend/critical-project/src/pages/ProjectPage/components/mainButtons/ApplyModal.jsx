import React from "react";
import Modal from "react-bootstrap/Modal";

function ApplyModal(props) {

    const [show, setShow] = useState(false);
    function handleShow(e) {
      e.stopPropagation();
      setShow(true);
    }
    const handleClose = () => {
      console.log("CLOSE MODAL");
      setShow(false);
    };

    return(
        <>
        <Modal
          contentClassName="modalBox"
          className="editSkillModal "
          show={show}
          size="lg"
          centered
          // onHide={handleClose}
        >
          <div className="editSkillModalTableTitle">EDIT PROJECT RESOURCES</div>
          <div className="modalCloseButtonX">
            <MdClose onClick={handleClose} />
          </div>
          <div className="addNewSkillDiv">
            <AddResourceForm />

            <div className="editResourceTableDiv">
              <table className="editSkillModalSuggestedTable">
                <tbody>
                  <tr>
                    <th colSpan={2}>NECESSARY RESOURCES</th>
                  </tr>
                  <EditProjectResourcesRow title="This is an important resource" />
                  <EditProjectResourcesRow title="And so is this" />
                  <EditProjectResourcesRow title="This is the most important resource of all" />
                  <EditProjectResourcesRow title="This resource could be useful" />
                </tbody>
              </table>
            </div>
          </div>
        </Modal>
      </>
    );
}

export default ApplyModal;