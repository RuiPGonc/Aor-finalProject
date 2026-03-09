import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Modal from "react-bootstrap/Modal";

function Fetch_modal(props){



    return(
        <>
          <Modal
            contentClassName="modalBox"
            className="editSkillModal "
            show={true}
            text={"Hello"}
            size="lg"
            centered
            // onHide={handleClose}
          ></Modal>
          </>
    )
}
export default Fetch_modal