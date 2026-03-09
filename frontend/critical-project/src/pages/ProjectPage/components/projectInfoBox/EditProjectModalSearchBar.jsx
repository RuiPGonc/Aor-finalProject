import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";

import { AiOutlinePlus } from "react-icons/ai";
import { Tooltip } from "@mui/material";
import { inviteUser } from "../../actions/inviteUser";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function EditProjectModalSearchBar({ members, projectId, reload_father }) {
  const [userId_invite, setUserId] = useState();
  const [search, setSearch] = useState("");
  const locale = useStore((state) => state.language);

  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [suggestedUsers, setsuggestedUsers] = useState([]);
  const [inputValue, setInputValue] = useState();

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    console.log(members);
    setsuggestedUsers(members);
  }, []);

  const [open, setOpen] = React.useState(false);
  //** mostra a lista de utilizadores a pesquisar*/
  const handleOpen = () => {
    setOpen(!open);
  };

  function invite_user() {
    console.log(userId_invite);
    inviteUser(token, userId, projectId, userId_invite, navigate).then(
      (response) => {
        console.log(response);
        if (typeof response !== "undefined" && response.status === 200) {
          toast.info("Invitation sent", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          reload_father();
          setSearch("");
          setInputValue("");
        } else {
          setSearch("");
          setInputValue("");
        }
      }
    );
  }

  //* seleciona utiliador pesquisado */
  const selectUser = (user) => {
    document.getElementById("editProjectModalSearchInput").value =
      user.firstName + " " + user.lastName + " (" + user.nickname + ")";

    setInputValue(
      user.firstName + " " + user.lastName + " (" + user.nickname + ")"
    );
    
    setSearch(
      user.firstName + " " + user.lastName + " (" + user.nickname + ")" )
    setOpen(!open);
    setUserId(user.userId);
    console.log(user.userId);
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  const filteredUsers = suggestedUsers.filter((user) => {
    const fullName = `${user.firstName || ""} ${
      user.lastName || ""
    }`.toLowerCase();
    const nickname = user.nickname || "";

    return (
      fullName.includes(search.toLowerCase()) ||
      nickname.includes(search.toLowerCase())
    );
  });

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />
      <tr>
        <td colSpan={3}>
          <div className="editProjectModalSearchContainer">
            <table className="editProjectModalSearchBox">
              <tbody>
                <tr>
                  <td className="editProjectModalSearchInputCell">
                    <input
                      id="editProjectModalSearchInput"
                      className="editProjectModalSearchInput"
                      type="text"
                      placeholder="Search user to invite..."
                      name="searchedUser"
                      onFocus={handleOpen}
                      onChange={handleSearch}
                      value={inputValue ? search : ""}
                    />
                  </td>
                  <td className="editProjectModalSearchIconCell">
                    <Tooltip title="invite user">
                      <div>
                        <AiOutlinePlus onClick={invite_user} />
                      </div>
                    </Tooltip>
                  </td>
                </tr>
              </tbody>
            </table>
            {open ? (
              <div className="searchedUserDiv">
                <table className="searchedUserBox">
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr
                        key={user.id}
                        id={user.id}
                        className="searchedUserRow"
                        onClick={() => selectUser(user)}
                      >
                        <td className="searchedUserTitleCell">
                          {" "}
                          <FormattedMessage id="gen_name" />{" "}
                        </td>
                        <td className="searchedUserContentCell">
                          {user.firstName} {user.lastName}
                        </td>
                        <td className="searchedUserTitleCell">
                          {" "}
                          <FormattedMessage id="gen_nick" />{" "}
                        </td>
                        <td className="searchedUserContentCell">
                          {user.nickname}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>
        </td>
      </tr>
    </IntlProvider>
  );
}

export default EditProjectModalSearchBar;
