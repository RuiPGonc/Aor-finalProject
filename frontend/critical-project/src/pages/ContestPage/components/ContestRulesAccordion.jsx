import React, { useState, useRef, useEffect } from "react";

import { useParams, useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";
import { render } from "react-dom";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";

import Accordion from "react-bootstrap/Accordion";
import { MdOutlineEdit } from "react-icons/md";
import { Tooltip } from "@mui/material";
import Modal from "react-bootstrap/Modal";
import { Editor } from "@tinymce/tinymce-react";
import { BsFilePdf } from "react-icons/bs";
import { editContestDetais_Rules } from "../actions/actions";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";
import Html from "react-pdf-html";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ContestRulesAccordion({
  rules,
  reload_father,
  contestId,
  contestTitle,
  state,
}) {
  const [show, setShow] = useState(false);
  const [inputs, setInputs] = useState({});
  const [initialValue, setInitialValue] = useState(undefined);
  const locale = useStore((state) => state.language);

  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };


  // rich text editor

  const editorRef = useRef(null);
  const log = () => {
    if (editorRef.current) {
      console.log(editorRef.current.getContent());
      setShow(false);
    }
  };

  function handleShow(e) {
    e.stopPropagation();
    setShow(true);
  }

  const handleClose = () => {
    console.log("CLOSE MODAL");
    setShow(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    let rules_toFetch = editorRef.current.getContent();
    if (typeof rules_toFetch == "undefined" || rules_toFetch === "") {
      rules_toFetch = rules;
    }

    console.log(rules_toFetch);
    const objet_toFetch = {
      rules: rules_toFetch,
    };
    editContestDetais_Rules(
      token,
      userId,
      contestId,
      objet_toFetch,
      false,
      navigate
    );
    setInputs("");
    reload_father();
    setShow(false);
  };

  const HTML_TEXT = () => <div dangerouslySetInnerHTML={{ __html: rules }} />;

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
    },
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

  function showEditIcon(contestState) {
    if (contestState === "Planning") {
      return (
        <Tooltip title="edit contest rules">
          <div>
            <MdOutlineEdit onClick={handleShow} />
          </div>
        </Tooltip>
      );
    }
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />

      <div>
        <div className="accordionContainer">
          <Accordion alwaysOpen>
            <Accordion.Item eventKey="0">
              <Accordion.Header>
                <table className="accordionHeaderTable">
                  <tbody>
                    <tr>
                      <td className="accordionHeaderTitleCell"><FormattedMessage id="gen_rules" /></td>
                      <td className="accordionHeaderIconCell">
                        {showEditIcon(state)}
                      </td>
                      <td className="accordionHeaderIconCell">
                        <PDFDownloadLink
                          document={<MyDocument />}
                          fileName="Contest Rules"
                        >
                          <Tooltip title="download pdf">
                            <div>
                              <BsFilePdf />
                            </div>
                          </Tooltip>
                        </PDFDownloadLink>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </Accordion.Header>
              <Accordion.Body>
                <HTML_TEXT />
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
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
            <form onSubmit={handleSubmit}>
              <table className="editProfileModalTable">
                <tbody>
                  <tr>
                    <td
                      colSpan={3}
                      className="editProfileModalTableLeftColumn editProfileModalTableTitleCell"
                    >
                      <FormattedMessage id="contest_edit-rules" />
                    </td>
                  </tr>
                  <tr className="editProfileModalTableEmptyRow">
                    <td colSpan={3}></td>
                  </tr>
                  <tr>
                    <td className="richTextCell" colSpan={3}>
                      {/* <textarea
                      className="editContestRulesModal"
                      type="text"
                      placeholder=". . ."
                      name="description"
                      onChange={handleChange}
                    /> */}
                      <>
                        <Editor
                          apiKey="cxaxp9vtppmny2qy1l6i46v747gj77b8tssr5eh9ckx9fuze"
                          onInit={(evt, editor) => (editorRef.current = editor)}
                          initialValue={rules ? rules : "Enter rules here..."}
                          init={{
                            height: 500,
                            menubar: false,
                            resize: false,
                            branding: false,
                            plugins: [
                              "advlist",
                              "autolink",
                              "lists",
                              "link",
                              "image",
                              "charmap",
                              "preview",
                              "anchor",
                              "searchreplace",
                              "visualblocks",
                              "code",
                              "fullscreen",
                              "insertdatetime",
                              "media",
                              "table",
                              "code",
                              "help",
                              "wordcount",
                            ],
                            toolbar:
                              "undo redo | blocks | " +
                              "bold italic forecolor | alignleft aligncenter " +
                              "alignright alignjustify | bullist numlist outdent indent | " +
                              "removeformat | help",
                            content_style:
                              "body { font-family:Be Vietnam Pro, sans-serif; font-size:14px }",
                          }}
                        />
                        {/* <button onClick={log}>Log editor content</button> */}
                      </>
                    </td>
                  </tr>
                  <tr>
                    <td className="editProfileModalTableLeftColumn">
                      <input
                        type="button"
                        className="editProfileModalTableCancelButton"
                        onClick={handleClose}
                        value="Cancel"
                      />
                    </td>
                    <td></td>
                    <td className="editProfileModalTableRightColumn">
                      <button
                        type="submit"
                        className="editProfileModalTableSaveButton"
                        onClick={log}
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
      </div>
    </IntlProvider>
  );
}

export default ContestRulesAccordion;
