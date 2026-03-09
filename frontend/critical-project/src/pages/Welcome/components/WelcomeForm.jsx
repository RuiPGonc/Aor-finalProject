import React, { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";
import { getWorkPlaces, updateUserInfo } from "../actions/actions";
import { MdOutlineFace, MdClose } from "react-icons/md";
import { Tooltip } from "@mui/material";
// import ArrynAvatar from "../../../assets/avatars/Arryn.jpg";
// import BaratheonAvatar from "../../../assets/avatars/Baratheon.jpg";
// import GreyjoyAvatar from "../../../assets/avatars/Greyjoy.jpg";
// import LanisterAvatar from "../../../assets/avatars/Lanister.jpg";
// import MartellAvatar from "../../../assets/avatars/Martell.jpg";
// import StarkAvatar from "../../../assets/avatars/Stark.jpg";
// import TargaryonAvatar from "../../../assets/avatars/Targaryon.jpg";
// import TullyAvatar from "../../../assets/avatars/Tully.jpg";
// import TyrellAvatar from "../../../assets/avatars/Tyrell.jpg";
import Modal from "react-bootstrap/Modal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function WelcomeForm() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const [workPlaces, setWorkPlaces] = useState([]);
  const [selectedWorkplace, setSelectedWorkplace] = useState("workplace *");
  const [inputs, setInputs] = useState({
    firstName: "",
    lastName: "",
    nickname: "",
    workPlace: "",
    biography: "",
    photoUrl: "",
  });
  const ArrynAvatar = "https://i.postimg.cc/15Y5TtQc/Arryn.jpg";
  const BaratheonAvatar = "https://i.postimg.cc/7hvVPD05/Baratheon.jpg";
  const GreyjoyAvatar = "https://i.postimg.cc/vHyrPGym/Greyjoy.jpg";
  const LanisterAvatar = "https://i.postimg.cc/431yxRMW/Lanister.jpg";
  const MartellAvatar = "https://i.postimg.cc/HnL14f6s/Martell.jpg";
  const StarkAvatar = "https://i.postimg.cc/6Q7k3ryT/Stark.jpg";
  const TargaryonAvatar = "https://i.postimg.cc/pVDJvmXv/Targaryon.jpg";
  const TullyAvatar = "https://i.postimg.cc/3R9pyvy0/Tully.jpg";
  const TyrellAvatar = "https://i.postimg.cc/d1XsSspS/Tyrell.jpg";

  useEffect(() => {
    if (!userId) {
      navigate("/", { replace: true });
    } else {
      getWorkPlaces(token, userId, navigate).then((response) => {
        setWorkPlaces(response);
        console.log(response);
      });
    }
  }, []);

  // hide/show do modal
  function handleShow() {
    setShow(true);
  }
  const handleClose = () => {
    setShow(false);
  };

  const handleWorkplaceChange = (event) => {
    setSelectedWorkplace(event.target.value);
    handleChange(event);
  };

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const goToLogin = () => {
    navigate("/", { replace: true });
  };

  const setAvatar = (avatarUrl) => {
    console.log(avatarUrl);
    document.getElementById("photoUrlInput").value = avatarUrl;
    setShow(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validInputs = await checkInputs();
    try {
      if (validInputs) {
        inputs.photoUrl = document.getElementById("photoUrlInput").value;
        // console.log(inputs);
        updateUserInfo(token, userId, inputs, navigate).then((response) => {
          if (response.status === 200) {
            console.log(response.status);
            navigate("/home");
          }
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  function checkInputs() {
    return new Promise((resolve, reject) => {
      const firstName = inputs.firstName;
      const lastName = inputs.lastName;
      const workPlace = inputs.workPlace;
      if (firstName === "" || lastName === "" || workPlace === "") {
        toast.error(
          "There is mandatory information missing! Please complete the form."
        );
        resolve(false);
      } else {
        resolve(true);
      }
    });
  }

  return (
    <>
      <ToastContainer />
      <div className="signinForm">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="first name *"
            className="shortInputLeft"
            name="firstName"
            onChange={handleChange}
            required
          ></input>
          <input
            type="text"
            placeholder="last name *"
            className="shortInputRight"
            name="lastName"
            onChange={handleChange}
            required
          ></input>
          <input
            type="text"
            placeholder="nickname"
            className="shortInputLeft"
            name="nickname"
            onChange={handleChange}
          ></input>
          <Form.Select
            className="welcomeSelectWorkplace"
            name="workPlace"
            value={selectedWorkplace}
            onChange={handleWorkplaceChange}
          >
            <option disabled selected>
              workplace *
            </option>
            {workPlaces.map((place) => (
              <option value={place.local}>{place.local}</option>
            ))}
          </Form.Select>
          <table className="welcomeSelectPhotoUrlTable">
            <tbody>
              <tr>
                <td className="photoUrlInputCell">
                  <input
                    id="photoUrlInput"
                    type="text"
                    placeholder="photo url"
                    className="photoUrlInput"
                    name="photoUrl"
                    onChange={handleChange}
                  ></input>
                </td>
                <td className="photoUrlIconCell">
                  <Tooltip title="choose avatar">
                    <div onClick={handleShow}>
                      <MdOutlineFace />
                    </div>
                  </Tooltip>
                </td>
              </tr>
            </tbody>
          </table>

          <textarea
            className="welcomeBioInput"
            placeholder="short bio"
            name="biography"
            onChange={handleChange}
          ></textarea>

          <button onClick={goToLogin} className="welcomeLogoutButton">
            Logout
          </button>
          <button type="submit" className="welcomeSaveButton">
            Save
          </button>
        </form>
      </div>
      {/* --- MODAL --- */}
      <div>
        <Modal
          contentClassName="modalBox"
          className="editSkillModal "
          show={show}
          size="lg"
          centered
        >
          <div className="editSkillModalTableTitle">CHOOSE AN AVATAR</div>
          <div className="modalCloseButtonX">
            <MdClose onClick={handleClose} />
          </div>
          <div>
            <table className="avatarsTable">
              <tbody>
                <tr>
                  <td className="avatarsTableTopRowCell">
                    <img
                      src={ArrynAvatar}
                      className="avatar"
                      alt="avatar"
                      onClick={() => setAvatar(ArrynAvatar)}
                    />
                  </td>
                  <td className="avatarsTableTopRowCell">
                    <img
                      src={BaratheonAvatar}
                      className="avatar"
                      alt="avatar"
                      onClick={() => setAvatar(BaratheonAvatar)}
                    />
                  </td>
                  <td className="avatarsTableTopRowCell">
                    <img
                      src={GreyjoyAvatar}
                      className="avatar"
                      alt="avatar"
                      onClick={() => setAvatar(GreyjoyAvatar)}
                    />
                  </td>
                </tr>
                <tr>
                  <td>
                    <img
                      src={LanisterAvatar}
                      className="avatar"
                      alt="avatar"
                      onClick={() => setAvatar(LanisterAvatar)}
                    />
                  </td>
                  <td>
                    <img
                      src={MartellAvatar}
                      className="avatar"
                      alt="avatar"
                      onClick={() => setAvatar(MartellAvatar)}
                    />
                  </td>
                  <td>
                    <img
                      src={StarkAvatar}
                      className="avatar"
                      alt="avatar"
                      onClick={() => setAvatar(StarkAvatar)}
                    />
                  </td>
                </tr>
                <tr>
                  <td className="avatarsTableBottomRowCell">
                    <img
                      src={TargaryonAvatar}
                      className="avatar"
                      alt="avatar"
                      onClick={() => setAvatar(TargaryonAvatar)}
                    />
                  </td>
                  <td className="avatarsTableBottomRowCell">
                    <img
                      src={TullyAvatar}
                      className="avatar"
                      alt="avatar"
                      onClick={() => setAvatar(TullyAvatar)}
                    />
                  </td>
                  <td className="avatarsTableBottomRowCell">
                    <img
                      src={TyrellAvatar}
                      className="avatar"
                      alt="avatar"
                      onClick={() => setAvatar(TyrellAvatar)}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal>
      </div>
    </>
  );
}

export default WelcomeForm;
