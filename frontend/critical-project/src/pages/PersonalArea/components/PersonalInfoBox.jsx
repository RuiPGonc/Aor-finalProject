import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

import { MdOutlineEdit, MdOutlineFace, MdClose } from "react-icons/md";
import Tooltip from "@mui/material/Tooltip";
import Modal from "react-bootstrap/Modal";
import BootstrapSwitchButton from "bootstrap-switch-button-react";
import Form from "react-bootstrap/Form";
import { getWorkPlaces } from "../../Welcome/actions/actions";
import { checkPasswordStrength } from "../../Registration/actions/checkPasswordStrength";
import { updateUserInfo } from "../../Welcome/actions/actions";
import ProfileImage from "../../../assets/profileImage.png";
import { updatePassword } from "../actions/changePassword";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import Comunication_userInfo from "../../../components/Intermed_Header"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function PersonalInfoBox(props) {
  const token = useStore((state) => state.token);
  const userId = useStore((state) => state.userId);
  const contestManager = useStore((state) => state.contestManager);
  const [show, setShow] = useState(false);
  const [showAvatars, setShowAvatars] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const navigate = useNavigate();
  const [workPlaces, setWorkPlaces] = useState([]);
  const [selectedWorkplace, setSelectedWorkplace] = useState();
  const [password, setPassword] = useState({});
  const [inputs, setInputs] = useState([]);
  const locale = useStore((state) => state.language);

  const [firstName, setFirstName] = useState();
  const [lastName, setLastName] = useState();
  const [photo, setPhoto] = useState();
  const [bio, setBio] = useState();
  const [nickname, setNickname] = useState();

  const [visibility, setVisibility] = useState();
  const [reload, setReload] = useState([]);

  const[updateHeader,setUpdateHeader]=useState(false)

  // AVATARS URL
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
      });
    }
    if (props.visibility) {
      setVisibility(true);
    } else {
      setVisibility(false);
    }

    if (parseInt(props.page_userId, 10) !== userId) {
      document.getElementById("edit_btn_profile").style.display = "none";
    }
    setReload(false);
  }, [props, reload]);

  const handlelastName = (event) => {
    const value = event.target.value;
    setLastName(value);
  };
  const handlefirstName = (event) => {
    const value = event.target.value;
    setFirstName(value);
  };
  const handlePhoto = (event) => {
    const value = event.target.value;
    setPhoto(value);
  };
  const handleWorkplaceChange = (event) => {
    const value = event.target.value;
    setSelectedWorkplace(value);
  };
  const handleBio = (event) => {
    const value = event.target.value;
    setBio(value);
  };
  const handlenickname = (event) => {
    const value = event.target.value;
    setNickname(value);
  };

  const handlePassword = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setPassword((values) => ({ ...values, [name]: value }));
  };


  const handleToggle = () => {
    console.log(visibility);

    if (visibility) {
      setVisibility(false);
    } else {
      setVisibility(true);
    }
  };

  const handleShow = () => setShow(true);
  const handleShowAvatars = () => setShowAvatars(true);
  const handleClose = () => {
    setShow(false);
  };
  const handleCloseAvatars = () => {
    setShowAvatars(false);
  };

  const setAvatar = (avatarUrl) => {
    console.log(avatarUrl);
    document.getElementById("photoUrlInput").value = avatarUrl;
    setPhoto(avatarUrl);
    setShowAvatars(false);
    
  };

  function manageVisibilityButtonStyle(visible) {
    if (visible) {
      return({borderColor:"#C01722", color:"#C01722"});
    } else {
      return({borderColor:"darkolivegreen", color:"darkolivegreen"});
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const info = info_to_fetch();

    // console.log(password);

    if (Object.keys(password).length !== 0) {
      if (checkPasswordStrength(password)) {
        updateUserInfo(token, userId, inputs, navigate);

        const pass = { password: password.password };
        updatePassword(token, userId, pass, navigate);
        setInputs("");
        handleClose();
        props.onModalClose();
      } else {
        console.log("error");
      }
    } else {
      updateUserInfo(token, userId, info, navigate);
      setInputs("");
      handleClose();
      props.onModalClose();
      setUpdateHeader(true)
    }
    setReload(true);
  };

  function info_to_fetch() {
    let newProfilInfo = {
      firstName: firstName,
      lastName: lastName,
      biography: bio,
      nickname: nickname,
      profile_visibility: visibility,
      workPlace: selectedWorkplace,
      photoUrl: photo,
    };
    if (typeof newProfilInfo.firstName === "undefined") {
      newProfilInfo.firstName = props.name;
    }
    if (typeof newProfilInfo.lastName === "undefined") {
      newProfilInfo.lastName = props.surname;
    }
    if (typeof newProfilInfo.biography === "undefined") {
      newProfilInfo.biography = props.bio;
    }
    if (typeof newProfilInfo.nickname === "undefined") {
      newProfilInfo.nickname = props.nickname;
    }
    if (typeof newProfilInfo.photoUrl === "undefined") {
      newProfilInfo.photoUrl = props.photo;
    }
    if (typeof newProfilInfo.profile_visibility === "undefined") {
      if (props.visibility) {
        newProfilInfo.profile_visibility = true;
      } else {
        newProfilInfo.profile_visibility = false;
      }
    }
    if (typeof newProfilInfo.workPlace === "undefined") {
      newProfilInfo.workPlace = props.workplace;
    }
    return newProfilInfo;
  }

  return (
    <><ToastContainer />
    <IntlProvider locale={locale} messages={languages[locale]}>
    {updateHeader &&   <Comunication_userInfo updateInfo={true}/>}
    <div>
      <div className="leftPersonalInfoBox">
        <table className="personalPageUserInfoTable">
          <tbody>
            <tr>
              <td className="personalPageUserInfoTablePictureCell" rowSpan={4}>
                <img
                  src={props.photo}
                  onError={(e) => {
                    e.target.src = ProfileImage;
                  }}
                  className="personalPageProfilePicture"
                  alt="ProfilePicture"
                />
              </td>
              <td className="personalPageUserInfoTableNameCell">
                {props.name} {props.surname}
              </td>
              <td
                id="edit_btn_profile"
                className="personalPageUserInfoTableIconCell"
              >
                <Tooltip title={<FormattedMessage id="personal_page-edit-profile" />}>
                  <div>
                    <MdOutlineEdit onClick={handleShow} />
                  </div>
                </Tooltip>
              </td>
            </tr>
            <tr>
              <td
                colSpan={2}
                className="personalPageUserInfoTableVisibilityCell"
              >
                {visibility ? <FormattedMessage id="personal_page-public" /> : <FormattedMessage id="personal_page-private" />}
              </td>
            </tr>
            <tr>
              <td colSpan={2} className="personalPageUserInfoTableNicknameCell">
                {props.nickname}
              </td>
            </tr>
            <tr>
              <td
                colSpan={2}
                className="personalPageUserInfoTableWorkplaceCell"
              >
                {props.workplace}
              </td>
            </tr>
          </tbody>
        </table>
        <table className="personalPageUserBioTable">
          <tbody>
            <tr>
              <td className="personalPageUserBioTableTitleCell">BIO</td>
            </tr>
            <tr className="personalPageUserBioTableTextRow">
              <td className="personalPageUserBioTableTextCell">
                <p>{props.bio}</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div>
        <Modal
          contentClassName="modalBox"
          className="editProfileModal"
          show={show}
          size="xl"
          centered
          // onHide={handleClose}
        >
          <form onSubmit={handleSubmit}>
            <table className="editProfileModalTable">
              <tbody>
                <tr>
                  <td className="editProfileModalTableLeftColumn editProfileModalTableTitleCell">
                  <FormattedMessage id="personal_page-edit-profile-caps" />
                  </td>
                  <td></td>
                  <td className="editProfileModalTableRightColumn editProfileModalSwitchCell">
                    <button type="button" className="visibilityButton" style={manageVisibilityButtonStyle(visibility)} onClick={() => handleToggle()}> {visibility?<FormattedMessage id="personal_page-go-private" />:<FormattedMessage id="personal_page-go-public" />} </button> 
                  </td>
                </tr>
                <tr className="editProfileModalTableEmptyRow">
                  <td colSpan={3}></td>
                </tr>
                <tr>
                  <td>
                    <input
                      className="editProfileModalTableHalfSizedInput"
                      type="text"
                      placeholder="First Name*"
                      defaultValue={props.name}
                      //value={inputs.firstName}
                      name="firstName"
                      onChange={handlefirstName}
                      required
                    />
                  </td>
                  <td></td>
                  <td>
                    <input
                      className="editProfileModalTableHalfSizedInput"
                      type="text"
                      placeholder="Last Name*"
                      name="lastName"
                      defaultValue={props.surname}
                      onChange={handlelastName}
                      required
                    />
                  </td>
                </tr>
                <tr>
                  <td>
                    <input
                      className="editProfileModalTableHalfSizedInput"
                      type="text"
                      placeholder="Nickname"
                      name="nickname"
                      defaultValue={props.nickname || ""}
                      onChange={handlenickname}
                    />
                  </td>
                  <td></td>
                  <td>
                    {" "}
                    <Form.Select
                      className="editProfileModalTableSelectWorkplace"
                      name="workplace"
                      defaultValue={props.workplace}
                      onChange={handleWorkplaceChange}
                    >
                      <option disabled>workplace *</option>
                      {workPlaces.map((place) => (
                        <option value={place.local}>{place.local}</option>
                      ))}
                    </Form.Select>
                  </td>
                </tr>
                <tr>
                  <td colSpan={3}>
                    <table className="editProfilePhotoUrlTable">
                      <tbody>
                        <tr>
                          <td className="editProfilePhotoUrlInputCell">
                            <input
                              id="photoUrlInput"
                              type="text"
                              placeholder="Photo URL"
                              className="photoUrlInput"
                              name="photoUrl"
                              defaultValue={props.photo || ""}
                              onChange={handlePhoto}
                            ></input>
                          </td>
                          <td className="editProfilePhotoUrlIconCell">
                            <Tooltip title="choose avatar">
                              <div onClick={handleShowAvatars}>
                                <MdOutlineFace />
                              </div>
                            </Tooltip>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td colSpan={3}>
                    <textarea
                      className="editProfileModalTableTextBox"
                      type="text"
                      placeholder="Biography"
                      name="biography"
                      defaultValue={props.bio || ""}
                      onChange={handleBio}
                    />
                  </td>
                </tr>
                <tr>
                  <td>
                    <input
                      className="editProfileModalTableHalfSizedInput"
                      type="password"
                      placeholder="New password"
                      name="password"
                      onChange={handlePassword}
                    />
                  </td>
                  <td></td>
                  <td>
                    <input
                      className="editProfileModalTableHalfSizedInput"
                      type="password"
                      placeholder="Confirm password"
                      name="passwordConfirmation"
                      onChange={handlePassword}
                    />
                  </td>
                </tr>
                <tr className="editProfileModalTableEmptyRow">
                  <td colSpan={3}></td>
                </tr>
                <tr>
                  <td>
                    <button
                      className="editProfileModalTableCancelButton"
                      onClick={handleClose}
                    ><FormattedMessage id="gen_close" /></button>
                  </td>
                  <td></td>
                  <td>
                    <button
                      type="submit"
                      className="editProfileModalTableSaveButton"
                    >
                      <FormattedMessage id="gen_save" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </form>
        </Modal>
      </div>
      {/* --- MODAL --- */}
      <div>
        <Modal
          contentClassName="modalBox"
          className="editSkillModal "
          show={showAvatars}
          size="lg"
          centered
        >
          <div className="editSkillModalTableTitle">CHOOSE AN AVATAR</div>
          <div className="modalCloseButtonX">
            <MdClose onClick={handleCloseAvatars} />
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
    </div>
    </IntlProvider>
    </>
  );
}

export default PersonalInfoBox;
