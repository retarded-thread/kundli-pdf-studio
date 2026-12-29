import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Link,
} from "@react-pdf/renderer";
import { CreatorConfig } from "@/config/creator";
import {
  KundliChartData,
  ReportNarrative,
  ReportRequest,
} from "@/lib/types";

interface KundliReportPdfProps {
  input: ReportRequest;
  chart: KundliChartData;
  narrative: ReportNarrative;
  creator: CreatorConfig;
  generatedAt: string;
}

const createStyles = (accent: string, gold: string) =>
  StyleSheet.create({
    page: {
      backgroundColor: "#FFFBF5",
      paddingTop: 42,
      paddingBottom: 52,
      paddingHorizontal: 40,
      fontFamily: "Helvetica",
      color: "#1F1A17",
    },
    coverPage: {
      backgroundColor: "#FFFBF5",
      padding: 36,
      fontFamily: "Helvetica",
      color: "#1F1A17",
      justifyContent: "space-between",
    },
    coverFrame: {
      flex: 1,
      borderWidth: 2,
      borderColor: gold,
      padding: 28,
      justifyContent: "space-between",
      backgroundColor: "#FFFDF9",
    },
    coverTopBadge: {
      alignSelf: "center",
      backgroundColor: accent,
      paddingHorizontal: 14,
      paddingVertical: 5,
      borderRadius: 12,
    },
    coverTopBadgeText: {
      color: "#FFFBF5",
      fontSize: 9,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      fontFamily: "Helvetica-Bold",
    },
    coverBrandBlock: {
      alignItems: "center",
      marginTop: 18,
    },
    coverBrandName: {
      fontSize: 14,
      color: accent,
      fontFamily: "Helvetica-Bold",
      letterSpacing: 1,
    },
    coverHandle: {
      fontSize: 10,
      color: "#6B5B4E",
      marginTop: 3,
    },
    coverHero: {
      alignItems: "center",
      marginVertical: 24,
    },
    coverYear: {
      fontSize: 42,
      fontFamily: "Helvetica-Bold",
      color: gold,
      letterSpacing: 3,
    },
    coverTitle: {
      fontSize: 24,
      fontFamily: "Helvetica-Bold",
      color: accent,
      textAlign: "center",
      marginTop: 6,
    },
    coverSubtitle: {
      fontSize: 11,
      color: "#4A3F35",
      textAlign: "center",
      marginTop: 8,
      lineHeight: 1.5,
      maxWidth: 360,
    },
    coverDivider: {
      width: 80,
      height: 2,
      backgroundColor: gold,
      marginVertical: 16,
    },
    coverClientName: {
      fontSize: 18,
      fontFamily: "Helvetica-Bold",
      color: "#1F1A17",
      marginTop: 4,
    },
    coverSummaryBox: {
      borderWidth: 1,
      borderColor: "#E5D5BC",
      backgroundColor: "#FBF4E7",
      borderRadius: 8,
      padding: 16,
      marginTop: 10,
    },
    summaryRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingVertical: 4,
      borderBottomWidth: 0.5,
      borderBottomColor: "#E5D5BC",
    },
    summaryRowLast: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingVertical: 4,
    },
    summaryLabel: {
      fontSize: 9,
      color: "#6B5B4E",
      fontFamily: "Helvetica-Bold",
    },
    summaryValue: {
      fontSize: 9.5,
      color: "#1F1A17",
    },
    coverFooter: {
      alignItems: "center",
      marginTop: 18,
    },
    coverFooterText: {
      fontSize: 8.5,
      color: "#7A6A5C",
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottomWidth: 1,
      borderBottomColor: "#E6D7BE",
      paddingBottom: 8,
      marginBottom: 18,
    },
    headerLeft: {
      fontSize: 9,
      fontFamily: "Helvetica-Bold",
      color: accent,
    },
    headerRight: {
      fontSize: 8.5,
      color: "#7A6A5C",
    },
    footer: {
      position: "absolute",
      bottom: 22,
      left: 40,
      right: 40,
      flexDirection: "row",
      justifyContent: "space-between",
      borderTopWidth: 0.5,
      borderTopColor: "#E6D7BE",
      paddingTop: 6,
    },
    footerText: {
      fontSize: 8,
      color: "#7A6A5C",
    },
    sectionKicker: {
      fontSize: 8.5,
      fontFamily: "Helvetica-Bold",
      color: gold,
      letterSpacing: 1.4,
      textTransform: "uppercase",
      marginBottom: 4,
    },
    sectionTitle: {
      fontSize: 17,
      fontFamily: "Helvetica-Bold",
      color: accent,
      marginBottom: 10,
    },
    bodyText: {
      fontSize: 10.5,
      lineHeight: 1.6,
      color: "#2B241F",
      marginBottom: 12,
    },
    table: {
      borderWidth: 1,
      borderColor: "#E5D5BC",
      borderRadius: 6,
      overflow: "hidden",
      marginBottom: 18,
    },
    tableRow: {
      flexDirection: "row",
      borderBottomWidth: 0.5,
      borderBottomColor: "#E5D5BC",
      backgroundColor: "#FFFFFF",
    },
    tableRowAlt: {
      flexDirection: "row",
      borderBottomWidth: 0.5,
      borderBottomColor: "#E5D5BC",
      backgroundColor: "#FBF5EA",
    },
    tableCellLabel: {
      width: "38%",
      padding: 8,
      fontSize: 9.5,
      fontFamily: "Helvetica-Bold",
      color: accent,
    },
    tableCellValue: {
      width: "62%",
      padding: 8,
      fontSize: 9.5,
      color: "#1F1A17",
    },
    highlightBox: {
      borderLeftWidth: 3,
      borderLeftColor: gold,
      backgroundColor: "#FBF4E7",
      padding: 14,
      borderRadius: 4,
      marginBottom: 16,
    },
    highlightTitle: {
      fontSize: 12,
      fontFamily: "Helvetica-Bold",
      color: accent,
      marginBottom: 6,
    },
    quarterCard: {
      borderWidth: 1,
      borderColor: "#E5D5BC",
      backgroundColor: "#FFFFFF",
      borderRadius: 6,
      padding: 12,
      marginBottom: 11,
    },
    quarterHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 5,
    },
    quarterBadge: {
      backgroundColor: accent,
      color: "#FFFBF5",
      fontSize: 8.5,
      fontFamily: "Helvetica-Bold",
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 4,
    },
    quarterMonths: {
      fontSize: 8.5,
      color: "#7A6A5C",
      fontFamily: "Helvetica-Bold",
    },
    quarterHeadline: {
      fontSize: 11.5,
      fontFamily: "Helvetica-Bold",
      color: "#1F1A17",
      marginBottom: 4,
    },
    quarterSummary: {
      fontSize: 9.5,
      lineHeight: 1.5,
      color: "#2B241F",
      marginBottom: 6,
    },
    windowRow: {
      flexDirection: "row",
      gap: 10,
      marginTop: 2,
    },
    windowBoxGood: {
      flex: 1,
      backgroundColor: "#ECFDF5",
      borderRadius: 4,
      padding: 6,
    },
    windowBoxCaution: {
      flex: 1,
      backgroundColor: "#FEF3C7",
      borderRadius: 4,
      padding: 6,
    },
    windowLabel: {
      fontSize: 7.5,
      fontFamily: "Helvetica-Bold",
      color: "#1F1A17",
      marginBottom: 2,
    },
    windowValue: {
      fontSize: 8.2,
      color: "#2B241F",
    },
    remedyCard: {
      borderWidth: 1,
      borderColor: "#E5D5BC",
      backgroundColor: "#FFFFFF",
      borderRadius: 6,
      padding: 12,
      marginBottom: 10,
    },
    remedyTitle: {
      fontSize: 11,
      fontFamily: "Helvetica-Bold",
      color: accent,
      marginBottom: 4,
    },
    remedyPractice: {
      fontSize: 9.5,
      lineHeight: 1.5,
      color: "#1F1A17",
      marginBottom: 4,
    },
    remedyWhy: {
      fontSize: 8.8,
      color: "#6B5B4E",
    },
    disclaimerBox: {
      borderWidth: 1,
      borderColor: "#E5D5BC",
      backgroundColor: "#FBF5EA",
      borderRadius: 6,
      padding: 12,
      marginTop: 10,
      marginBottom: 16,
    },
    disclaimerTitle: {
      fontSize: 9,
      fontFamily: "Helvetica-Bold",
      color: "#5C1A1B",
      marginBottom: 4,
    },
    disclaimerText: {
      fontSize: 8.2,
      lineHeight: 1.45,
      color: "#5A4D42",
    },
    upsellBox: {
      backgroundColor: accent,
      borderRadius: 8,
      padding: 18,
      alignItems: "center",
    },
    upsellTitle: {
      fontSize: 14,
      fontFamily: "Helvetica-Bold",
      color: "#FFFBF5",
      textAlign: "center",
    },
    upsellSubtitle: {
      fontSize: 9.5,
      color: "#F6E9D2",
      textAlign: "center",
      marginTop: 6,
      marginBottom: 12,
      lineHeight: 1.45,
    },
    upsellButton: {
      backgroundColor: gold,
      color: "#1F1A17",
      fontSize: 10,
      fontFamily: "Helvetica-Bold",
      paddingHorizontal: 18,
      paddingVertical: 8,
      borderRadius: 6,
      textDecoration: "none",
    },
  });

