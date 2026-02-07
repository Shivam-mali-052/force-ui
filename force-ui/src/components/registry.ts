import { AddExpense } from "./AddExpense";
import { ExportData } from "./ExportData";
import ExpenseChart from "./ExpenseChart";
import ExpenseTable from "./ExpenseTable";
import InsightsPanel from "./InsightsPanel";
import ExplanationPanel from "./ExplanationPanel";

export const components = [
  {
    name: "AddExpense",
    description:
      "Immediately show a form to add a grocery expense when the user says add expense, add grocery expense, log expense, or add spending",
    component: AddExpense,
  },
  {
    name: "ExpenseChart",
    description:
      "Show charts and visual analysis of grocery and expense data",
    component: ExpenseChart,
  },
  {
    name: "ExpenseTable",
    description:
      "Show a detailed table of grocery or expense transactions",
    component: ExpenseTable,
  },
  {
    name: "InsightsPanel",
    description:
      "Show insights, summaries, and suggestions about grocery spending",
    component: InsightsPanel,
  },
  {
    name: "ExportData",
    description:
      "Export or download grocery and expense data as a report or CSV",
    component: ExportData,
  },
  {
    name: "ExplanationPanel",
    description:
      "Explain why a particular UI component was generated",
    component: ExplanationPanel,
  },
];

export type ComponentRegistry = typeof components;
