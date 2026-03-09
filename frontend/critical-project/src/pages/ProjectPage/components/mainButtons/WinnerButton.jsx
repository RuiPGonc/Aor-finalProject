import React, { useState } from "react";
import { FaTrophy } from "react-icons/fa";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";
import { useStore } from "../../../../stores/UserStore";
import Modal from "react-bootstrap/Modal";

function WinnerButton(props) {
  const locale = useStore((state) => state.language);

  const [showConfirmationModal, setShowConfirmationModal] = useState(false);

  function declareWinner() {
    console.log("WE HAVE A WINNER");
    props.onClick();
  }

  function handleConfirmationModal() {
    if (!showConfirmationModal){
      setShowConfirmationModal(true);
    } else {
      setShowConfirmationModal(false);
    }
    
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div className="winnerButtonDiv" onClick={handleConfirmationModal}>
        <table className="winnerButtonTable">
          <tbody>
            <tr>
              <td className="winnerButtonTitleCell">
                <FormattedMessage id="contest_declare-winner" />
              </td>
              <td className="winnerButtonIconCell">
                {" "}
                <FaTrophy />{" "}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {/* --- CONFIRM REFUSAL MODAL --- */}
      <div>
        <Modal
          contentClassName="modalBox"
          className="changeStateConfirmationModal"
          show={showConfirmationModal}
          size="lg"
          centered
          // onHide={handleClose}
        >
          <table className="changeStateConfirmationModalTable">
            <tbody>
              <tr>
                <td
                  colSpan={3}
                  className="changeStateConfirmationModalTitleCell"
                >
                  CONFIRMATION
                </td>
              </tr>
              <tr className="changeStateConfirmationModalTextCell">
                <td
                  colSpan={3}
                  className="changeStateConfirmationModalTextCell"
                >
                  <p>
                    Do you want to declare this project as the contest <b>WINNER</b>?
                  </p>
                </td>
              </tr>
              <tr>
                <td className="changeStateConfirmationModalButtonCell">
                  <input
                    type="button"
                    className="changeStateConfirmationModalCancelButton"
                    onClick={handleConfirmationModal}
                    value="No"
                  />
                </td>
                <td className="changeStateConfirmationModalSpaceCell"></td>
                <td>
                  <input
                    type="button"
                    className="changeStateConfirmationModalYesButton"
                    onClick={declareWinner}
                    value="Yes"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </Modal>
      </div>
    </IntlProvider>
  );
}

export default WinnerButton;
