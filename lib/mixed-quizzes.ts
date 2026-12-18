import type { Question } from "./questions";

type QuizContext = {
  index: number;
  organization: string;
  seed: number;
};

type QuestionBuilder = (context: QuizContext, index: number) => Omit<Question, "id">;

const contexts = [
  "Northstar online shop",
  "Metro transit network",
  "Streamline media service",
  "Harborview clinics",
  "SolarGrid energy network",
  "CampusLearn platform",
  "FreshRoute delivery service",
  "Pioneer insurer",
  "Atlas manufacturing",
  "Waypoint travel service",
];

function makeQuestion(
  context: QuizContext,
  index: number,
  topic: string,
  question: string,
  correct: string,
  distractors: [string, string, string],
  explanation: string,
): Omit<Question, "id"> {
  const answer = (context.index + index) % 4;
  const options = [...distractors];
  options.splice(answer, 0, correct);
  return {
    topic,
    question,
    options,
    answer,
    explanation,
    subject: topic,
  };
}

const builders: QuestionBuilder[] = [
  (c, i) => makeQuestion(c, i, "SQL · Filtering", `In ${c.organization}'s order analysis, which clause filters individual rows before groups are formed?`, "WHERE", ["HAVING", "ORDER BY", "GROUP BY"], "WHERE filters source rows before grouping."),
  (c, i) => makeQuestion(c, i, "SQL · Aggregation", `In a ${c.organization} report, which clause filters groups after a SUM or COUNT has been calculated?`, "HAVING", ["WHERE", "FROM", "SELECT"], "HAVING filters grouped results after aggregation."),
  (c, i) => makeQuestion(c, i, "SQL · Joins", `An ${c.organization} analyst must keep every row from the customer table, even when no order matches. Which join is appropriate?`, "LEFT JOIN", ["INNER JOIN", "CROSS JOIN", "RIGHT JOIN from orders"], "A LEFT JOIN preserves every row from its left-hand table."),
  (c, i) => makeQuestion(c, i, "SQL · NULLs", `Some ${c.organization} records have no delivery date. Which condition correctly finds them?`, "delivery_date IS NULL", ["delivery_date = NULL", "delivery_date == NULL", "delivery_date HAS NULL"], "SQL tests missing values with IS NULL."),
  (c, i) => makeQuestion(c, i, "SQL · Window functions", `For ${c.organization}'s leaderboard, which function gives every row a distinct sequence number, including ties?`, "ROW_NUMBER()", ["RANK()", "DENSE_RANK()", "NTILE()"], "ROW_NUMBER assigns a unique sequential number to each row."),
  (c, i) => makeQuestion(c, i, "SQL · Counting", `In ${c.organization}'s events table, ${c.seed * 3} rows have a NULL campaign. What does COUNT(campaign) return if the table has ${c.seed * 10} rows?`, `${c.seed * 7}`, [`${c.seed * 10}`, `${c.seed * 3}`, "0"], "COUNT(column) excludes NULL values."),
  (c, i) => makeQuestion(c, i, "SQL · Deduplication", `In ${c.organization}'s customer table, which expression counts distinct customer IDs?`, "COUNT(DISTINCT customer_id)", ["SUM(customer_id)", "UNIQUE(customer_id)", "DISTINCT COUNT(customer_id)"], "COUNT(DISTINCT column) counts unique non-NULL values."),
  (c, i) => makeQuestion(c, i, "SQL · Ordering", `A ${c.organization} analyst wants the 5 most recent records. Which query feature should sort the rows before limiting them?`, "ORDER BY event_time DESC", ["GROUP BY event_time", "HAVING event_time", "DISTINCT event_time"], "ORDER BY ... DESC sorts newest timestamps first."),
  (c, i) => makeQuestion(c, i, "Python · Collections", `A ${c.organization} workflow needs a collection of unique region codes. Which Python type is designed for uniqueness?`, "set", ["list", "tuple", "str"], "A set stores distinct hashable values."),
  (c, i) => makeQuestion(c, i, "Python · Dictionaries", `In a ${c.organization} mapping of product codes to prices, which method safely returns a value when a key may be absent?`, "dict.get()", ["dict.fetch()", "dict.value()", "dict.require()"], "get() returns a default rather than raising KeyError for a missing key."),
  (c, i) => makeQuestion(c, i, "Python · Comprehensions", `Which expression creates a list of positive amounts from ${c.organization}'s values?`, "[x for x in values if x > 0]", ["{x: values if x > 0}", "(x if x > 0)", "values.where(x > 0)"], "A list comprehension can filter and transform values."),
  (c, i) => makeQuestion(c, i, "Pandas · Grouping", `In Pandas, how can ${c.organization} summarize revenue by region?`, "groupby('region')['revenue'].sum()", ["sort_values('region').sum()", "dropna('region').mean()", "pivot('revenue').unique()"], "groupby followed by sum aggregates values within each region."),
  (c, i) => makeQuestion(c, i, "Pandas · Missing data", `Which Pandas method returns a Boolean mask for missing values in ${c.organization}'s DataFrame?`, "isna()", ["duplicated()", "describe()", "astype()"], "isna() identifies missing entries with True values."),
  (c, i) => makeQuestion(c, i, "Pandas · Merge", `A ${c.organization} orders table has several rows per customer. What can happen in a merge if the customer lookup also has duplicate IDs?`, "Matching rows can multiply", ["All matches are discarded", "The merge becomes a sort", "Every value becomes NULL"], "Duplicate keys on both sides can create a many-to-many row multiplication."),
  (c, i) => makeQuestion(c, i, "Pandas · Selection", `Which expression selects rows where ${c.organization}'s status column equals 'active'?`, "df[df['status'] == 'active']", ["df['status' = 'active']", "df.select(status, active)", "df.where('status', active)"], "Boolean indexing filters rows using a condition."),
  (c, i) => makeQuestion(c, i, "Pandas · Indexing", `In ${c.organization}'s DataFrame, which accessor selects rows by integer position rather than index label?`, ".iloc", [".loc", ".at", ".ix"], ".iloc uses integer positions, while .loc uses labels."),
  (c, i) => makeQuestion(c, i, "Statistics · Mean", `${c.organization} records ${c.seed}, ${c.seed * 2}, and ${c.seed * 6} service requests in three hours. What is the mean count?`, `${c.seed * 3}`, [`${c.seed * 2}`, `${c.seed * 6}`, `${c.seed * 9}`], "The mean is the sum divided by the number of observations."),
  (c, i) => makeQuestion(c, i, "Statistics · Median", `For ${c.organization}'s sorted wait times ${c.seed}, ${c.seed * 2}, ${c.seed * 3}, ${c.seed * 8}, ${c.seed * 12}, what is the median?`, `${c.seed * 3}`, [`${c.seed * 2}`, `${c.seed * 5}`, `${c.seed * 8}`], "For five sorted values, the median is the third value."),
  (c, i) => makeQuestion(c, i, "Statistics · Dispersion", `In ${c.organization}'s report, a larger standard deviation means the measurements are generally:`, "More spread out around their mean", ["More concentrated at the mean", "More numerous", "More strongly correlated"], "Standard deviation describes spread around the mean."),
  (c, i) => makeQuestion(c, i, "Statistics · Robustness", `A few unusually large transaction amounts appear in ${c.organization}'s data. Which center measure is usually more robust to those outliers?`, "Median", ["Mean", "Range", "Variance"], "The median is less affected by extreme values than the mean."),
  (c, i) => makeQuestion(c, i, "Statistics · Probability", `${c.organization} observes ${c.seed} successful checks out of ${c.seed * 10}. What is the observed success rate?`, "10%", ["1%", "50%", "90%"], "The rate is successes divided by total checks: 1/10 = 10%."),
  (c, i) => makeQuestion(c, i, "Statistics · Confidence intervals", `A 95% confidence interval for ${c.organization}'s average wait time is [12, 16] minutes. Which interpretation is best?`, "The method captures the true mean in about 95% of repeated samples", ["95% of individual waits fall in this interval", "The true mean has a 95% chance of changing", "Every future sample mean must be inside it"], "Confidence describes the long-run coverage of the interval-building method."),
  (c, i) => makeQuestion(c, i, "Statistics · P-values", `A test of a ${c.organization} service change reports p = 0.02 with alpha = 0.05. What is the usual decision?`, "Reject the null hypothesis", ["Accept the null as certainly true", "Prove the alternative is true", "Increase alpha after seeing the result"], "Because p is below alpha, the result is statistically significant under the test assumptions."),
  (c, i) => makeQuestion(c, i, "Statistics · Correlation", `A strong correlation appears between ${c.organization}'s advertising spend and sales. What can be concluded from correlation alone?`, "The variables move together, but causation is not established", ["Advertising definitely caused every sale", "There is no relationship", "The data has no confounding variables"], "Correlation measures association and does not by itself establish causality."),
  (c, i) => makeQuestion(c, i, "Machine Learning · Precision", `A ${c.organization} alert model has ${c.seed * 8} true positives and ${c.seed * 2} false positives. What is its precision?`, "80%", ["20%", "40%", "60%"], "Precision is TP/(TP+FP) = 8/(8+2) = 80%."),
  (c, i) => makeQuestion(c, i, "Machine Learning · Recall", `A ${c.organization} risk model finds ${c.seed * 7} of ${c.seed * 10} actual risky cases. What is its recall?`, "70%", ["30%", "50%", "90%"], "Recall is TP/(TP+FN), which is 7/10 = 70%."),
  (c, i) => makeQuestion(c, i, "Machine Learning · Imbalance", `Only 1% of ${c.organization}'s transactions are fraudulent. Why can accuracy be misleading?`, "A model that predicts every transaction as legitimate can still be 99% accurate", ["Accuracy ignores all correct predictions", "Fraud labels cannot be evaluated", "Accuracy is always lower than recall"], "A majority-class prediction can achieve high accuracy while missing all fraud."),
  (c, i) => makeQuestion(c, i, "Machine Learning · Thresholds", `For ${c.organization}'s fraud detector, lowering the positive-class threshold will usually:`, "Increase recall and may increase false positives", ["Decrease recall and false positives in every case", "Leave all predictions unchanged", "Turn classification into clustering"], "A lower threshold flags more cases, often raising both recall and false positives."),
  (c, i) => makeQuestion(c, i, "Machine Learning · Cross-validation", `Why use cross-validation when tuning a ${c.organization} model?`, "To estimate performance across several train/validation splits", ["To guarantee zero test error", "To remove the target variable", "To make the data larger by duplicating rows"], "Cross-validation checks stability across multiple data splits."),
  (c, i) => makeQuestion(c, i, "Machine Learning · Leakage", `A ${c.organization} model uses a feature recorded only after the outcome occurs. What problem can this create?`, "Target leakage and unrealistically high validation scores", ["Underfitting by definition", "A smaller dataset", "A lower feature count"], "Post-outcome information leaks the answer into training."),
  (c, i) => makeQuestion(c, i, "Machine Learning · Overfitting", `A ${c.organization} model scores very well on training data but poorly on held-out data. This suggests:`, "Overfitting", ["Underfitting", "Perfect generalization", "Data normalization"], "A large train-test gap is a common sign of overfitting."),
  (c, i) => makeQuestion(c, i, "Machine Learning · Clustering", `The ${c.organization} team wants to group customers without known labels. Which task fits?`, "Unsupervised clustering", ["Binary classification", "Supervised regression", "Time-series forecasting"], "Clustering discovers groups without a labeled target."),
  (c, i) => makeQuestion(c, i, "Machine Learning · Regression", `${c.organization}'s model predicts demand as 19, 25, and 30 units when actual values are 18, 20, and 24. What is the MAE?`, "4", ["2", "3", "6"], "The absolute errors are 1, 5, and 6; their mean is 4."),
  (c, i) => makeQuestion(c, i, "Data Quality · Duplicates", `Two rows in ${c.organization}'s event table have the same event ID. What should an analyst do first?`, "Check whether the ID should be unique and investigate the source", ["Delete one row without checking", "Average every column", "Treat both rows as independent automatically"], "Duplicate handling depends on the event definition and ingestion process."),
  (c, i) => makeQuestion(c, i, "Data Quality · Outliers", `A very large measurement appears in ${c.organization}'s sensor data. What is the best first step?`, "Check source records and domain rules before deciding how to treat it", ["Remove it immediately", "Replace it with the mean", "Assume it is correct because it is numeric"], "An outlier may be an error or a genuine rare event; investigate first."),
  (c, i) => makeQuestion(c, i, "Data Quality · Types", `Dates in ${c.organization}'s CSV are being sorted alphabetically. What is the likely fix?`, "Parse the values into a date/time type", ["Convert them to Boolean", "Remove punctuation only", "Sort the text in reverse"], "Date types sort chronologically and support date operations."),
  (c, i) => makeQuestion(c, i, "Data Quality · Categories", `The values 'NY', 'New York', and 'new york' appear in ${c.organization}'s region column. What should cleaning do?`, "Map equivalent labels to one documented standard", ["Treat each spelling as a new region", "Replace all values with NULL", "Convert the values to numbers"], "Standardizing equivalent labels prevents fragmented category counts."),
  (c, i) => makeQuestion(c, i, "Visualization · Trends", `Which chart best shows monthly demand trends for ${c.organization} over two years?`, "Line chart", ["Pie chart", "Treemap", "Single-value card"], "A line chart emphasizes changes over an ordered time axis."),
  (c, i) => makeQuestion(c, i, "Visualization · Relationship", `To inspect the relationship between price and quantity for ${c.organization}'s products, use a:`, "Scatter plot", ["Stacked area chart", "Pie chart", "Gauge"], "A scatter plot shows paired numeric observations."),
  (c, i) => makeQuestion(c, i, "Visualization · Categories", `Which chart is a clear starting point for comparing revenue across ${c.organization}'s product categories?`, "Bar chart", ["Bubble map", "Line chart with no time axis", "Gauge"], "Bars support accurate comparisons across discrete categories."),
  (c, i) => makeQuestion(c, i, "Analytics · KPI design", `A useful ${c.organization} KPI should be:`, "Tied to a defined business objective and calculation", ["Chosen only because it is easy to count", "Changed whenever results look poor", "Displayed without a time period"], "A KPI needs a clear definition and a decision it informs."),
  (c, i) => makeQuestion(c, i, "Analytics · Denominators", `When comparing ${c.organization} conversion rates across regions, why should the denominator be checked?`, "Different eligible populations can make rates incomparable", ["Rates never use denominators", "The numerator must always be zero", "Denominators affect only chart colors"], "Rates are meaningful only when numerator and denominator populations are defined consistently."),
  (c, i) => makeQuestion(c, i, "Experimentation · Randomization", `Why randomly assign eligible ${c.organization} users to test and control groups?`, "To balance confounding factors on average", ["To ensure every user gets the treatment", "To remove the need for outcome measurement", "To guarantee a significant result"], "Randomization reduces systematic differences between groups."),
  (c, i) => makeQuestion(c, i, "Experimentation · Control groups", `In a ${c.organization} A/B test, what does the control group provide?`, "A baseline outcome for comparison with the treatment group", ["A list of excluded outcomes", "The final answer key", "A guarantee that the treatment wins"], "The control group estimates what would happen without the tested change."),
  (c, i) => makeQuestion(c, i, "Experimentation · Power", `Increasing sample size in a well-designed ${c.organization} experiment generally increases:`, "The ability to detect a real effect of a given size", ["The probability that the null is true", "The effect size itself", "The number of confounders"], "Larger samples generally reduce uncertainty and increase statistical power."),
  (c, i) => makeQuestion(c, i, "Analytics · Simpson's paradox", `A ${c.organization} trend reverses after splitting results by customer type. What should the analyst examine?`, "Whether group composition or a confounder changes the aggregate", ["Whether all data should be deleted", "Whether the chart uses a green palette", "Whether the sample mean is an integer"], "Aggregate patterns can reverse when subgroup sizes differ."),
  (c, i) => makeQuestion(c, i, "Data Engineering · Idempotency", `Why make a ${c.organization} daily ingestion job idempotent?`, "Rerunning it should not duplicate or corrupt the same day's records", ["It should run only once ever", "It should ignore all errors", "It should randomize row order"], "Idempotency makes safe retries possible."),
  (c, i) => makeQuestion(c, i, "Data Engineering · Partitioning", `How can partitioning a large ${c.organization} event table by date help?`, "Queries filtering by date may scan fewer partitions", ["It guarantees every query is constant time", "It removes the need for data types", "It merges all duplicate events"], "Partition pruning can reduce the data scanned for date-bounded queries."),
  (c, i) => makeQuestion(c, i, "Data Ethics · Privacy", `Before sharing ${c.organization}'s customer-level data, what should the analyst do?`, "Remove or protect direct identifiers and follow approved access rules", ["Publish all raw records", "Hash only the column names", "Assume internal data has no privacy risk"], "Customer-level data requires privacy safeguards and authorized use."),
  (c, i) => makeQuestion(c, i, "Data Ethics · Fairness", `A ${c.organization} model has much higher error for one demographic group. What is the responsible next step?`, "Investigate data, error patterns, impact, and mitigation with stakeholders", ["Hide the subgroup results", "Deploy because average accuracy is high", "Remove the group label and stop checking"], "Fairness evaluation requires investigating disparate errors and their consequences."),
];

export const mixedQuizzes = contexts.map((organization, quizIndex) => {
  const context = { index: quizIndex, organization, seed: quizIndex + 2 };
  const id = `mixed-${String(quizIndex + 1).padStart(2, "0")}`;
  const questions = builders.map((build, questionIndex) => ({
    id: (quizIndex + 1) * 1000 + questionIndex + 1,
    ...build(context, questionIndex),
  }));
  return {
    id,
    title: `Mixed Quiz ${quizIndex + 1}`,
    questions,
  };
});