export function KundliReportPdf({
  input,
  chart,
  narrative,
  creator,
  generatedAt,
}: KundliReportPdfProps) {
  const styles = createStyles(creator.accentColor, creator.secondaryColor);

  const renderHeaderFooter = (pageNum: number) => (
    <>
      <View style={styles.header} fixed>
        <Text style={styles.headerLeft}>
          {creator.brandName} • {creator.handle}
        </Text>
        <Text style={styles.headerRight}>
          2027 Kundli Report — {input.fullName}
        </Text>
      </View>
      <View style={styles.footer} fixed>
        <Text style={styles.footerText}>
          Prepared for {input.fullName} • {input.language} Edition
        </Text>
        <Text style={styles.footerText}>Page {pageNum} of 5</Text>
      </View>
    </>
  );

  return (
    <Document
      title={`2027 Personalised Kundli Report - ${input.fullName}`}
      author={creator.creatorName}
    >
      <Page size="A4" style={styles.coverPage}>
        <View style={styles.coverFrame}>
          <View>
            <View style={styles.coverTopBadge}>
              <Text style={styles.coverTopBadgeText}>
                Personalised Vedic Jyotish Edition
              </Text>
            </View>
            <View style={styles.coverBrandBlock}>
              <Text style={styles.coverBrandName}>{creator.brandName}</Text>
              <Text style={styles.coverHandle}>
                By {creator.creatorName} ({creator.handle})
              </Text>
            </View>
          </View>

          <View style={styles.coverHero}>
            <Text style={styles.coverYear}>2027</Text>
            <Text style={styles.coverTitle}>
              Personalised Kundli &amp; Life Roadmap
            </Text>
            <Text style={styles.coverSubtitle}>
              Career, Finance, Relationships &amp; Quarter-by-Quarter Vedic
              Guidance crafted exclusively from your birth chart.
            </Text>
            <View style={styles.coverDivider} />
            <Text style={{ fontSize: 9.5, color: "#6B5B4E" }}>
              PREPARED EXCLUSIVELY FOR
            </Text>
            <Text style={styles.coverClientName}>{input.fullName}</Text>
          </View>

          <View>
            <View style={styles.coverSummaryBox}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Date &amp; Time of Birth</Text>
                <Text style={styles.summaryValue}>
                  {input.dob} at {input.birthTime} ({input.tz})
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Place of Birth</Text>
                <Text style={styles.summaryValue}>{input.birthCity}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Primary Focus Area</Text>
                <Text style={styles.summaryValue}>{input.focusArea}</Text>
              </View>
              <View style={styles.summaryRowLast}>
                <Text style={styles.summaryLabel}>Report Language</Text>
                <Text style={styles.summaryValue}>{input.language}</Text>
              </View>
            </View>

            <View style={styles.coverFooter}>
              <Text style={styles.coverFooterText}>
                Generated on {generatedAt} • Confidential Personal Copy
              </Text>
            </View>
          </View>
        </View>
      </Page>

      <Page size="A4" style={styles.page}>
        {renderHeaderFooter(2)}
        <Text style={styles.sectionKicker}>Core Vedic Chart Snapshot</Text>
        <Text style={styles.sectionTitle}>
          Natal Foundations &amp; Active Dasha
        </Text>

        <View style={styles.table}>
          <View style={styles.tableRowAlt}>
            <Text style={styles.tableCellLabel}>Lagna (Ascendant)</Text>
            <Text style={styles.tableCellValue}>
              {chart.lagna} (Lord: {chart.lagnaLord})
            </Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.tableCellLabel}>Chandra Rashi (Moon Sign)</Text>
            <Text style={styles.tableCellValue}>
              {chart.rashi} (Lord: {chart.rashiLord})
            </Text>
          </View>
          <View style={styles.tableRowAlt}>
            <Text style={styles.tableCellLabel}>Janma Nakshatra</Text>
            <Text style={styles.tableCellValue}>
              {chart.nakshatra} — Pada {chart.nakshatraPada} (Lord:{" "}
              {chart.nakshatraLord})
            </Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.tableCellLabel}>Active Mahadasha</Text>
            <Text style={styles.tableCellValue}>
              {chart.currentMahadasha} ({chart.mahadashaPeriod})
            </Text>
          </View>
          <View style={styles.tableRowAlt}>
            <Text style={styles.tableCellLabel}>Active Antardasha</Text>
            <Text style={styles.tableCellValue}>
              {chart.currentAntardasha} ({chart.antardashaPeriod})
            </Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.tableCellLabel}>Mangal Dosha Note</Text>
            <Text style={styles.tableCellValue}>{chart.manglikStatus}</Text>
          </View>
        </View>

        <View style={styles.highlightBox}>
          <Text style={styles.sectionKicker}>Executive 2027 Theme</Text>
          <Text style={styles.highlightTitle}>
            {narrative.executiveThemeTitle}
          </Text>
          <Text style={{ fontSize: 10, lineHeight: 1.55, color: "#2B241F" }}>
            {narrative.executiveThemeBody}
          </Text>
        </View>

        <Text style={styles.sectionKicker}>Chart &amp; Dasha Synthesis</Text>
        <Text style={styles.sectionTitle}>
          How Your Planets Shape 2027
        </Text>
        <Text style={styles.bodyText}>{narrative.birthChartAndDasha}</Text>
      </Page>

      <Page size="A4" style={styles.page}>
        {renderHeaderFooter(3)}
        <Text style={styles.sectionKicker}>2027 Timeline</Text>
        <Text style={styles.sectionTitle}>
          Quarter-by-Quarter 2027 Roadmap
        </Text>

        {narrative.quarters.map((q) => (
          <View key={q.quarter} style={styles.quarterCard}>
            <View style={styles.quarterHeader}>
              <Text style={styles.quarterBadge}>{q.quarter}</Text>
              <Text style={styles.quarterMonths}>{q.months}</Text>
            </View>
            <Text style={styles.quarterHeadline}>{q.headline}</Text>
            <Text style={styles.quarterSummary}>{q.summary}</Text>
            <View style={styles.windowRow}>
              <View style={styles.windowBoxGood}>
                <Text style={styles.windowLabel}>Supportive Window</Text>
                <Text style={styles.windowValue}>{q.luckyWindow}</Text>
              </View>
              <View style={styles.windowBoxCaution}>
                <Text style={styles.windowLabel}>Mindful Window</Text>
                <Text style={styles.windowValue}>{q.cautionWindow}</Text>
              </View>
            </View>
          </View>
        ))}
      </Page>

      <Page size="A4" style={styles.page}>
        {renderHeaderFooter(4)}
        <Text style={styles.sectionKicker}>Work, Studies &amp; Wealth</Text>
        <Text style={styles.sectionTitle}>
          Career, Exams &amp; Financial Outlook
        </Text>
        <Text style={styles.bodyText}>{narrative.careerExamsFinance}</Text>

        <View
          style={{
            height: 1,
            backgroundColor: "#E5D5BC",
            marginVertical: 14,
          }}
        />

        <Text style={styles.sectionKicker}>Heart, Home &amp; Clarity</Text>
        <Text style={styles.sectionTitle}>
          Relationships &amp; Personal Growth
        </Text>
        <Text style={styles.bodyText}>{narrative.relationshipsAndGrowth}</Text>
      </Page>

      <Page size="A4" style={styles.page}>
        {renderHeaderFooter(5)}
        <Text style={styles.sectionKicker}>Grounded Vedic Habits</Text>
        <Text style={styles.sectionTitle}>
          3 Simple Traditional Remedies
        </Text>

        {narrative.remedies.map((rem, idx) => (
          <View key={rem.title} style={styles.remedyCard}>
            <Text style={styles.remedyTitle}>
              {idx + 1}. {rem.title}
            </Text>
            <Text style={styles.remedyPractice}>{rem.practice}</Text>
            <Text style={styles.remedyWhy}>Why: {rem.why}</Text>
          </View>
        ))}

        <View style={styles.disclaimerBox}>
          <Text style={styles.disclaimerTitle}>
            Traditional Guidance Disclaimer
          </Text>
          <Text style={styles.disclaimerText}>{creator.footerDisclaimer}</Text>
        </View>

        <View style={styles.upsellBox}>
          <Text style={styles.upsellTitle}>
            Want a 1-on-1 Live Call with {creator.creatorName}?
          </Text>
          <Text style={styles.upsellSubtitle}>
            Get your specific career, marriage, or business questions answered
            directly over a private phone or video consultation.
          </Text>
          <Link src={creator.consultationUpsellUrl} style={styles.upsellButton}>
            Book Your 1-on-1 Consultation
          </Link>
        </View>
      </Page>
    </Document>
  );
}
