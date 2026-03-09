import React, { useState, useRef } from "react";
import { MdClose } from "react-icons/md";
import { Tooltip } from "@mui/material";
import Modal from "react-bootstrap/Modal";
import { BsFileText } from "react-icons/bs";
import CriticalLogo from "../../../assets/logo-square-small.png";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";
// import jsPDF from 'jspdf';
import {
  Page,
  Font,
  Text,
  View,
  Document,
  StyleSheet,
  PDFDownloadLink,
  Image,
} from "@react-pdf/renderer";
import Html from "react-pdf-html";

function ContestRulesBox({ rules }) {
  const locale = useStore((state) => state.language);
  const [show, setShow] = useState(false);
  function handleShow(e) {
    e.stopPropagation();
    setShow(true);
  }

  const handleClose = () => {
    console.log("CLOSE MODAL");
    setShow(false);
  };

  // Font.register({
  //   family: "Roboto",
  //   src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf",
  // });

  // Create styles for PDF page frame
  const styles = StyleSheet.create({
    page: {
      paddingTop: 35,
      paddingBottom: 35,
      paddingLeft: 35,
      paddingRight: 50,
      fontFamily: "Helvetica",
    },
    headerTable: {
      display: "table",
      width: "auto",
      borderStyle: "none",
      backgroundColor: "#F2F2F2",
      padding: 5,
    },
    headerTableColLeft: {
      borderStyle: "none",
    },
    headerTableColRight: {
      width: "10%",
      borderStyle: "none",
    },
    headerTableCellLeft: {
      textAlign: "left",
      margin: 0,
      marginLeft: 15,
      marginBottom: 10,
      marginTop: 10,
      fontSize: 10,
      color: "#C01722",
      fontFamily: "Helvetica-Bold",
    },
    headerTableCellRight: {
      textAlign: "right",
      margin: 0,
      marginRight: 15,
      marginBottom: 10,
      marginTop: 10,
      fontSize: 14,
    },
    image: {
      marginLeft: 20,
    },
    footer: {
      position: "absolute",
      fontSize: 10,
      bottom: 30,
      left: 0,
      right: 0,
      textAlign: "center",
      color: "#D9D9D9",
      fontFamily: "Helvetica",
    }
  });

  // Create Document Component
  const MyDocument = () => (
    <Document>
      <Page size="A4" style={styles.page} encoding="UTF-8">
        {/* ----------------- CABEÇALHO ----------------- */}
        <View style={styles.headerTable}>
          <View style={styles.tableRow}>
            <View style={styles.headerTableColLeft}>
              <Text style={styles.headerTableCellLeft}>
                CRITICAL SOFTWARE | Innovation Lab Management - CONTEST RULES
              </Text>
            </View>
          </View>
        </View>
        <Html>{rules}</Html>
        <Text style={styles.footer}>| AoR 2023 | All rights reserved |</Text>
      </Page>
    </Document>
  );

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
    <div>
      <div className="personalPageProficiencyBox">
        <table className="accordionHeaderTable">
          <tbody>
            <tr>
              <td className="accordionHeaderTitleCell"><FormattedMessage id="gen_rules" /></td>
              <td className="accordionHeaderIconCell">
                <Tooltip title="consult rules">
                  <div className="consultRulesIcon">
                    <BsFileText onClick={handleShow} />
                  </div>
                </Tooltip>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {/* --- MODAL --- */}
      <div>
        <Modal
          contentClassName="modalBox"
          className="editProfileModal"
          show={show}
          size="xl"
          centered
        >
          <table className="editProfileModalTable">
            <tbody>
              <tr>
                <td
                  colSpan={3}
                  className="editProfileModalTableLeftColumn editProfileModalTableTitleCell"
                >
                  <FormattedMessage id="contest_rules" />
                </td>
              </tr>
              <tr className="editProfileModalTableEmptyRow">
                <td colSpan={3}></td>
              </tr>
              <tr>
                <td className="richTextCell" colSpan={3}>
                  <div
                    // ref = {contestRules}
                    className="editContestRulesModal"
                    type="text"
                    placeholder=". . ."
                    name="description"
                    disabled
                    dangerouslySetInnerHTML={{ __html: rules }}
                  />
                </td>
              </tr>
              <tr>
                <td className="editProfileModalTableLeftColumn">
                  <input
                    type="button"
                    className="editProfileModalTableCancelButton"
                    onClick={handleClose}
                    value="Close"
                  />
                </td>
                <td></td>
                <td className="editProfileModalTableRightColumn">
                  <PDFDownloadLink
                    document={<MyDocument />}
                    fileName="Contest Rules"
                  >
                    {({ loading }) =>
                      loading ? (
                        <input
                          type="button"
                          className="editProfileModalTableSaveButton"
                          value="Loading document"
                        />
                      ) : (
                        <input
                          type="button"
                          className="editProfileModalTableSaveButton"
                          value="Download PDF"
                        />
                      )
                    }
                  </PDFDownloadLink>
                </td>
              </tr>
            </tbody>
          </table>
        </Modal>
      </div>
    </div>
    </IntlProvider>
  );
}

export default ContestRulesBox;
