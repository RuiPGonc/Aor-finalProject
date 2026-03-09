import React from "react";
import {
  Page,
  Text,
  Image,
  Document,
  StyleSheet,
  Font,
  View,
} from "@react-pdf/renderer";
import CriticalLogo from "../../../assets/logo-square-small.png";

// Font.register({
//     family: "Roboto",
//     src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf",
//   });

const styles = StyleSheet.create({
  body: {
    paddingTop: 35,
    paddingBottom: 35,
    paddingHorizontal: 35,
  },
  section: {
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    borderBottomColor: "black",
    paddingTop: 20,
    paddingBottom: 20,
  },
  firstSection: {
    borderTopStyle: "solid",
    borderTopWidth: 1,
    borderTopColor: "black",
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    borderBottomColor: "black",
    paddingTop: 20,
    paddingBottom: 20,
  },
  headerTable: {
    display: "table",
    width: "auto",
    borderStyle: "none",
    backgroundColor: "#F2F2F2",
    padding: 5,
  },
  headerTableColLeft: {
    width: "90%",
    borderStyle: "none",
  },
  headerTableColRight: {
    width: "10%",
    borderStyle: "none",
  },
  datesTable: {
    display: "table",
    width: "auto",
    borderStyle: "none",
    marginTop: 5,
  },
  datesTableCol: {
    width: "25%",
    borderStyle: "none",
  },
  projStatsLabelTableCol: {
    width: "70%",
    borderStyle: "none",
  },
  projStatsLabelValueCol: {
    width: "30%",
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
  datesTableLabelCell: {
    textAlign: "left",
    margin: 0,
    fontSize: 16,
    fontWeight: "normal",
    color: "#404040",
    fontFamily: "Helvetica",
  },
  datesTableContentCell: {
    textAlign: "left",
    margin: 0,
    fontSize: 14,
    fontWeight: "normal",
    color: "#A6A6A6",
    fontFamily: "Helvetica",
  },
  title: {
    fontSize: 24,
    marginBottom: 5,
    fontWeight: "bold",
    color: "#404040",
    textAlign: "left",
    fontFamily: "Helvetica-Bold",
  },
  label: {
    marginTop: 5,
    fontSize: 18,
    fontWeight: "bold",
    color: "#404040",
    textAlign: "left",
    fontFamily: "Helvetica",
  },
  text: {
    marginTop: 5,
    fontSize: 14,
    textAlign: "justify",
    color: "#404040",
    fontFamily: "Helvetica",
  },
  greyText: {
    marginTop: 5,
    marginBottom: 5,
    fontSize: 14,
    textAlign: "justify",
    color: "#A6A6A6",
    fontFamily: "Helvetica",
  },
  image: {
    marginLeft: 20,
  },
  header: {
    fontSize: 12,
    fontWeight: 800,
    marginBottom: 20,
    textAlign: "left",
    color: "#C01722",
    fontFamily: "Helvetica",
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
  table: {
    display: "table",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    marginTop: 5,
    marginBottom: 15,
  },
  tableRow: {
    flexDirection: "row",
  },
  statsTableRow: {
    flexDirection: "row",
    fontFamily: "Helvetica-Bold",
    backgroundColor: "#F2F2F2",
  },
  tableCol: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  tableSubCol: {
    width: "12.5%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  tableCell: {
    margin: "auto",
    marginTop: 3,
    marginBottom: 3,
    fontSize: 10,
  },
});


const StatisticsFile = ({statistic}) => {
  return (
    <Document>
      <Page style={styles.body}>
        {/* ----------------- CABEÇALHO ----------------- */}
        <View style={styles.headerTable}>
          <View style={styles.tableRow}>
            <View style={styles.headerTableColLeft}>
              <Text style={styles.headerTableCellLeft}>
                CRITICAL SOFTWARE | Innovation Lab Management
              </Text>
            </View>
            <View style={styles.headerTableColRight}>
              <Text style={styles.headerTableCellRight}>
                <Image style={styles.image} src={CriticalLogo} />
              </Text>
            </View>
          </View>
        </View>
        {/* ----------------- TÍTULO DO CONCURSO ----------------- */}
        <View style={styles.firstSection}>
          <Text style={styles.title}>CONTEST TITLE</Text>
          <Text style={styles.label}>{statistic.name}</Text>
        </View>
        {/* ----------------- DATAS DO CONCURSO ----------------- */}
        <View style={styles.section}>
          <Text style={styles.title}>CONTEST PERIOD</Text>
          <Text style={styles.label}>STARTING DATE</Text>
          <Text style={styles.greyText}>{statistic.startDate}</Text>
          <Text style={styles.label}>ENDING DATE</Text>
          <Text style={styles.greyText}>{statistic.endDate}</Text>
        </View>
        {/* ----------------- DADOS DOS PROJETOS ----------------- */}
        <View style={styles.section}>
          <Text style={styles.title}>PROJECTS INFO</Text>
          <Text style={styles.label}>AVERAGE MEMBERS BY PROJECT</Text>
          <Text style={styles.greyText}>
            {statistic.average_num_members + " Members"}
          </Text>
          <Text style={styles.label}>AVERAGE EXECUTION TIME</Text>
          <Text style={styles.greyText}>
            {statistic.average_timeToFinish_projects + " Days"}
          </Text>

          {/* ----------------- TABELA ----------------- */}
          <Text style={styles.label}>STATS BY LOCAL</Text>
          <View style={styles.table}>
            <View style={styles.statsTableRow}>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>LOCAL / LAB</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>APPLIED PROJECTS</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>ACCEPTED PROJECTS</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>FINISHED PROJECTS</Text>
              </View>
            </View>
            <View style={styles.statsTableRow}>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}></Text>
              </View>
              <View style={styles.tableSubCol}>
                <Text style={styles.tableCell}>#</Text>
              </View>
              <View style={styles.tableSubCol}>
                <Text style={styles.tableCell}>%</Text>
              </View>
              <View style={styles.tableSubCol}>
                <Text style={styles.tableCell}>#</Text>
              </View>
              <View style={styles.tableSubCol}>
                <Text style={styles.tableCell}>%</Text>
              </View>
              <View style={styles.tableSubCol}>
                <Text style={styles.tableCell}>#</Text>
              </View>
              <View style={styles.tableSubCol}>
                <Text style={styles.tableCell}>%</Text>
              </View>
            </View>

            {statistic.stats_by_local.map((project) => (
              <View style={styles.tableRow}>
                <View style={styles.tableCol}>
                  <Text style={styles.tableCell}>{project.local}</Text>
                </View>
                <View style={styles.tableSubCol}>
                  <Text style={styles.tableCell}>{project.numProj}</Text>
                </View>
                <View style={styles.tableSubCol}>
                  <Text style={styles.tableCell}>{project.numProj_percent} %</Text>
                </View>
                <View style={styles.tableSubCol}>
                  <Text style={styles.tableCell}>{project.acceptedProj}</Text>
                </View>
                <View style={styles.tableSubCol}>
                  <Text style={styles.tableCell}>{project.acceptedProj_percent} %</Text>
                </View>
                <View style={styles.tableSubCol}>
                  <Text style={styles.tableCell}>{project.finishProj}</Text>
                </View>
                <View style={styles.tableSubCol}>
                  <Text style={styles.tableCell}>{project.finishProj_percent} %</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
        <Text
          style={styles.footer}>| AoR 2023 | All rights reserved |</Text>
      </Page>
    </Document>
  );
};

export default StatisticsFile;

